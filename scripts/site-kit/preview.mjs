// node scripts/site-kit/preview.mjs <work-dir>
// Renders <work-dir>/site.json ({ slug, template, data }) with its template, the pictures served from
// <work-dir>/site/, exactly as the demo site would render it, and checks it at 390 and 1440 wide:
// script errors, broken pictures, sideways scroll. Saves top-<w>.png (the first screen) and
// page-<w>-<n>.png (the whole page in screen-sized pieces) in <work-dir>/shots/ to look at.
import { readFileSync, mkdirSync, rmSync } from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { ROOT, launch, routeOutside, settle, problems, renderPages, servePages, few } from "./lib.mjs";

const dir = path.resolve(process.argv[2] ?? "");
const site = JSON.parse(readFileSync(path.join(dir, "site.json"), "utf8"));
// every page of a full site (pages: true), each at its own address, as on the demo site
const [pageHtml] = renderPages([{ template: site.template, data: site.data }]);
const { url, close } = await servePages((u) => {
  if (u === "/" || u === `/${site.slug}`) return pageHtml.get("");
  const sub = u.startsWith(`/${site.slug}/`) ? u.slice(site.slug.length + 2).replace(/\/+$/, "") : null;
  return sub !== null && pageHtml.has(sub) ? pageHtml.get(sub) : undefined;
}, [path.join(dir, "site")]);
const shots = path.join(dir, "shots");
rmSync(shots, { recursive: true, force: true });
mkdirSync(shots, { recursive: true });
const sharp = createRequire(path.join(ROOT, "package.json"))("sharp");
const b = await launch();
let bad = false;
const paths = [...pageHtml.keys()];
// the pages a few at a time: a whole site has twenty and more
await few([[390, 844], [1440, 900]].flatMap((v) => paths.map((sub) => [...v, sub])), 4, async ([w, h, sub]) => {
  const page = await b.newPage({ viewport: { width: w, height: h } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await routeOutside(page, (u) => /fonts\.(googleapis|gstatic)\.com/.test(u));
  await page.goto(sub ? `${url}${site.slug}/${sub}` : url, { waitUntil: "networkidle" });
  await settle(page);
  const p = await problems(page, errors);
  const tag = sub ? "-" + sub.replace(/\//g, "-") : "";
  await page.screenshot({ path: path.join(shots, `top-${w}${tag}.png`) });
  const full = await page.screenshot({ fullPage: true });
  const meta = await sharp(full).metadata();
  const piece = h * 2;
  let n = 0;
  for (let y = 0; y < meta.height; y += piece) await sharp(full).extract({ left: 0, top: y, width: meta.width, height: Math.min(piece, meta.height - y) }).toFile(path.join(shots, `page-${w}${tag}-${++n}.png`));
  console.log(`${w}px /${sub}: errors ${p.errors.join(" | ") || "none"} · broken pictures ${p.broken.join(" ") || "none"} · sideways scroll ${p.sideways ? "YES" : "no"} · ${n} pieces`);
  bad ||= p.errors.length > 0 || p.broken.length > 0 || p.sideways;
  await page.close();
});
await b.close();
close();
console.log(bad ? "FIX the problems above before publishing." : "No problems found. Now look at the shots.");
process.exit(bad ? 1 : 0);
