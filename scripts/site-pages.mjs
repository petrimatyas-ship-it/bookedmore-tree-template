/**
 * The pages of a full stored site, for the landscaping template.
 *
 * A site whose data sets `pages: true` is a whole site, not one page: the
 * menu, the footer and every "Learn more" open real pages under its address
 * instead of the locked previews.
 *
 *   /<slug>                     home
 *   /<slug>/about               about, why us, reviews
 *   /<slug>/services            every service, how it works, FAQ
 *   /<slug>/services/<value>    one service (services.items[].page), its photos, the quote form
 *   /<slug>/gallery             every work photo (gallery.photos, then gallery.more)
 *   /<slug>/reviews             every review, why us
 *   /<slug>/service-areas       the towns (area.groups or area.cities), map and hours
 *   /<slug>/service-areas/<area>  one area's own page (area.pages[]: its sections, the
 *                               services, the quote form), for the searches people make there
 *   /<slug>/faq                 the FAQ
 *   /<slug>/contact             the quote form, map, hours and phones
 *   /<slug>/<extra>             an article page (extraPages[]: commercial work, soft wash vs
 *                               pressure wash, ...), sections of text, points and photos
 *
 * Both the landscaping and the pressure-washing templates read the views;
 * the gallery page shows gallery.groups (titled sets of photos) when given.
 * `withView(data, path)` returns the data the template renders for that path,
 * with `view` (which sections show, the page's heading, where quote links
 * go) and `pages` (the links), or null when the site has no such page.
 * A site without `pages: true` only has its home page, rendered as before.
 */

const HEADS = {
  about: ["About us", (d) => d.about?.paras?.[0] ?? ""],
  services: ["Our services", (d) => d.services?.intro ?? ""],
  gallery: ["Our work", (d) => d.gallery?.intro ?? ""],
  reviews: ["Reviews", (d) => d.reviews?.intro ?? ""],
  "service-areas": ["Service areas", (d) => d.area?.text ?? d.quote?.intro ?? ""],
  faq: ["Frequently asked questions", (d) => d.faq?.intro ?? ""],
  contact: ["Contact us", (d) => d.quote?.intro ?? ""]
};

export function withView(data, path = "") {
  const p = String(path ?? "").replace(/^\/+|\/+$/g, "");
  const d = { ...data };
  // the painting page's strip after the hero: their wide (landscape) work photos, three or more, else none
  if (d.gallery?.photos) {
    const wide = d.gallery.photos.filter((ph) => Number(ph.width) > Number(ph.height));
    d.gallery = { ...d.gallery, wide: wide.length >= 3 ? wide : null };
  }
  // qshort: the quote after the hero is one button until tapped (quote.top.short); the contact page always shows the form
  const qshort = Boolean(d.quote?.top?.short);
  const home = { home: true, creds: true, qtop: Boolean(d.quote?.top), qshort, services: true, how: true, about: true, work: true, reviews: true, why: true, band: !d.season, areaSec: true, faq: true, contact: true, q: "#quote" };
  if (!data.pages) {
    if (p) return null;
    delete d.pages;
    d.view = home;
    return d;
  }
  // on its own host (www.tgpaint.com) the site is at "/", not "/<slug>" (lib/own-domains.ts)
  const base = d.ownDomain ? "" : `/${d.slug}`;
  const extras = (d.extraPages ?? []).filter((x) => x && /^[a-z0-9-]{2,40}$/.test(x.slug ?? "") && !HEADS[x.slug] && x.slug !== "services");
  const pages = {
    home: base || "/", about: `${base}/about`, services: `${base}/services`, gallery: `${base}/gallery`, reviews: `${base}/reviews`, areas: `${base}/service-areas`, faq: `${base}/faq`, contact: `${base}/contact`,
    extra: extras.filter((x) => x.nav).map((x) => ({ href: `${base}/${x.slug}`, nav: x.nav })),
    more: extras.map((x) => ({ href: `${base}/${x.slug}`, nav: x.nav ?? x.title }))
  };
  d.pages = pages;
  const areaPages = areaPagesOf(d);
  if (areaPages.length) {
    // every page that lists the towns links each one to its page, the home page too;
    // the towns without a page of their own stay plain labels after them
    const linked = new Set(areaPages.map((a) => a.name));
    const rest = (d.area.cities ?? []).filter((c) => !linked.has(c));
    d.area = { ...d.area, links: areaPages.map((a) => ({ href: `${base}/service-areas/${a.slug}`, name: a.name })), cities: rest.length ? rest : null };
  }
  if (!p) {
    d.view = home;
    return d;
  }
  const heads = d.pageHeads ?? {};
  const head = (key, title, lead) => ({
    key,
    title: heads[key]?.title ?? title,
    lead: heads[key]?.lead ?? lead,
    photo: heads[key]?.photo ?? d.images?.hero,
    crumb: heads[key]?.crumb ?? title
  });
  const [first, second, ...rest] = p.split("/");
  if (rest.length) return null;
  if (first === "service-areas" && second) {
    const a = areaPages.find((x) => x.slug === second);
    if (!a) return null;
    const page = { key: "area", title: a.title ?? a.name, lead: a.lead ?? "", photo: a.photo ?? d.images?.hero, crumb: a.name };
    // that town's pin stands out on the map
    if (d.area?.map?.pins) d.area = { ...d.area, map: { ...d.area.map, pins: d.area.map.pins.map((p) => ({ ...p, hi: p.label === (a.pin ?? a.name) })) } };
    d.view = { page, parent: { title: "Service areas", href: pages.areas }, article: a, qtop: true, qshort, services: true, grid: true, band: true, contact: true, q: "#quote" };
    return d;
  }
  if (first === "services" && second) {
    const item = (d.services?.items ?? []).find((s) => s.value === second);
    if (!item) return null;
    const pg = item.page ?? {};
    const service = {
      ...item,
      h2: pg.h2 ?? item.title,
      paras: pg.paras?.length ? pg.paras : [item.text],
      points: pg.points ?? [],
      photos: pg.photos ?? [],
      photo: pg.photo ?? (item.photo ? { file: item.photo, alt: item.photoAlt, width: "1200", height: "900" } : null)
    };
    const h = { key: "service", title: item.title, lead: pg.lead ?? item.text, photo: pg.hero ?? service.photo ?? d.images?.hero, crumb: item.title };
    d.view = { page: h, parent: { title: "Services", href: pages.services }, service, qtop: true, qshort, services: true, grid: true, others: true, faq: true, contact: true, q: "#quote" };
    return d;
  }
  if (second !== undefined) return null;
  const extra = extras.find((x) => x.slug === first);
  if (extra) {
    const page = { key: extra.slug, title: extra.title, lead: extra.lead ?? "", photo: extra.photo ?? d.images?.hero, crumb: extra.crumb ?? extra.nav ?? extra.title };
    d.view = { page, article: extra, band: true, ...formHere(d), q: "#quote" };
    return d;
  }
  const known = HEADS[first];
  if (!known) return null;
  const page = head(first, known[0], known[1](d));
  const views = {
    about: { creds: true, about: true, why: true, reviews: true, band: true },
    services: { services: true, grid: true, how: true, band: true, faq: true },
    gallery: { work: true, all: true, band: true },
    reviews: { reviews: true, all: true, band: true },
    "service-areas": { areas: true, areaSec: true, contact: true },
    faq: { faq: true, band: true },
    contact: { qtop: true, contact: true }
  };
  const q = "#quote";
  // a standard page's own extra content (sections as extraPages have): pageHeads[key].top renders first,
  // .sections after the about block (before the why tiles), .after after the reviews
  const own = heads[first] ?? {};
  const article = own.top?.length ? { sections: own.top } : undefined;
  const mid = own.sections?.length ? { sections: own.sections } : undefined;
  const article2 = own.after?.length ? { sections: own.after } : undefined;
  d.view = { page, ...views[first], ...formHere(d), article, mid, article2, q };
  return d;
}

/**
 * The estimate form on every page, so a "Get a free estimate" button scrolls
 * down to it instead of sending the visitor to another page (the owner's
 * word, 15 December 2026: less friction, fewer lost customers). Where the
 * form sits at the top (landscaping's quote.top) that is the one carrying
 * #quote, so it comes along too.
 */
function formHere(d) {
  return d.quote?.top ? { contact: true, qtop: true } : { contact: true };
}

/** A site's area pages (area.pages[]), with a usable slug each. */
function areaPagesOf(d) {
  return (d.area?.pages ?? []).filter((a) => a && /^[a-z0-9-]{2,40}$/.test(a.slug ?? "") && a.name);
}

/** Every path a site has, for checking that each one renders before it is stored. */
export function sitePaths(data) {
  if (!data?.pages) return [""];
  const extras = (data.extraPages ?? []).map((x) => x?.slug).filter((s) => /^[a-z0-9-]{2,40}$/.test(s ?? "") && !HEADS[s] && s !== "services");
  return ["", ...Object.keys(HEADS), ...(data.services?.items ?? []).map((s) => `services/${s.value}`), ...extras, ...areaPagesOf(data).map((a) => `service-areas/${a.slug}`)];
}
