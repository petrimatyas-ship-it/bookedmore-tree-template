import { getSite } from "@/lib/db";
import { isTemplate, renderSite } from "@/lib/detailing-page";
import { ownDomainSlug, ownHost, ownSiteData } from "@/lib/own-domains";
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

const xml = (urls: { loc: string; priority: number }[]) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) => `<url><loc>${u.loc}</loc><changefreq>monthly</changefreq><priority>${u.priority}</priority></url>`).join("\n") +
  `\n</urlset>\n`;

export async function GET(request: Request) {
  const slug = ownDomainSlug(request);
  let urls: { loc: string; priority: number }[];
  if (slug) {
    const base = `https://${ownHost(request)}`;
    const site = await getSite(slug);
    const name = site && isTemplate(site.template) ? site.template : "detailing";
    const data = site ? ownSiteData(request, site.data) : null;
    const linksOf = (path: string) => {
      const html = data ? renderSite(name, data, path) : null;
      const out: string[] = [];
      for (const m of (html ?? "").matchAll(/href="(\/[a-z0-9][a-z0-9\/-]*)"/g)) {
        const p = m[1].replace(/\/$/, "");
        // never the preview's offer pages, nor anything under the slug itself
        if (p === "/live" || p === "/own" || p.startsWith(`/${slug}`) || p.startsWith("/f/") || p.startsWith("/api/")) continue;
        out.push(p);
      }
      return out;
    };
    const paths = new Set<string>(linksOf(""));
    // one level further: the area pages are linked from the service-areas page, not the home page
    for (const p of [...paths]) if (p.split("/").length === 2) for (const q of linksOf(p.slice(1))) paths.add(q);
    urls = [{ loc: base, priority: 1 }, ...[...paths].sort().map((p) => ({ loc: base + p, priority: p.split("/").length > 2 ? 0.6 : 0.8 }))];
  } else {
    urls = [
      ...["", "/services", "/pricing", "/about", "/service-areas", "/reviews", "/quote"].map((p) => ({ loc: `${BASE_URL}${p}`, priority: p === "" ? 1 : 0.8 })),
      ...allAreas.map((area) => ({ loc: `${BASE_URL}/tree-service/${slugify(area.name)}`, priority: 0.6 }))
    ];
  }
  return new Response(xml(urls), { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
