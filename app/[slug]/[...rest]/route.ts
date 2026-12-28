import { INDEXNOW_KEY } from "@/lib/site-urls";
import { getSite, takenCallSlots } from "@/lib/db";
import { callSlots } from "@/lib/calls";
import { isLocked, isTemplate, renderSite } from "@/lib/detailing-page";
import { offerPage, ownPage } from "@/lib/offer";
import { ownDomainSlug, ownSiteData, pageHeaders } from "@/lib/own-domains";

/**
 * demo.morebookednow.com/<slug>/<page> for a full stored site (`pages: true`,
 * scripts/site-pages.mjs): its about, services, service, gallery, reviews,
 * service areas, FAQ and contact pages; and on every stored site, /<slug>/live,
 * the offer that makes the preview live, and /<slug>/own, buying it outright
 * (lib/offer.ts). Anything else is not found.
 */

export const dynamic = "force-dynamic";

const notFound = () =>
  new Response("<!doctype html><title>Not found</title><p>This page isn't here.</p>", {
    status: 404,
    headers: { "Content-Type": "text/html; charset=utf-8" }
  });

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string; rest: string[] }> }) {
  const { slug, rest } = await params;
  // the file IndexNow reads to know a site sent its own list of pages (lib/site-urls.ts)
  if (Array.isArray(rest) && rest.length === 1 && rest[0] === `${INDEXNOW_KEY}.txt`) return new Response(INDEXNOW_KEY, { headers: { "Content-Type": "text/plain" } });
  const site = await getSite(slug);
  if (!site || !Array.isArray(rest) || rest.length > 2) return notFound();
  if (rest.length === 1 && (rest[0] === "live" || rest[0] === "own")) {
    const name = String(site.data.name ?? slug);
    // the call times still free (lib/calls.ts): a slot booked by someone is shown taken
    const slots = rest[0] === "live" ? callSlots() : [];
    const taken = slots.length ? await takenCallSlots(slots).catch(() => new Set<string>()) : new Set<string>();
    return new Response(rest[0] === "live" ? offerPage(slug, name, { slots, taken }) : ownPage(slug, name), {
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" }
    });
  }
  // a preview's other pages are locked until it is bought: back to its home page
  if (isLocked(site.data)) return Response.redirect(new URL(`/${slug}`, _request.url), 302);
  const own = ownDomainSlug(_request) === slug;
  const html = renderSite(isTemplate(site.template) ? site.template : "detailing", own ? ownSiteData(_request, site.data) : site.data, rest.join("/"));
  if (html === null) return notFound();
  return new Response(html, { headers: pageHeaders(own, slug) });
}
