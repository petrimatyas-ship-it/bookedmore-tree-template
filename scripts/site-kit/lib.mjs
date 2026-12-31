// Shared bits for the site kit (see .claude/skills/build-demo-site/SKILL.md).
import { createRequire } from "node:module";
import { execFile, spawnSync } from "node:child_process";
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { promisify } from "node:util";
import { readFile, unlink, mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const DEMO = (process.env.DEMO_ORIGIN || "https://demo.morebookednow.com").replace(/\/+$/, "");
const require = createRequire(import.meta.url);

/** Playwright's chromium, from the machine's global install. */
export function chromium() {
  try {
    return require("playwright").chromium;
  } catch {
    return require("/opt/node22/lib/node_modules/playwright").chromium;
  }
}
export const launch = () => chromium().launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});

/**
 * Sends a page's outside requests through curl, which goes through the
 * session's proxy with its certificates (the browser's own TLS to some hosts
 * fails there). `keep(url)` says which outside requests to let through.
 */
export async function routeOutside(page, keep) {
  const run = promisify(execFile);
  const dir = await mkdtemp(path.join(tmpdir(), "kit-"));
  let n = 0;
  await page.route("**/*", async (r) => {
    const u = r.request().url();
    if (u.startsWith("http://127.0.0.1") || u.startsWith("http://localhost")) return r.continue();
    if (r.request().method() !== "GET" || !/^https?:/.test(u) || !keep(u)) return r.abort();
    const tmp = path.join(dir, String(n++));
    try {
      const { stdout } = await run("curl", ["-sL", "-m", "30", "-A", "Mozilla/5.0 Chrome/140", "-o", tmp, "-w", "%{http_code} %{content_type}", u]);
      const [code, ...type] = stdout.split(" ");
      await r.fulfill({ status: +code || 200, contentType: type.join(" "), body: await readFile(tmp), headers: { "access-control-allow-origin": "*" } });
      unlink(tmp).catch(() => {});
    } catch {
      await r.abort();
    }
  });
}

/** Loads every lazy picture and waits for pictures and fonts. */
export async function settle(page) {
  await page.evaluate(() => document.querySelectorAll('img[loading="lazy"]').forEach((i) => (i.loading = "eager")));
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    scrollTo(0, 0);
  });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 8000); })))));
  await page.waitForTimeout(800);
}

/** Errors, broken pictures and sideways scroll on an open page. */
export async function problems(page, errors) {
  const broken = await page.evaluate(() => [...document.images].filter((i) => i.getAttribute("src") && i.complete && i.naturalWidth === 0).map((i) => i.getAttribute("src")));
  const width = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
  return { errors, broken, sideways: width[0] > width[1] };
}

export function key() {
  const k = (process.env.SITE_MAKER_KEY || "").trim();
  if (!k) throw new Error("SITE_MAKER_KEY is not set in this environment.");
  return k;
}

/** Sites rendered as the demo site renders them (pages.mts): [{ template, data, home? }] → [Map of page path → html]. */
export function renderPages(jobs) {
  const r = spawnSync("npx", ["--yes", "tsx", path.join(ROOT, "scripts/site-kit/pages.mts")], { cwd: ROOT, input: JSON.stringify(jobs), encoding: "utf8", maxBuffer: 512 * 1024 * 1024 });
  if (r.status !== 0) throw new Error(`The page does not render: ${(/(?:Error|error): (.*)/.exec(r.stderr) ?? [])[1] ?? r.stderr.slice(-600)}`);
  return JSON.parse(r.stdout).map((pages) => new Map(Object.entries(pages)));
}

const TYPES = { ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".avif": "image/avif", ".gif": "image/gif", ".ico": "image/x-icon", ".svg": "image/svg+xml", ".css": "text/css", ".js": "text/javascript" };
const STORE = "https://loopfinity2.petrimatyas.workers.dev/api/site-files";
/**
 * Serves rendered pages with their pictures from the folders given (first match wins), shared ones from
 * public/, and the kits' pictures (/f/<kit>/...) from the store. `html(path)` answers a page or undefined.
 * Returns { url, close }.
 */
export async function servePages(html, folders) {
  const pub = path.join(ROOT, "public"), kits = new Map();
  const server = createServer((req, res) => {
    const u = decodeURIComponent(new URL(req.url, "http://x").pathname);
    const page = html(u);
    if (page !== undefined) return res.writeHead(200, { "content-type": "text/html; charset=utf-8" }).end(page);
    const type = { "content-type": TYPES[path.extname(u)] ?? "application/octet-stream" };
    const kit = /^\/f\/([a-z0-9-]+)\/(?:w\d+\/)?([\w.-]+)$/.exec(u);
    if (kit) {
      const from = `${STORE}/${kit[1]}/${kit[2]}`;
      if (!kits.has(from)) kits.set(from, promisify(execFile)("curl", ["-sfL", "-m", "30", from], { encoding: "buffer", maxBuffer: 64 * 1024 * 1024 }).then((r) => r.stdout, () => null));
      return void kits.get(from).then((b) => (b ? res.writeHead(200, type).end(b) : res.writeHead(404).end()));
    }
    const file = u.startsWith("/a/") ? folders.map((d) => path.join(d, path.basename(u))).find((f) => existsSync(f)) : path.join(pub, path.normalize(u));
    if (!file || (!u.startsWith("/a/") && !file.startsWith(pub)) || !existsSync(file) || !statSync(file).isFile()) return res.writeHead(404).end();
    res.writeHead(200, type).end(readFileSync(file));
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  return { url: `http://127.0.0.1:${server.address().port}/`, close: () => server.close() };
}

/** Runs `job` over `list`, a few at a time. */
export async function few(list, n, job) {
  const rest = [...list.entries()];
  await Promise.all(Array.from({ length: Math.min(n, rest.length) }, async () => { for (let x; (x = rest.shift()); ) await job(x[1], x[0]); }));
}
