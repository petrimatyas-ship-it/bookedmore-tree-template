// node scripts/site-kit/hero-try.mjs <work-dir> <photo>[@x,y] <photo>[@x,y] ...
// Their best three (up to five) photos, each tried on the hero with the real words over it, on a phone and on
// a laptop, side by side: <work-dir>/shots/hero-try.jpg, A, B, C from the left. A photo is a name from
// <work-dir>/photos/ (g04, s02, r01) or a file from <work-dir>/site/. @x,y is what must stay in view, in
// percent from the left and the top (g04@50,20); a third number zooms in on it and puts it in the top third,
// clear of the words (s09@47,30,1.4). Needs site.json with its words in place; changes nothing in it. Prints the
// block for data.images of each, and the file to copy to site/ for the one kept. A Google photo (g.., r..) is
// taken in its full size, kept as try/full-<name>.jpg: cut other sizes of it from there.
import { readFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { createRequire } from "node:module";
import { ROOT, launch, routeOutside, renderPages, servePages, few } from "./lib.mjs";

const dir = path.resolve(process.argv[2] ?? "");
const picks = process.argv.slice(3, 8);
if (!picks.length) throw new Error("Name the photos to try: hero-try.mjs <work-dir> g04 g12@50,20 s03");
const sharp = createRequire(path.join(ROOT, "package.json"))("sharp");
const site = JSON.parse(readFileSync(path.join(dir, "site.json"), "utf8"));
const tryDir = path.join(dir, "try"), shots = path.join(dir, "shots");
mkdirSync(tryDir, { recursive: true });
mkdirSync(shots, { recursive: true });

const find = (name) => {
  for (const d of ["photos", "site"]) {
    const base = path.join(dir, d);
    const f = existsSync(base) && readdirSync(base).find((x) => x === name || path.parse(x).name === name);
    if (f) return path.join(base, f);
  }
  throw new Error(`No photo named ${name} in photos/ or site/.`);
};
// Google keeps the photo as it was taken (3000 px and more) behind the smaller copy gather.mts saves: a hero is cut from that
const known = existsSync(path.join(dir, "photos.json")) ? JSON.parse(readFileSync(path.join(dir, "photos.json"), "utf8")) : [];
async function original(name) {
  const small = find(name), url = known.find((p) => p.name === path.parse(small).name)?.url ?? "";
  if (!/^https:\/\/lh\d\.googleusercontent\.com\//.test(url)) return small;
  const full = path.join(tryDir, `full-${path.parse(small).name}.jpg`);
  if (!existsSync(full)) {
    const r = spawnSync("curl", ["-sfL", "-m", "60", "-o", full, url.replace(/=[\w-]+$/, "") + "=s0"]);
    if (r.status !== 0) return small;
  }
  return full;
}
const jobs = [];
for (const [i, pick] of picks.entries()) {
  const [name, at] = pick.split("@");
  let [x, y, zoom = 1] = (at ?? "50,40").split(",").map(Number);
  const file = `try-${String.fromCharCode(97 + i)}.webp`;
  let src = await sharp(await original(name)).rotate().toBuffer({ resolveWithObject: true });
  if (zoom > 1) {
    const { width: W, height: H } = src.info, w = Math.round(W / zoom), h = Math.round(H / zoom);
    const left = Math.max(0, Math.min(W - w, Math.round((x / 100) * W - w / 2))), top = Math.max(0, Math.min(H - h, Math.round((y / 100) * H - h * 0.24)));
    src = await sharp(src.data).extract({ left, top, width: w, height: h }).toBuffer({ resolveWithObject: true });
    [x, y] = [50, 0];
  }
  const o = await sharp(src.data).resize({ width: 1700, height: 1900, fit: "inside", withoutEnlargement: true }).webp({ quality: 80 }).toFile(path.join(tryDir, file));
  const image = { file, alt: "", width: String(o.width), height: String(o.height), position: `${x}% ${y}%` };
  jobs.push({ template: site.template, data: { ...site.data, images: { ...site.data.images, hero: image, heroMobile: image } }, home: true, name, small: Math.min(o.width, o.height) < 900, w: o.width, h: o.height });
}
const pages = renderPages(jobs.map(({ template, data, home }) => ({ template, data, home })));
const { url, close } = await servePages((u) => pages[Number((/^\/try-(\d)$/.exec(u) ?? [])[1])]?.get(""), [tryDir, path.join(dir, "site")]);
const b = await launch();
const shot = [];
await few(jobs.flatMap((_, i) => [[i, 360, 650], [i, 1440, 850]]), 4, async ([i, w, h]) => {
  const page = await b.newPage({ viewport: { width: w, height: h } });
  await routeOutside(page, (u) => /fonts\.(googleapis|gstatic)\.com/.test(u));
  await page.goto(`${url}try-${i}`, { waitUntil: "load" });
  await page.waitForTimeout(900);
  (shot[i] ??= {})[w] = await page.screenshot();
  await page.close();
});
await b.close();
close();
const COL = 520, tiles = [];
for (const [i, j] of jobs.entries()) {
  const label = `${String.fromCharCode(65 + i)}: ${j.name} (${j.w}x${j.h})`;
  tiles.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${COL}" height="44"><text x="4" y="31" font-family="sans-serif" font-size="25" font-weight="700" fill="#fff">${label}</text></svg>`), left: i * (COL + 16), top: 0 });
  tiles.push({ input: await sharp(shot[i][360]).resize({ width: COL }).toBuffer(), left: i * (COL + 16), top: 48 });
  tiles.push({ input: await sharp(shot[i][1440]).resize({ width: COL }).toBuffer(), left: i * (COL + 16), top: 48 + Math.round((650 / 360) * COL) + 14 });
}
await sharp({ create: { width: jobs.length * (COL + 16) - 16, height: 48 + Math.round((650 / 360) * COL) + 14 + Math.round((850 / 1440) * COL), channels: 3, background: "#222" } }).composite(tiles).jpeg({ quality: 86 }).toFile(path.join(shots, "hero-try.jpg"));
for (const [i, j] of jobs.entries()) console.log(`${String.fromCharCode(65 + i)}: try/${j.data.images.hero.file} ${JSON.stringify({ width: String(j.w), height: String(j.h), position: j.data.images.hero.position })}`);
for (const j of jobs.filter((x) => x.small)) console.log(`${j.name} is small (${j.w}x${j.h}): it will look soft on a phone.`);
console.log(`Look at ${path.join(shots, "hero-try.jpg")} and keep the best one.`);
