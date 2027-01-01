import { after } from "next/server";
import { PICTURE_SIZES, picture, pictureTag } from "@/lib/pictures";

/**
 * A stored site's pictures, through this app's CDN: /f/<slug>/<file> fetches
 * the file from Replymint's file store (app/api/site-files on the loopfinity2
 * Worker) once and lets Vercel's edge keep it, so a page of 50 photos loads
 * from the nearest edge on the same connection as the page instead of 50
 * trips to the Worker (about 0.3 to 0.7 s each, 15 December 2026).
 * /f/<slug>/w1080/<file> is the same picture at most 1080 wide, WebP at
 * quality 75 (transparency kept, never enlarged): what pages ask for
 * (lib/detailing-page.ts), about half the bytes of the originals. Done here
 * with sharp rather than Vercel's image optimizer, which has a monthly quota.
 * /w640/ is the same for a picture shown small on a phone (lib/fast-pictures.ts).
 * Both are kept beside the function too, past a deploy (lib/pictures.ts).
 */

const FILES_ORIGIN = "https://loopfinity2.petrimatyas.workers.dev/api/site-files/";
const SLUG = /^[a-z0-9][a-z0-9-]{0,80}$/;
const FILE = /^[a-z0-9-]{1,60}\.(?:webp|png|jpe?g|gif|ico|svg)$/;
// a day in the browser; a day at the edge, then served stale while it refreshes for a week,
// so a replaced photo shows within a day or so
const CACHE = "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800";

const notFound = () => new Response("Not found", { status: 404, headers: { "Cache-Control": "public, max-age=60, s-maxage=60" } });

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string; file: string[] }> }) {
  const { slug, file: parts } = await params;
  const [size, file] = parts.length === 2 ? [Number(/^w(\d+)$/.exec(parts[0])?.[1]), parts[1]] : [0, parts[0]];
  if (!SLUG.test(slug) || !file || !FILE.test(file) || parts.length > 2 || (parts.length === 2 && !PICTURE_SIZES.has(size))) return notFound();
  if (size && /\.(?:webp|png|jpe?g)$/.test(file)) {
    const made = await picture(slug, size, file).catch(() => null);
    if (!made) return notFound();
    if (made.later) after(made.later);
    return new Response(new Uint8Array(made.body), { headers: { "Content-Type": "image/webp", "Cache-Control": CACHE, "Vercel-Cache-Tag": pictureTag(slug, file) } });
  }
  const r = await fetch(`${FILES_ORIGIN}${slug}/${file}`, { cache: "no-store" }).catch(() => null);
  if (!r || !r.ok) return notFound();
  const type = r.headers.get("content-type") ?? "application/octet-stream";
  if (!r.body) return notFound();
  return new Response(r.body, { headers: { "Content-Type": type, "Cache-Control": CACHE } });
}
