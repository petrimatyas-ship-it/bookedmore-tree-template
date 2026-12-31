// npx tsx scripts/site-kit/pages.mts < jobs.json
// Renders sites exactly as the demo site does (lib/detailing-page.ts renderSite, with every template's own
// fields), for preview.mjs and hero-try.mjs. Reads [{ template, data, home? }] on stdin, writes
// [{ "<page path>": "<html>" }] on stdout; `home` renders the home page only.
import { readFileSync } from "node:fs";
import { renderSite } from "../../lib/detailing-page";
import { sitePaths } from "../site-pages.mjs";

const jobs = JSON.parse(readFileSync(0, "utf8")) as { template: string; data: Record<string, unknown>; home?: boolean }[];
const out = jobs.map((j) => {
  const pages: Record<string, string | null> = {};
  for (const p of j.home ? [""] : (sitePaths(j.data) as string[])) pages[p] = renderSite(j.template as never, structuredClone({ ...j.data, assets: "/a/" }), p);
  return pages;
});
process.stdout.write(JSON.stringify(out));
