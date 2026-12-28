import type { StoredSite } from "@/lib/db";
import { isTemplate, renderSite } from "@/lib/detailing-page";
import { ownHostOf } from "@/lib/own-domains";

/** IndexNow's key: public by design, it is served at /<key>.txt on each site to prove the site sent the request. */
export const INDEXNOW_KEY = "37cd081fcc0a026a8f9b855d07cb17e2";

/**
 * Every page of a stored site at its own host: the home page, what it links to,
 * and what those link to (each area's own page), never the offer pages.
 */
export function siteUrls(host: string, site: StoredSite): string[] {
  const base = `https://${host}`;
  const name = isTemplate(site.template) ? site.template : "detailing";
  const data = { ...site.data, ownDomain: true, ownUrl: base };
  const linksOf = (path: string) => {
    const html = renderSite(name, data, path);
    const out: string[] = [];
    for (const m of (html ?? "").matchAll(/href="(\/[a-z0-9][a-z0-9\/-]*)"/g)) {
      const p = m[1].replace(/\/$/, "");
      // never the preview's offer pages, nor anything under the slug itself
      if (p === "/live" || p === "/own" || p.startsWith(`/${site.slug}`) || p.startsWith("/f/") || p.startsWith("/api/")) continue;
      out.push(p);
    }
    return out;
  };
  const paths = new Set<string>(linksOf(""));
  // one level further: a page not linked from the home page
  for (const p of [...paths]) if (p.split("/").length === 2) for (const q of linksOf(p.slice(1))) paths.add(q);
  return [base, ...[...paths].sort().map((p) => base + p)];
}

/**
 * Tells Bing and the other IndexNow engines (DuckDuckGo and Yahoo read Bing's
 * index) that a site on its own domain changed. Google does not take part: it
 * finds changes through the sitemap. Quiet when it fails; crawlers still come.
 */
export async function announce(site: StoredSite): Promise<number> {
  const host = ownHostOf(site.slug);
  if (!host || process.env.VERCEL_ENV !== "production") return 0;
  try {
    const r = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      signal: AbortSignal.timeout(8000),
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host, key: INDEXNOW_KEY, keyLocation: `https://${host}/${INDEXNOW_KEY}.txt`, urlList: siteUrls(host, site) })
    });
    return r.status;
  } catch (e) {
    console.error("IndexNow did not take", host, e);
    return 0;
  }
}
