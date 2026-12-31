import { NextResponse } from "next/server";
import { siteMakerKeyOk } from "@/lib/site-maker-key";

/**
 * One picture from OpenAI's image model, for the site maker: a service card
 * none of a business's own photos fits (never the hero, the work gallery or
 * the about section; the build skill says so). Drawn here, on Vercel, so the
 * builder needs no OpenAI key of its own: `POST { subject, size? }` with
 * `Authorization: Bearer <SITE_MAKER_KEY>` answers the JPEG bytes. The model
 * is walked like the chat's: the first one the key can use is kept.
 *
 * `kind: "upscale"` with `image` (a base64 JPEG or PNG, under 3 MB) asks the
 * image editor for the same photo at a higher resolution: for a business's own
 * small pictures (an Instagram collage cut in half) that must stay what they are.
 *
 * `kind: "edit"` with `image` and `subject`: the same picture from the same camera with one
 * thing changed, for a made scene shown in stages (a room before, primed and painted). Only
 * for made pictures, never for a business's own photo. `kind: "sketch"` with `image`: that made
 * picture as a fine pencil and ink drawing on white, for steps; with `accent` (what gets it) one
 * orange watercolour wash on that and nothing else; `accent2` a second one, blue, on other things.
 */

export const maxDuration = 120;

const MODELS = ["gpt-image-2", "gpt-image-1.5", "gpt-image-1", "gpt-image-1-mini", "dall-e-3"];

/** The image models this key's project lists, newest and fullest first; the static list when the listing fails. */
async function candidates(apiKey: string): Promise<string[]> {
  try {
    const r = await fetch("https://api.openai.com/v1/models", { headers: { Authorization: `Bearer ${apiKey}` } });
    if (!r.ok) return MODELS;
    const data = (await r.json()) as { data?: { id?: string }[] };
    const ids = (data.data ?? []).map((m) => m.id ?? "").filter((id) => /^(gpt-image|dall-e)/.test(id) && !/edit|preview/.test(id));
    const rank = (id: string) => {
      const v = Number((id.match(/(\d+(?:\.\d+)?)/) ?? [])[1] ?? 0);
      return (id.startsWith("dall-e") ? -100 : 0) + v * 10 - (/mini|nano/.test(id) ? 1 : 0);
    };
    const listed = [...new Set(ids)].sort((a, b) => rank(b) - rank(a));
    return listed.length ? [...listed, ...MODELS.filter((m) => !listed.includes(m))] : MODELS;
  } catch {
    return MODELS;
  }
}
const SIZES = new Set(["1536x1024", "1024x1536", "1024x1024"]);
let working: string | null = null;

function no(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

/** The reason this key cannot use a model (missing, retired, unverified organization), or null when the failure is something else. */
async function missingModel(r: Response): Promise<string | null> {
  if (r.status !== 404 && r.status !== 403 && r.status !== 400) return null;
  const text = await r.clone().text().catch(() => "");
  return /model_not_found|does not exist|do not have access to (the )?model|invalid model|must be verified|not verified/i.test(text) ? text.slice(0, 200) : null;
}

export async function GET(request: Request) {
  if (!siteMakerKeyOk(request.headers.get("authorization"))) return no("Not allowed.", 403);
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) return no("OPENAI_API_KEY is not set.", 500);
  return NextResponse.json({ models: await candidates(apiKey), working });
}

export async function POST(request: Request) {
  if (!siteMakerKeyOk(request.headers.get("authorization"))) return no("Not allowed.", 403);
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) return no("OPENAI_API_KEY is not set.", 500);
  let body: { accent?: unknown; accent2?: unknown; subject?: unknown; size?: unknown; kind?: unknown; image?: unknown };
  try {
    body = await request.json();
  } catch {
    return no("Send JSON.", 400);
  }
  const upscale = body.kind === "upscale";
  const sketch = body.kind === "sketch";
  const edit = body.kind === "edit" || sketch;
  const accent2 = sketch && typeof body.accent2 === "string" ? body.accent2.trim().slice(0, 500) : "";
  const accent = sketch && typeof body.accent === "string" ? body.accent.trim().slice(0, 500) : "";
  // kind "logo" with `image`: a rough cutout of the business's real logo (from a flyer, a photo)
  // redrawn clean, same shapes and lettering, on a transparent background
  const cleanLogo = body.kind === "logo" && typeof body.image === "string";
  const subject = typeof body.subject === "string" ? body.subject.trim().slice(0, 600) : "";
  if (!upscale && !sketch && subject.length < 8) return no("Say what the picture shows (subject).", 400);
  const input = (upscale || edit || cleanLogo) && typeof body.image === "string" ? Buffer.from(body.image.replace(/^data:[^,]*,/, ""), "base64") : null;
  if ((upscale || edit || cleanLogo) && (!input || input.length < 1000 || input.length > 3_000_000)) return no("Send the picture as base64 (image), under 3 MB.", 400);
  const size = typeof body.size === "string" && SIZES.has(body.size) ? body.size : "1536x1024";
  // kind "logo": a flat logo on a transparent background, for a business that has none; else a photo
  const logo = body.kind === "logo";
  const prompt = upscale
    ? `Reproduce this exact photograph at a higher resolution. Same scene, same framing, same objects, same dirt, stains, colours and light: change nothing, add nothing, remove nothing. Only sharper and more detailed, as if taken with a better camera.${subject ? ` The photo shows ${subject}.` : ""}`
    : sketch
    ? `Redraw this photograph as a masterful hand-drawn sketch by a professional architectural illustrator: fine confident dark graphite and ink lines, precise perspective and proportions, delicate cross-hatching for the shadows, plenty of untouched white paper, the drawing fading out loosely towards the edges. ${accent ? `The whole drawing is black and white pencil on a pure white background, with ${accent2 ? "only two accent colors, first" : "exactly one accent color,"} a vivid orange, laid over the pencil by hand as a real transparent watercolor wash, the way a professional editorial illustrator uses a spot color: visible soft brush strokes, pooled darker edges, lighter and richer areas, a little white paper showing through, the pencil shading visible underneath, loose but confident edges. Never a flat digital fill. The orange goes only on this: ${accent}.${accent2 ? ` A second accent color, a clear bright blue, is laid on in the same watercolor way, in smaller amounts, only on this: ${accent2}. The two colors never mix or touch as one surface.` : ""} Everything else stays colorless.` : "Black and white only, on a pure white background."} The same scene and composition. Realistic, elegant and detailed, not a cartoon, not a comic, no thick outlines, no clip art. No text, no logos, no frame.${subject ? ` ${subject}.` : ""}`
    : edit
    ? `Edit this photograph. Keep the exact same camera position, framing, lens, architecture, windows, light and objects in the same places; the two pictures must line up when laid over each other. Change only this: ${subject}. Realistic photo. No text, no logos, no brand names, no people.`
    : cleanLogo
    ? `Redraw this exact logo clean: the same shapes, the same lettering, the same colours and layout, nothing added, nothing removed, nothing reworded. Crisp edges, flat and sharp like the original vector file. Nothing but the logo, centered, on a fully transparent background: no background scene, no photo, no texture, no shadow.${subject ? ` The logo: ${subject}.` : ""}`
    : logo
    ? `Logo design: ${subject}. Flat vector style, clean shapes, bold and legible, professional like a real company's logo. Nothing but the logo, centered, on a fully transparent background. No mockup, no photo, no shadow, no extra text, no watermark.`
    : `Realistic photo, ${size === "1024x1536" ? "portrait" : "landscape"}: ${subject}. Natural colors, sharp focus, the light of a real job site. No text, no lettering, no logos, no brand names, no license plates, no people's faces.`;
  const quality = (process.env.SITE_MAKER_IMAGE_QUALITY || "medium").trim().toLowerCase();
  const tried: string[] = [];
  const skipped: Record<string, string> = {};
  const list = working ? [working] : await candidates(apiKey);
  for (const model of new Set(list.filter((m): m is string => Boolean(m)))) {
    tried.push(model);
    const isDalle = model.startsWith("dall-e");
    if ((upscale || edit || cleanLogo) && isDalle) continue;
    if ((upscale || edit || cleanLogo) && input) {
      const fd = new FormData();
      fd.append("model", model);
      fd.append("image", new Blob([new Uint8Array(input)], { type: cleanLogo ? "image/png" : "image/jpeg" }), cleanLogo ? "in.png" : "in.jpg");
      fd.append("prompt", prompt);
      fd.append("size", size);
      fd.append("quality", cleanLogo ? "high" : ["low", "medium", "high"].includes(quality) ? quality : "medium");
      fd.append("n", "1");
      if (cleanLogo) {
        fd.append("output_format", "png");
        fd.append("background", "transparent");
      }
      // the newest models reject input_fidelity; the gpt-image-1 line wants it high to keep the photo as it is
      if (/^gpt-image-1(\b|\.|-)/.test(model)) fd.append("input_fidelity", "high");
      const r = await fetch("https://api.openai.com/v1/images/edits", { method: "POST", headers: { Authorization: `Bearer ${apiKey}` }, body: fd });
      if (!r.ok) {
        const why = await missingModel(r);
        if (why) {
          skipped[model] = why;
          continue;
        }
        // a model that cannot edit, or rejects the fidelity flag: try the next one
        const text = (await r.text().catch(() => "")).slice(0, 300);
        if (r.status === 400) {
          skipped[model] = text;
          continue;
        }
        return NextResponse.json({ error: `OpenAI ${r.status}: ${text}`, model, tried, skipped }, { status: 502 });
      }
      const data = (await r.json()) as { data?: { b64_json?: string }[]; usage?: { input_tokens?: number; output_tokens?: number } };
      const b64 = data.data?.[0]?.b64_json;
      if (!b64) return NextResponse.json({ error: "OpenAI sent no picture.", model, tried, skipped }, { status: 502 });
      working = model;
      // what the picture used, so its price can be told: "<input> in, <output> out"
      const used = data.usage ? `${data.usage.input_tokens ?? 0} in, ${data.usage.output_tokens ?? 0} out` : "";
      return new NextResponse(new Uint8Array(Buffer.from(b64, "base64")), { status: 200, headers: { "Content-Type": "image/png", "X-Model": model, "X-Tokens": used, "Cache-Control": "no-store" } });
    }
    const req = isDalle
      ? { model, prompt, size: size === "1024x1536" ? "1024x1792" : size === "1024x1024" ? "1024x1024" : "1792x1024", n: 1 }
      : logo
        ? { model, prompt, size, quality: "high", output_format: "png", background: "transparent", n: 1 }
        : { model, prompt, size, quality: ["low", "medium", "high"].includes(quality) ? quality : "medium", output_format: "jpeg", output_compression: 85, n: 1 };
    const r = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(req),
    });
    if (!r.ok) {
      const why = await missingModel(r);
      if (why) {
        skipped[model] = why;
        continue;
      }
      const text = (await r.text().catch(() => "")).slice(0, 300);
      return NextResponse.json({ error: `OpenAI ${r.status}: ${text}`, model, tried, skipped }, { status: 502 });
    }
    const data = (await r.json()) as { data?: { b64_json?: string; url?: string }[] };
    const first = data.data?.[0];
    let bytes: Buffer;
    if (first?.b64_json) bytes = Buffer.from(first.b64_json, "base64");
    else if (first?.url) {
      // dall-e answers a short-lived link to the picture
      const pic = await fetch(first.url);
      if (!pic.ok) return NextResponse.json({ error: `OpenAI's picture link answered ${pic.status}.`, model, tried, skipped }, { status: 502 });
      bytes = Buffer.from(await pic.arrayBuffer());
    } else return NextResponse.json({ error: "OpenAI sent no picture.", model, tried, skipped }, { status: 502 });
    working = model;
    return new NextResponse(new Uint8Array(bytes), {
      status: 200,
      headers: { "Content-Type": isDalle || logo ? "image/png" : "image/jpeg", "X-Model": model, "Cache-Control": "no-store" },
    });
  }
  return NextResponse.json({ error: "No image model this key can use.", tried, skipped }, { status: 502 });
}
