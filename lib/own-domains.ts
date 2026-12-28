import { dangerouslyDeleteByTag } from "@vercel/functions";
import own from "../own-domains.json";

/**
 * A stored site on a host of its own (own-domains.json: host -> slug), such as
 * www.tgpaint.com for True Glaze. next.config.ts sends that host's every path
 * to the site; here the page learns it is being shown there, so its links
 * drop the /<slug> prefix, the sales bar goes and search engines may index it.
 */
const map = own as Record<string, string>;

/** The host a request came to, lowercased, without a port. */
export const ownHost = (request: Request) => (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "").toLowerCase().replace(/:\d+$/, "");

/** Whether a stored site is shown on a domain of its own: a real site, so its quote form sends. */
export const hasOwnDomain = (slug: string) => Object.values(map).includes(slug);

/** The host a stored site is found at, its www one first. */
export function ownHostOf(slug: string): string | null {
  const hosts = Object.keys(map).filter((h) => map[h] === slug);
  return hosts.find((h) => h.startsWith("www.")) ?? hosts[0] ?? null;
}

export function ownDomainSlug(request: Request): string | null {
  return map[ownHost(request)] ?? null;
}

/**
 * A stored site's data as rendered on its own host: `ownDomain` drops the /<slug>
 * prefix and the sales bar, `ownUrl` (https://www.tgpaint.com) is what the page's
 * canonical link and its structured data name instead of the demo address.
 */
export function ownSiteData(request: Request, data: Record<string, unknown>): Record<string, unknown> {
  return { ...data, ownDomain: true, ownUrl: `https://${ownHost(request)}` };
}

/** The tag on every cached page of a stored site. */
const siteTag = (slug: string) => `site-${slug}`;

/**
 * Deletes the kept copies of a stored site's pages at every edge. Without it the first
 * visitor in each region after a change still got the old page (24 December 2026).
 * Never fails the caller: the site is stored either way, and copies expire on their own.
 */
export async function freshPages(slug: string): Promise<boolean> {
  try {
    await dangerouslyDeleteByTag(siteTag(slug));
    return true;
  } catch (e) {
    console.error("Could not clear the cached pages of", slug, e);
    return false;
  }
}

/** The headers a stored site's page goes out with: never indexed at demo.morebookednow.com, indexed on its own host. */
export function pageHeaders(onOwnHost: boolean, slug = ""): Record<string, string> {
  // on its own host the page is the customer's real site: kept at the edge near each visitor for
  // five minutes, then served from there while it refreshes, so a tap answers from the nearest
  // edge instead of rendering in the US each time. The copies carry the site's tag, and storing the
  // site again deletes them (freshPages, called by /api/sites), so a change shows at once
  return onOwnHost
    ? { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=300, stale-while-revalidate=604800", Vary: "Host", ...(slug ? { "Vercel-Cache-Tag": siteTag(slug) } : {}) }
    : { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" };
}
