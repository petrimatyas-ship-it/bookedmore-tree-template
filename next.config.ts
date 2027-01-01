import type { NextConfig } from "next";
import { existsSync, readFileSync, readdirSync } from "fs";
import path from "path";

/** Every detailing demo built from demo-templates/detailing (one JSON per business). */
const detailingSlugs = readdirSync(path.join(process.cwd(), "demo-templates/detailing/businesses"))
  .filter((f) => f.endsWith(".json"))
  .map((f) => f.replace(/\.json$/, ""));

/**
 * A site on a host of its own (domingotreeservice.morebookednow.com): host ->
 * the slug it shows at "/". Each host must also be added to this Vercel
 * project's domains and pointed here in DNS; the page itself is unchanged,
 * still at demo.morebookednow.com/<slug>.
 */
const ownDomains = Object.entries(
  JSON.parse(readFileSync(path.join(process.cwd(), "own-domains.json"), "utf8")) as Record<string, string>
).filter(([host, slug]) => /^[a-z0-9.-]+$/.test(host) && /^[a-z0-9][a-z0-9-]{1,80}$/.test(slug));

/**
 * A customer's payment link: morebookednow.com/pay/<customer> sends them on to
 * their Stripe checkout (pay-links.json: customer -> Stripe URL), so the link
 * in an email reads as ours and carries their name.
 */
const payLinks = Object.entries(JSON.parse(readFileSync(path.join(process.cwd(), "pay-links.json"), "utf8")) as Record<string, string>).filter(
  ([slug, url]) => /^[a-z0-9][a-z0-9-]{1,80}$/.test(slug) && /^https:\/\/buy\.stripe\.com\//.test(url)
);

/**
 * A domain a customer's site moved away from: host -> the host it lives on now
 * (domain-redirects.json), sent there for good with the path kept, so links and
 * Google's listing of the old name still land. The old host stays on this
 * Vercel project and in DNS; only the map here changes.
 */
const domainRedirects = Object.entries(JSON.parse(readFileSync(path.join(process.cwd(), "domain-redirects.json"), "utf8")) as Record<string, string>).filter(
  ([from, to]) => /^[a-z0-9.-]+$/.test(from) && /^[a-z0-9.-]+$/.test(to)
);

/** A hand-built page lives in public/<slug>/index.html; a stored one is the [slug] route. */
const pageOf = (slug: string) =>
  existsSync(path.join(process.cwd(), "public", slug, "index.html")) ? `/${slug}/index.html` : `/${slug}`;

const nextConfig: NextConfig = {
  // Sites the Replymint site maker stores are rendered per request from their
  // template, so the templates ship with those two routes.
  outputFileTracingIncludes: {
    "/[slug]": ["./demo-templates/detailing/template.html", "./demo-templates/pressure-washing/template.html", "./demo-templates/landscaping/template.html", "./demo-templates/contractor/template.html", "./demo-templates/cleaning/template.html"],
    "/api/sites": ["./demo-templates/detailing/**/*", "./demo-templates/pressure-washing/template.html", "./demo-templates/landscaping/template.html", "./demo-templates/contractor/template.html", "./demo-templates/cleaning/template.html"]
  },
  images: {
    // Demo pages show the prospect's own logo, served from wherever their
    // site or Google keeps it. The host is not known ahead of time.
    remotePatterns: [{ protocol: "https", hostname: "**" }]
  },
  // the pressure washing page's hero: kept by the browser, a new picture gets a new name
  async headers() {
    return ["/wash-kit/:file*", "/tree-kit/:file*", "/garden-kit/:file*", "/works-kit/:file*", "/general-kit/:file*", "/remodel-kit/:file*", "/fence-kit/:file*", "/concrete-kit/:file*", "/junk-kit/:file*", "/plumb-kit/:file*"].map((source) => ({ source, headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }));
  },
  async redirects() {
    return [
      ...domainRedirects.map(([from, to]) => ({
        source: "/:path*",
        has: [{ type: "host" as const, value: from.replace(/\./g, "\\.") }],
        destination: `https://${to}/:path*`,
        permanent: true
      })),
      ...payLinks.map(([slug, url]) => ({ source: `/pay/${slug}`, destination: url, permanent: false }))
    ];
  },
  // Hand-built demo pages are plain HTML in public/<name>/index.html, so
  // demo.morebookednow.com/<name> serves them without the trailing file name.
  async rewrites() {
    return {
      // Before the app's own pages, or "/" would be the home page on every host.
      beforeFiles: [
        // a stored site's other pages on its own host: /about -> /<slug>/about (not the app's
        // api, its scripts, the pictures at /f/, /wash-kit/, /tree-kit/ and /garden-kit/, robots.txt or the sitemap, nor /<slug> itself: the
        // rules are checked again after "/" -> "/<slug>", which would otherwise double the slug).
        ...ownDomains
          .filter(([, slug]) => pageOf(slug) === `/${slug}`)
          .map(([host, slug]) => ({
            source: `/:path((?!api/|_next/|f/|wash-kit/|tree-kit/|garden-kit/|(?:works|general|remodel|fence|concrete|junk|plumb)-kit/|${slug}(?:/|$)|robots\\.txt|sitemap\\.xml|favicon\\.ico).+)`,
            has: [{ type: "host" as const, value: host.replace(/\./g, "\\.") }],
            destination: `/${slug}/:path`
          })),
        ...ownDomains.map(([host, slug]) => ({
          source: "/",
          has: [{ type: "host" as const, value: host.replace(/\./g, "\\.") }],
          destination: pageOf(slug)
        }))
      ],
      afterFiles: [
        { source: "/angel-pro", destination: "/angel-pro/index.html" },
        ...detailingSlugs.map((slug) => ({ source: `/${slug}`, destination: `/${slug}/index.html` }))
      ],
      fallback: []
    };
  }
};

export default nextConfig;
