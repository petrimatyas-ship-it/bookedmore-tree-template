import { readdirSync } from "fs";
import path from "path";
import { ownDomainSlug, ownHost } from "@/lib/own-domains";

/**
 * /robots.txt by host. On a stored site's own domain (lib/own-domains.ts) the
 * site is the customer's real one: everything may be crawled, and the sitemap
 * is named. At demo.morebookednow.com the drafts stay private.
 */
export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const slug = ownDomainSlug(request);
  const body = slug
    ? `User-Agent: *\nAllow: /\nDisallow: /${slug}/\n\nSitemap: https://${ownHost(request)}/sitemap.xml\n`
    : [
        "User-Agent: *",
        "Allow: /",
        // Demo drafts are private links sent to one prospect. Never index them.
        "Disallow: /demo/",
        "Disallow: /angel-pro",
        // Hand-built detailing demos, one per file in demo-templates/detailing/businesses.
        ...readdirSync(path.join(process.cwd(), "demo-templates/detailing/businesses"))
          .filter((f) => f.endsWith(".json"))
          .map((f) => `Disallow: /${f.replace(/\.json$/, "")}`),
        ""
      ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
