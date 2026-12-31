import { withPageSeo } from "@/lib/page-seo";
import { readFileSync } from "fs";
import path from "path";
import { render } from "@/scripts/render-template.mjs";
import { resolveAssets } from "@/scripts/detailing-assets.mjs";
import { thumbsBar } from "./thumbs-bar";
import { withView } from "@/scripts/site-pages.mjs";
import { brandName } from "@/lib/brand-name";
import { lookFields } from "@/lib/roof-looks";
import { paintFields } from "@/lib/paint-look";
import { handyFields } from "@/lib/handy-look";
import { freshFields } from "@/lib/fresh-look";
import { gardenFields } from "@/lib/garden-look";
import { yardsFields } from "@/lib/yards-look";
import { photoFields } from "@/lib/handy-photos";
import { remodelFields } from "@/lib/remodel-look";
import { outdoorFields } from "@/lib/outdoor-look";
import { junkFields } from "@/lib/junk-look";
import { calloutFields } from "@/lib/callout-look";

/**
 * The demo templates rendered at request time, for sites the Replymint site
 * maker stored (hand-built pages are rendered once, at build time, by
 * scripts/build-detailing-demo.mjs). Same templates, same engine, so the two
 * never drift apart. A value a template needs and the data lacks throws,
 * which the sites API uses to refuse a site before it is stored.
 *
 *   detailing          demo-templates/detailing/template.html
 *   pressure-washing   demo-templates/pressure-washing/template.html (a plain
 *                      local-contractor page; its pictures sit in the same
 *                      data fields, so the same asset resolver serves both)
 *   landscaping        demo-templates/landscaping/template.html (photo-led and
 *                      upscale: gold on cream, serif headings; README beside it)
 *   lawn               demo-templates/lawn/template.html (lawn care: a striped lawn with a
 *                      striped lawn, the lawn cut open, the seasons; reads landscaping data)
 *   roofing            demo-templates/roofing/template.html (roofers: their photo in the
 *                      shape of a house, a three-tap quote box; reads landscaping data)
 *   contractor         demo-templates/contractor/template.html (clean and
 *                      direct, Bert Roofing style, colours from the data)
 *   cleaning           demo-templates/cleaning/template.html (exterior cleaning:
 *                      navy and aqua, Sora headings; reads pressure-washing data)
 *   handyman-photos    demo-templates/handyman-photos/template.html (handymen with good photos: their
 *                      jobs are the menu, a tapped one goes into the form)
 *   trees              demo-templates/trees/template.html (tree services: the roofing page with a treeline, a big
 *                      tree by a house to tap and a cut trunk; reads the roofing data)
 *   garden             demo-templates/garden/template.html (landscapers: the headline on a stone slab or the November
 *                      page in gold, a whole garden to tap; reads the trees data)
 *   garden             demo-templates/garden/template.html (landscapers: the headline on a stone slab, a tired yard
 *                      that gets fixed with a tap; reads the trees data)
 *   yards              demo-templates/yards/template.html (landscapers: their yards as the page, "photos" or
 *                      "magazine"; reads the handyman-photos data)
 *   remodel            demo-templates/remodel/template.html (remodelers and builders: a floor plan to walk
 *                      through, their jobs step by step; reads the handyman-photos data)
 *   outdoor            demo-templates/outdoor/template.html (fences, decks, concrete: every style they build drawn
 *                      in front of a house; reads the handyman-photos data)
 *   junk               demo-templates/junk/template.html (junk removal: a truck that fills up; the same data)
 *   callout            demo-templates/callout/template.html (plumbers, septic, electricians: what is wrong, and what
 *                      to do until they come; the same data)
 *   fresh-wash         demo-templates/fresh-wash/template.html (pressure washing, bright: a wall half washed,
 *                      a pressure gauge to tap; reads the handyman-photos data)
 *   handyman           demo-templates/handyman/template.html (handymen: a house with its
 *                      front wall off, tap a room; reads pressure-washing data and `rooms`)
 *   painting           demo-templates/painting/template.html (painters: a soft
 *                      tinted page, round pills, a coloured block in the headline;
 *                      reads pressure-washing data)
 *   window-cleaning    demo-templates/window-cleaning/template.html (light and cool:
 *                      their photo behind glass with a squeegee to drag; reads
 *                      pressure-washing data)
 */

export const TEMPLATES = ["detailing", "pressure-washing", "landscaping", "lawn", "roofing", "contractor", "cleaning", "painting", "handyman", "handyman-photos", "remodel", "outdoor", "junk", "callout", "fresh-wash", "yards", "trees", "garden", "window-cleaning"] as const;
export type TemplateName = (typeof TEMPLATES)[number];

export const isTemplate = (v: unknown): v is TemplateName => typeof v === "string" && (TEMPLATES as readonly string[]).includes(v);

const cache = new Map<TemplateName, string>();
function templateHtml(name: TemplateName): string {
  let html = cache.get(name);
  if (!html) {
    html = readFileSync(path.join(process.cwd(), `demo-templates/${name}/template.html`), "utf8");
    cache.set(name, html);
  }
  return html;
}

/**
 * One page of a stored site: "" is its home page; a full landscaping site
 * (`pages: true`) has its other pages too (scripts/site-pages.mjs). Null when
 * the site has no page at that path.
 */
/** Replymint's file store, as stored sites' `assets` name it: served through /f/ instead (app/f/[slug]/[file]). */
const STORE = /^https:\/\/loopfinity2\.petrimatyas\.workers\.dev\/api\/site-files\/([a-z0-9][a-z0-9-]{0,80})\/?$/;
const fastAssets = (data: Record<string, unknown>) => {
  const m = typeof data.assets === "string" ? STORE.exec(data.assets) : null;
  // phone-sized (at most 1080 wide, never larger than the original) WebP, cached at the edge
  return m ? { ...data, assets: `/f/${m[1]}/w1080/` } : data;
};

export function renderSite(name: TemplateName, data: Record<string, unknown>, path = ""): string | null {
  const viewed = withView(resolveAssets(fastAssets(data)), path);
  if (!viewed) return null;
  // a service's own page: the list under it is the other services, not this one again. Only the two
  // templates whose footer does not list the services too.
  const v = viewed as { view?: { others?: boolean; service?: { value?: string } }; services?: { items: { value?: string }[] } };
  if ((name === "roofing" || name === "trees" || name === "garden" || name === "landscaping" || name === "lawn") && v.view?.others && v.services) {
    const rest = v.services.items.filter((s) => s.value !== v.view?.service?.value);
    if (rest.length) v.services = { ...v.services, items: rest };
  }
  if (name === "roofing") Object.assign(viewed, lookFields(data.look));
  if (name === "trees" || name === "garden") Object.assign(viewed, lookFields("peak"));
  // the painting page's second look (demo-templates/painting/README.md, "The brush look")
  if (name === "painting") Object.assign(viewed, paintFields(data));
  if (name === "garden") Object.assign(viewed, gardenFields(viewed as Record<string, unknown>, data.look));
  if (name === "handyman") Object.assign(viewed, handyFields(viewed as Record<string, unknown>));
  if (name === "handyman-photos" || name === "fresh-wash") Object.assign(viewed, photoFields(viewed as Record<string, unknown>));
  if (name === "remodel") Object.assign(viewed, remodelFields(viewed as Record<string, unknown>));
  if (name === "outdoor") Object.assign(viewed, outdoorFields(viewed as Record<string, unknown>));
  if (name === "junk") Object.assign(viewed, junkFields(viewed as Record<string, unknown>));
  if (name === "callout") Object.assign(viewed, calloutFields(viewed as Record<string, unknown>));
  if (name === "yards") Object.assign(viewed, yardsFields(viewed as Record<string, unknown>));
  if (name === "fresh-wash") Object.assign(viewed, freshFields(viewed as Record<string, unknown>));
  let html = brandName(render(templateHtml(name), viewed) as string, viewed as Record<string, unknown>);
  // The templates keep a preview out of Google; on its own domain the page is the customer's real
  // site and may be indexed (19 December 2026: tgpaint.com went live still carrying "noindex").
  if (viewed.ownDomain) html = html.replace(/<meta name="robots" content="noindex, nofollow">/g, '<meta name="robots" content="index, follow">');
  // On its own host the page names that host: a canonical link for the page, and the business's
  // structured data points at the real site, not the demo address it was built with.
  const ownUrl = viewed.ownDomain && typeof viewed.ownUrl === "string" ? viewed.ownUrl.replace(/\/$/, "") : "";
  if (ownUrl) {
    // a link written in the data with the demo prefix (/<slug>/before-after) opens the page at its address here
    if (typeof viewed.slug === "string" && viewed.slug) html = html.replaceAll(`href="/${viewed.slug}/`, 'href="/');
    const canonical = `<link rel="canonical" href="${ownUrl}${path ? `/${path.replace(/^\/+|\/+$/g, "")}` : ""}">`;
    html = html.replace('<meta name="robots" content="index, follow">', (m) => `${m}\n${canonical}`);
    html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, (block) =>
      block.replace(/https:\/\/demo\.morebookednow\.com\/[a-z0-9-]+/g, ownUrl)
    );
    // the "unlocks when your site goes live" box is for previews: on the real site nothing opens it, so its
    // words go too (an empty box stays for the page's script)
    html = html.replace(/<div class="lock" id="lock"[\s\S]*?<\/div>\s*<\/div>\s*(?=\n)/, '<div id="lock" hidden></div>');
    html = withPageSeo(html, viewed, ownUrl, path.replace(/^\/+|\/+$/g, ""));
  }
  // A preview asks for a thumbs up or down (lib/thumbs-bar.ts); a site on its own domain does not.
  const slug = typeof viewed.slug === "string" ? viewed.slug : "";
  return viewed.ownDomain || !slug || !html.includes("</body>") ? html : html.replace("</body>", thumbsBar(slug) + "</body>");
}

/**
 * A whole site's other pages stay locked until it is bought: a preview (no `live: true` in
 * its data) shows only the home page, and its menu and links open the "unlocks when your
 * site goes live" box instead of the pages. They are still built and checked when stored
 * (POST /api/sites renders every one), ready for the day it goes live.
 */
export const isLocked = (data: Record<string, unknown>) => Boolean(data.pages) && data.live !== true;

/** What a visitor sees at a stored site's address: its home page, or the page at `path`, locked while a preview. */
export function renderVisit(name: TemplateName, data: Record<string, unknown>, path = ""): string | null {
  if (!isLocked(data)) return renderSite(name, data, path);
  return path ? null : renderSite(name, { ...data, pages: false });
}

export function renderDetailing(data: Record<string, unknown>): string {
  return renderSite("detailing", data) ?? "";
}
