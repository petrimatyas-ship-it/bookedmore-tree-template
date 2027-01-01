// node scripts/site-kit/draw.mjs <out.jpg> "<what the picture shows>" [portrait]
// node scripts/site-kit/draw.mjs <out.png> "<the logo: name, trade, colours, the mark>" logo
// node scripts/site-kit/draw.mjs <out.png> "<the logo, or ->" logo <rough-cutout.png>
//   (the business's own logo, cut roughly from a flyer or a photo, redrawn clean on a transparent background)
// node scripts/site-kit/draw.mjs <out.png> "<what the photo shows, or ->" upscale <in.jpg> [portrait|square]
//   (paints the photo again, larger: it changes faces and lettering, so not for a business's own photos; those get sharpen.py)
//   (a flat logo on a transparent background, for a business with no logo of its own; through the demo site only)
// A last-resort picture from OpenAI's image model, for a service card none of their photos fits. Never for
// the hero, the work gallery or the about section, at most one a site (the owner pays for each), and named in the report's
// warnings. Drawn by the demo site (POST /api/draw, bearer SITE_MAKER_KEY; DEMO_ORIGIN for another instance),
// which holds the OpenAI key; with OPENAI_API_KEY set here it asks OpenAI directly instead
// (quality SITE_MAKER_IMAGE_QUALITY, low by default, about $0.005 each).
import { writeFileSync } from "node:fs";
const [out, subject0, shape, inFile, inShape] = process.argv.slice(2);
const subject = subject0 === "-" ? "" : subject0;
const k = (process.env.OPENAI_API_KEY || "").trim();
const quality = (process.env.SITE_MAKER_IMAGE_QUALITY || "low").trim().toLowerCase();
const up = shape === "upscale";
// `edit` with a file after it: that made picture from the same camera with one thing changed
const edit = shape === "edit" || shape === "sketch"; // `sketch` with a file: that made picture as a pencil and ink drawing
// `logo` with a file after it: that rough logo cutout, redrawn clean on a transparent background
const cleanLogo = shape === "logo" && Boolean(inFile);
const size = cleanLogo ? "1024x1024" : (up || edit ? inShape : shape) === "portrait" ? "1024x1536" : (up || edit ? inShape : shape) === "square" ? "1024x1024" : "1536x1024";
const kind = shape === "logo" ? "logo" : up ? "upscale" : edit ? shape : "photo";
const image = up || edit || cleanLogo ? (await import("node:fs")).readFileSync(inFile).toString("base64") : undefined;
if (!k) {
  const key = (process.env.SITE_MAKER_KEY || "").trim();
  if (!key) {
    console.log("No picture: neither SITE_MAKER_KEY nor OPENAI_API_KEY is set. Leave the card without a photo.");
    process.exit(2);
  }
  const origin = (process.env.DEMO_ORIGIN || "https://demo.morebookednow.com").replace(/\/$/, "");
  const r = await fetch(`${origin}/api/draw`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ subject, size, kind, image, accent: process.env.ACCENT || undefined, accent2: process.env.ACCENT2 || undefined }), // ACCENT="the wall": the one thing in orange on a sketch
  });
  if (!r.ok) {
    console.log("No picture:", r.status, (await r.text()).slice(0, 300));
    process.exit(1);
  }
  writeFileSync(out, Buffer.from(await r.arrayBuffer()));
  console.log("saved", out, "by", r.headers.get("x-model"), r.headers.get("x-tokens") ? `(${r.headers.get("x-tokens")} tokens)` : "");
  process.exit(0);
}
if (!["low", "medium", "high"].includes(quality)) {
  console.log("No picture: SITE_MAKER_IMAGE_QUALITY is off. Leave the card without a photo.");
  process.exit(2);
}
const prompt = `Realistic photo, landscape: ${subject}. Natural colors, sharp focus. No text, no lettering, no logos, no brand names, no license plates, no people.`;
const r = await fetch("https://api.openai.com/v1/images/generations", {
  method: "POST",
  headers: { Authorization: `Bearer ${k}`, "Content-Type": "application/json" },
  body: JSON.stringify({ model: "gpt-image-2", prompt, size, quality, output_format: "jpeg", output_compression: 80, n: 1 }),
});
if (!r.ok) {
  console.log("No picture:", r.status, (await r.text()).slice(0, 300));
  process.exit(1);
}
const b64 = (await r.json()).data?.[0]?.b64_json;
writeFileSync(out, Buffer.from(b64, "base64"));
console.log("saved", out);
