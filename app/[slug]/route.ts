import { after } from "next/server";
import { getSite } from "@/lib/db";
import { isTemplate, renderVisit } from "@/lib/detailing-page";
import { readyPictures } from "@/lib/pictures";
import { ownDomainSlug, ownSiteData, pageHeaders } from "@/lib/own-domains";

/**
 * demo.morebookednow.com/<slug> for a site the Replymint site maker stored
 * (app/api/sites). The app's own pages and the hand-built pages in public/
 * are matched before this, so it only sees addresses nothing else claims.
 */

export const dynamic = "force-dynamic";

const notFound = () =>
  new Response("<!doctype html><title>Not found</title><p>This page isn't here.</p>", {
    status: 404,
    headers: { "Content-Type": "text/html; charset=utf-8" }
  });

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const site = await getSite(slug);
  if (!site) return notFound();
  const own = ownDomainSlug(request) === slug;
  const html = renderVisit(isTemplate(site.template) ? site.template : "detailing", own ? ownSiteData(request, site.data) : site.data);
  if (html === null) return notFound();
  after(() => readyPictures(slug, html));
  return new Response(html, { headers: pageHeaders(own, slug) });
}
