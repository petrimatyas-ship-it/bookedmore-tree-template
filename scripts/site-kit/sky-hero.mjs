// node scripts/site-kit/sky-hero.mjs <photo> <out-dir> [top] [bottom]
// The hero of the fresh pressure washing page from one normal photo of the business: a clean house in daylight with
// some blue sky over it. Phones: the photo's own sky is carried on upwards, so the words stand on calm blue.
// Laptops: the photo as it is, beside the words. Writes hero-own-m.webp (1080 x 1860) and hero-half.webp (1200 x 1060).
// top and bottom (0 to 1, of the photo's height): the part to show, from just above the roof to the lawn.
import path from "node:path";
import { createRequire } from "node:module";
import { ROOT } from "./lib.mjs";

const sharp = createRequire(path.join(ROOT, "package.json"))("sharp");
const [photo, out, top = "0", bottom = "0.8"] = process.argv.slice(2);
if (!photo || !out) throw new Error("Usage: sky-hero.mjs <photo> <out-dir> [top] [bottom]");

const src = await sharp(photo).rotate().toBuffer();
const { width: w, height: h } = await sharp(src).metadata();
const y = Math.round(h * Number(top));
const part = await sharp(src).extract({ left: 0, top: y, width: w, height: Math.round(h * Number(bottom)) - y }).toBuffer();
// the sky's blue: the bluest pixels of the top fifth
const { data } = await sharp(part).extract({ left: 0, top: 0, width: w, height: Math.round(h * 0.16) }).resize(60, 20, { fit: "fill" }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const px = [];
for (let i = 0; i < data.length; i += 3) px.push([data[i], data[i + 1], data[i + 2]]);
const blue = px.filter(([r, g, b]) => b > 120 && b - r > 30).sort((a, b) => b[2] - b[0] - (a[2] - a[0]));
const pick = blue.length > 30 ? blue.slice(0, Math.ceil(blue.length / 2)) : [[74, 132, 208]];
const sky = [0, 1, 2].map((k) => Math.round(pick.reduce((s, c) => s + c[k], 0) / pick.length));
const mix = (t, to = [16, 66, 150]) => `rgb(${sky.map((c, k) => Math.round(c * (1 - t) + to[k] * t)).join(",")})`;

async function make(name, W, H, box, fade) {
  const ph = await sharp(part).resize({ width: box.w, height: box.h, fit: "cover", position: "top" }).toBuffer();
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${box.w}" height="${box.h}"><defs><linearGradient id="g" ${fade.up ? 'x2="0" y2="1"' : ""}><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="${fade.to}" stop-color="#fff"/></linearGradient></defs><rect width="${box.w}" height="${box.h}" fill="url(#g)"/></svg>`);
  const cut = await sharp(ph).ensureAlpha().composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
  const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><linearGradient id="b" x2="0" y2="1"><stop offset="0" stop-color="${mix(0.72)}"/><stop offset="${fade.up ? 0.42 : 1}" stop-color="${mix(fade.up ? 0.12 : 0.4)}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#b)"/></svg>`);
  const r = await sharp(bg).composite([{ input: cut, left: box.x, top: box.y }]).webp({ quality: 78, effort: 6 }).toFile(path.join(out, name));
  console.log(name, `${r.width} x ${r.height}`, Math.round(r.size / 1024) + " KB");
}
await make("hero-own-m.webp", 1080, 1860, { x: 0, y: 870, w: 1080, h: 990 }, { up: true, to: 0.13 });
// laptops: the photo itself, sharp to its edge, beside the words
const r = await sharp(part).resize({ width: 1200, height: 1060, fit: "cover", position: "top" }).sharpen({ sigma: 0.6 }).webp({ quality: 80, effort: 6 }).toFile(path.join(out, "hero-half.webp"));
console.log("hero-half.webp", `${r.width} x ${r.height}`, Math.round(r.size / 1024) + " KB");
console.log("sky", mix(0));
