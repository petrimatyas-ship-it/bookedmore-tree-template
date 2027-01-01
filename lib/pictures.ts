import { createHash } from "crypto";
import sharp from "sharp";
import { dangerouslyDeleteByTag, getCache } from "@vercel/functions";

/**
 * The phone-sized pictures of stored sites (app/f/[slug]/[...file]), kept where a deploy does not
 * empty them. Vercel's edge starts empty after every deploy and in every region, so the first
 * visitor, most often the prospect, waited 0.4 to 0.9 s for each picture: 0.3 to 0.9 s to fetch it
 * from Replymint's store and about 0.2 s to resize it (1 January 2027). The resized picture now stays in
 * Vercel's runtime cache beside the function for 30 days; a day-old one is still served at once and
 * looked at again behind it.
 */
const FILES_ORIGIN = "https://loopfinity2.petrimatyas.workers.dev/api/site-files/";
export const PICTURE_SIZES = new Set([640, 1080]);
const KEEP = 30 * 86400;
const LOOK_AGAIN = 86400_000;
/** What one entry of the runtime cache may hold, with room to spare. */
const MOST = 1_800_000;

type Kept = { b: string; h: string; at: number };
const keyOf = (slug: string, size: number, file: string) => `picture-1/${slug}/${size}/${file}`;
/** The tag on a picture's copies at the edge. */
export const pictureTag = (slug: string, file: string) => `picture-${slug}-${file.replace(/\./g, "-")}`;

async function kept(key: string): Promise<Kept | null> {
  const k = (await getCache().get(key).catch(() => null)) as Kept | null;
  return k && typeof k.b === "string" && typeof k.at === "number" ? k : null;
}

/** Fetches the original and keeps its phone-sized copy; an unchanged original is not resized again. */
async function make(slug: string, size: number, file: string, before: Kept | null): Promise<Buffer | null> {
  const r = await fetch(`${FILES_ORIGIN}${slug}/${file}`, { cache: "no-store" }).catch(() => null);
  if (!r || !r.ok) return null;
  const original = Buffer.from(await r.arrayBuffer());
  const h = createHash("sha1").update(original).digest("base64url");
  const key = keyOf(slug, size, file), at = Date.now();
  const same = before?.h === h;
  const b = same
    ? before.b
    : (
        await sharp(original)
          .rotate()
          // the hero fills a laptop screen edge to edge: kept at up to 1600 wide so it stays sharp
          .resize({ width: size === 1080 && file.startsWith("hero") && !file.startsWith("hero-mobile") ? 1600 : size, withoutEnlargement: true })
          .webp({ quality: 75 })
          .toBuffer()
      ).toString("base64");
  if (b.length < MOST) await getCache().set(key, { b, h, at } satisfies Kept, { ttl: KEEP, name: "picture" }).catch(() => undefined);
  // a picture replaced under its old name: its copies at the edge go too
  if (before && !same) await dangerouslyDeleteByTag(pictureTag(slug, file)).catch(() => undefined);
  return Buffer.from(b, "base64");
}

/** The picture, and what is left to do once it is sent (null: nothing). */
export async function picture(slug: string, size: number, file: string): Promise<{ body: Buffer; later: (() => Promise<unknown>) | null } | null> {
  const k = await kept(keyOf(slug, size, file));
  if (k) return { body: Buffer.from(k.b, "base64"), later: Date.now() - k.at > LOOK_AGAIN ? () => make(slug, size, file, k).catch(() => null) : null };
  const body = await make(slug, size, file, null);
  return body && { body, later: null };
}

/**
 * Gets every picture of a page ready before anyone asks for it: after a site is stored (`again`:
 * each is compared with its original, so a replaced photo shows at once), and on a visit, at most once a week
 * per site. Four at a time, and never a reason for the caller to fail.
 */
export async function readyPictures(slug: string, html: string, again = false): Promise<number> {
  try {
    const flag = `pictures-ready-1/${slug}`;
    if (!again && (await getCache().get(flag).catch(() => null))) return 0;
    await getCache().set(flag, 1, { ttl: 7 * 86400, name: "pictures-ready" }).catch(() => undefined);
    const list = [...new Set([...html.matchAll(/\/f\/([a-z0-9][a-z0-9-]{0,80})\/w1080\/([a-z0-9-]{1,60}\.(?:webp|png|jpe?g))/g)].map((m) => `${m[1]}/${m[2]}`))].slice(0, 120);
    let done = 0;
    const work = list.flatMap((p) => [1080, 640].map((size) => [...p.split("/"), size] as [string, string, number])).sort((a, b) => b[2] - a[2]);
    await Promise.all(
      Array.from({ length: 4 }, async () => {
        for (let w = work.shift(); w; w = work.shift()) {
          const k = await kept(keyOf(w[0], w[2], w[1]));
          if (k && !again) continue;
          if (await make(w[0], w[2], w[1], k).catch(() => null)) done++;
        }
      })
    );
    return done;
  } catch (e) {
    console.error("Could not get the pictures ready of", slug, e);
    return 0;
  }
}
