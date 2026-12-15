/**
 * A stored site's pictures, through this app's CDN: /f/<slug>/<file> fetches
 * the file from Replymint's file store (app/api/site-files on the loopfinity2
 * Worker) once and lets Vercel's edge keep it, so a page of 50 photos loads
 * from the nearest edge on the same connection as the page instead of 50
 * trips to the Worker (about 0.3 to 0.7 s each, 15 December 2026). Pages ask
 * for this path in place of the Worker's (lib/detailing-page.ts).
 */

const FILES_ORIGIN = "https://loopfinity2.petrimatyas.workers.dev/api/site-files/";
const SLUG = /^[a-z0-9][a-z0-9-]{0,80}$/;
const FILE = /^[a-z0-9-]{1,60}\.(?:webp|png|jpe?g|gif|ico|svg)$/;

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string; file: string }> }) {
  const { slug, file } = await params;
  if (!SLUG.test(slug) || !FILE.test(file)) return new Response("Not found", { status: 404 });
  const r = await fetch(`${FILES_ORIGIN}${slug}/${file}`, { cache: "no-store" }).catch(() => null);
  if (!r || !r.ok || !r.body) return new Response("Not found", { status: 404, headers: { "Cache-Control": "public, max-age=60, s-maxage=60" } });
  return new Response(r.body, {
    headers: {
      "Content-Type": r.headers.get("content-type") ?? "application/octet-stream",
      // a day in the browser; a week at the edge, served stale while it refreshes for a month, so a replaced photo shows within a day or so
      "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=2592000"
    }
  });
}
