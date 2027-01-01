import { NextResponse, after } from "next/server";
import { readdirSync } from "fs";
import path from "path";
import { readyPictures } from "@/lib/pictures";
import { freshPages } from "@/lib/own-domains";
import { announce } from "@/lib/site-urls";
import { deleteSite, getEngagement, getSite, nextCount, putSite, SLUG_RE, type StoredSite } from "@/lib/db";
import { isTemplate, renderSite } from "@/lib/detailing-page";
import { sitePaths } from "@/scripts/site-pages.mjs";
import { siteMakerKeyOk } from "@/lib/site-maker-key";
import { ROOF_LOOKS, ROOF_TURN, roofLook } from "@/lib/roof-looks";
import { PAINT_LOOKS, paintTurn } from "@/lib/paint-look";

/**
 * Sites the Replymint site maker builds (loopfinity, lib/site-maker.ts).
 *
 *   POST   { slug, template, data } -> { url }   stores or replaces it;
 *          template is "detailing", "pressure-washing", "landscaping", "lawn", "roofing", "contractor", "cleaning", "painting", "handyman", "handyman-photos", "remodel", "fresh-wash", "yards", "trees", "garden", "works" or "window-cleaning" (lib/detailing-page.ts)
 *   GET    ?slug=                               -> { site, visits } (each visit: when, where, device, and
 *                                                  how far it scrolled, how long it stayed, what it tapped)
 *   GET    ?slug=&data=1                        -> the same, with the stored template and data
 *                                                  (a finished site to copy from)
 *   DELETE ?slug=                               -> { ok }
 *
 * Every call needs `Authorization: Bearer <SITE_MAKER_KEY>`. A stored site is
 * served at /<slug> by app/[slug]/route.ts with its template (the detailing
 * one is the same the hand-built detailing pages use).
 */

export const dynamic = "force-dynamic";

/** Addresses already taken by the app itself or a hand-built page. */
function taken(slug: string): boolean {
  const fixed = ["about", "api", "demo", "demo-assets", "modern", "pricing", "quote", "reviews", "service-areas", "services", "tree-service", "angel-pro", "images", "review", "robots", "sitemap", "sms-consent"];
  if (fixed.includes(slug)) return true;
  try {
    return readdirSync(path.join(process.cwd(), "demo-templates/detailing/businesses")).includes(`${slug}.json`);
  } catch {
    return false;
  }
}

const no = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  if (!siteMakerKeyOk(request.headers.get("authorization"))) return no("Not allowed.", 403);
  let body: { slug?: unknown; template?: unknown; data?: unknown };
  try {
    body = await request.json();
  } catch {
    return no("Invalid JSON.", 400);
  }
  const slug = typeof body.slug === "string" ? body.slug : "";
  if (!SLUG_RE.test(slug)) return no("Invalid slug.", 400);
  if (taken(slug)) return no("That address is taken.", 409);
  const template = body.template;
  if (!isTemplate(template)) return no("Invalid template.", 400);
  const data = body.data as Record<string, unknown> | undefined;
  if (!data || typeof data !== "object" || data.slug !== slug) return no("Invalid data: its slug must match.", 400);
  if (JSON.stringify(data).length > 400_000) return no("Invalid data: too large.", 413);
  const before = await getSite(slug);
  // A roofer keeps the look they were saved with; a new one gets the next in turn (lib/roof-looks.ts).
  if (template === "roofing" && !ROOF_LOOKS.some((l) => l === data.look)) {
    data.look = before?.template === "roofing" ? roofLook(before.data.look) : ROOF_TURN[((await nextCount("roof-look")) - 1) % ROOF_TURN.length];
  }
  // The same for painters and their two looks (lib/paint-look.ts); a site from before the looks has the first.
  if (template === "painting" && !PAINT_LOOKS.some((l) => l === data.look)) {
    data.look = before?.template === "painting" ? (before.data.look ?? "first") : paintTurn(await nextCount("paint-look"), data);
  }
  // Every page rendered once before storing, so a site with a gap is refused, not shown broken.
  let pages = "";
  for (const path of sitePaths(data)) {
    try {
      const html = renderSite(template, data, path);
      pages += html ?? "";
      if (html === null) return no(`Invalid data: no page at /${path}.`, 400);
    } catch (e) {
      return no(`Invalid data${path ? ` (/${path})` : ""}: ${(e as Error).message}`, 400);
    }
  }
  const now = new Date().toISOString();
  const site: StoredSite = { slug, template, data, createdAt: before?.createdAt ?? now, updatedAt: now };
  await putSite(site);
  const fresh = await freshPages(slug);
  const announced = await announce(site);
  // its pictures, ready before the prospect opens the link
  after(() => readyPictures(slug, pages, true));
  return NextResponse.json({ url: new URL(`/${slug}`, request.url).toString(), fresh, announced, ...(template === "roofing" || template === "painting" ? { look: data.look } : {}) });
}

export async function GET(request: Request) {
  if (!siteMakerKeyOk(request.headers.get("authorization"))) return no("Not allowed.", 403);
  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  const site = await getSite(slug);
  if (!site) return no("Not found.", 404);
  // Page loads grouped into visits, for "has the prospect opened it?", and what
  // each one did: how far down they scrolled, how long they stayed, what they tapped.
  type Visit = { at: string; where?: string; device?: string; page?: string; scrolled?: number; seconds?: number; actions?: string[]; chat?: boolean; liked?: boolean; change?: string };
  const visits = new Map<string, Visit>();
  const events = await getEngagement(slug);
  for (const e of events) {
    if (e.event !== "view") continue;
    visits.set(e.visit ?? e.at, { at: e.at, where: e.where, device: e.device, page: e.page });
  }
  for (const e of events) {
    const v = e.visit ? visits.get(e.visit) : undefined;
    if (!v) continue;
    if (e.event === "scroll" && typeof e.value === "number") v.scrolled = Math.max(v.scrolled ?? 0, e.value);
    else if (e.event === "dwell" && typeof e.value === "number") v.seconds = Math.max(v.seconds ?? 0, e.value);
    else if (e.event === "assistant") v.chat = true;
    else if (e.event === "cta:like") v.liked = true;
    else if (e.event === "cta:dislike") v.liked = false;
    else if (e.event === "cta:change") {
      v.liked = false;
      if (e.text) v.change = e.text;
    } else if (e.event.startsWith("cta:")) {
      // a buyout offer carries its amount: "buyout:1500"
      const action = e.event.slice(4) + (e.event === "cta:buyout" && typeof e.value === "number" ? `:${e.value}` : "");
      if (!(v.actions ??= []).includes(action)) v.actions.push(action);
    }
  }
  return NextResponse.json(
    {
      site: {
        slug,
        createdAt: site.createdAt,
        updatedAt: site.updatedAt,
        ...(new URL(request.url).searchParams.get("data") === "1" ? { template: site.template ?? "detailing", data: site.data } : {}),
      },
      visits: [...visits.values()],
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function DELETE(request: Request) {
  if (!siteMakerKeyOk(request.headers.get("authorization"))) return no("Not allowed.", 403);
  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  if (!SLUG_RE.test(slug)) return no("Invalid slug.", 400);
  await deleteSite(slug);
  await freshPages(slug);
  return NextResponse.json({ ok: true });
}
