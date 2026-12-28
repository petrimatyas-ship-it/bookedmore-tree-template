import { getSite } from "@/lib/db";
import { ownDomainSlug, ownHost } from "@/lib/own-domains";
import { siteUrls } from "@/lib/site-urls";
import { allAreas, slugify } from "@/lib/areas";

/**
 * /sitemap.xml by host. On a stored site's own domain it lists that site's
 * pages: its home page, every page its home page links to (the about,
 * services, gallery, reviews, areas, FAQ and contact pages, and each
 * service) and every page those link to (each area's own page), never the
 * offer pages. Elsewhere, the app's own pages.
 */
export const dynamic = "force-dynamic";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://demo.morebookednow.com";

type Entry = { loc: string; priority: number; lastmod?: string };

const xml = (urls: Entry[]) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) => `<url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}<changefreq>monthly</changefreq><priority>${u.priority}</priority></url>`).join("\n") +
  `\n</urlset>\n`;

export async function GET(request: Request) {
  const slug = ownDomainSlug(request);
  let urls: Entry[];
  if (slug) {
    const host = ownHost(request);
    const site = await getSite(slug);
    const lastmod = site?.updatedAt?.slice(0, 10);
    urls = (site ? siteUrls(host, site) : [`https://${host}`]).map((loc, i) => ({ loc, priority: i === 0 ? 1 : loc.split("/").length > 4 ? 0.6 : 0.8, lastmod }));
  } else {
    urls = [
      ...["", "/services", "/pricing", "/about", "/service-areas", "/reviews", "/quote"].map((p) => ({ loc: `${BASE_URL}${p}`, priority: p === "" ? 1 : 0.8 })),
      ...allAreas.map((area) => ({ loc: `${BASE_URL}/tree-service/${slugify(area.name)}`, priority: 0.6 }))
    ];
  }
  return new Response(xml(urls), { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
