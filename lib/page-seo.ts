/**
 * What search engines and link previews read on a customer's real site (its own
 * domain): a title and description of each page's own, the picture a shared link
 * shows, and structured data for the page. The templates give every page the home
 * page's description and a bare title ("Pavers | ..."), which is fine for a preview
 * and wrong for a site that has to be found (28 December 2026).
 */
type Any = Record<string, any>;

const plain = (v: unknown) =>
  String(v ?? "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;|&apos;|&rsquo;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&ndash;/g, "–")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
const attr = (v: string) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const json = (v: unknown) => JSON.stringify(v).replace(/</g, "\\u003c");
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Whole sentences, in order, as many as fit a search result's line. */
function describe(parts: unknown[], phone: string): string {
  const MAX = 158;
  let out = "";
  for (const s of parts.flatMap((p) => plain(p).split(/(?<=[^A-Z\s][.!?])\s+/)).filter(Boolean)) {
    if (out.includes(s)) continue;
    if (out && `${out} ${s}`.length > MAX) break;
    out = out ? `${out} ${s}` : s;
    if (out.length > MAX) return `${out.slice(0, MAX - 1).replace(/\s+\S*$/, "")}…`;
  }
  const call = phone && !out.includes(phone) ? ` Call or text ${phone}.` : "";
  return out.length + call.length <= MAX ? out + call : out;
}

export function withPageSeo(html: string, d: Any, ownUrl: string, path: string): string {
  const page: Any | undefined = d.view?.page;
  const name = plain(d.name);
  const town = plain(d.schema?.address?.addressLocality);
  const state = plain(d.schema?.address?.addressRegion);
  const place = [town, state].filter(Boolean).join(", ");
  // "pressure washing and soft washing" -> "pressure washing"
  const trade = plain(d.assistant?.trade).split(/,| and | \(/)[0].trim();
  const url = path ? `${ownUrl}/${path}` : ownUrl;

  let title = plain(d.seo?.title);
  let description = plain(d.seo?.description);
  if (page) {
    // a service may name itself the way people search for it (services.items[].page.seo.title: "Driveway cleaning")
    const own = plain(d.view.service?.page?.seo?.title ?? page.title);
    const area = page.key === "area" ? plain(d.view.article?.name) : "";
    const saysPlace = Boolean(state) && new RegExp(`, ${state}\\b`).test(own);
    const head = area
      ? saysPlace ? own : trade && state ? `${cap(trade)} in ${area}, ${state}` : own
      : page.key === "service"
        ? place && !saysPlace ? `${own} in ${place}` : own
        : own.includes(name) || !trade || !place ? own : own.toLowerCase().includes(trade.toLowerCase()) ? `${own} in ${place}` : `${own}: ${trade} in ${place}`;
    title = head.includes(name) ? (place ? `${head} | ${place}` : head) : `${head} | ${name}`;
    description = describe(
      [page.lead, ...(d.view.service?.paras ?? []), ...(d.view.article?.sections?.[0]?.paras ?? []), ...(d.view.mid?.sections?.[0]?.paras ?? [])],
      plain(d.phone?.display)
    ) || description;
  }

  const photo: Any | undefined = page?.photo?.file ? page.photo : d.images?.hero;
  const file = typeof photo?.file === "string" ? photo.file : "";
  const image = file.startsWith("/") ? ownUrl + file : /^https:/.test(file) ? file : "";
  const og = [
    ["og:type", "website"],
    ["og:site_name", name],
    ["og:title", title],
    ["og:description", description],
    ["og:url", url],
    ...(image ? [["og:image", image], ["og:image:alt", plain(photo?.alt)]] : [])
  ].map(([k, v]) => `<meta property="${k}" content="${attr(v)}">`);
  og.push(`<meta name="twitter:card" content="${image ? "summary_large_image" : "summary"}">`);

  const blocks: unknown[] = [];
  if (page) {
    const trail = [{ name: "Home", item: ownUrl }];
    const parent = d.view.parent;
    if (parent?.href) trail.push({ name: plain(parent.title), item: ownUrl + parent.href });
    trail.push({ name: plain(page.crumb ?? page.title), item: url });
    blocks.push({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, ...t })) });
    if (page.key === "service") {
      blocks.push({
        "@context": "https://schema.org", "@type": "Service", name: plain(page.title), description, url,
        provider: { "@type": d.schema?.["@type"] ?? "LocalBusiness", name, telephone: d.schema?.telephone, url: ownUrl },
        areaServed: d.schema?.areaServed
      });
    }
    if (page.key === "faq" && d.faq?.items?.length) {
      blocks.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: d.faq.items.map((f: Any) => ({ "@type": "Question", name: plain(f.q), acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })) });
    }
  }
  const extra = [...og, ...blocks.map((b) => `<script type="application/ld+json">${json(b)}</script>`)].join("\n");
  return html
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${attr(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${attr(description)}">`)
    .replace("</head>", () => `${extra}\n</head>`);
}
