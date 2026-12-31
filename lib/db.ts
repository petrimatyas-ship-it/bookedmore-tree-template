import { promises as fs } from "fs";
import os from "os";
import path from "path";
import type { SiteConfig } from "@/lib/site-config";
import { withOverrides } from "@/lib/demo-overrides";

/**
 * The demo store, read side.
 *
 * Upstash Redis over REST (KV_REST_API_URL / KV_REST_API_TOKEN — the names
 * Vercel sets for you) in production, the same pair of variables the
 * marketing site writes with. Both projects must point at one database.
 *
 * Without those variables it falls back to a folder on disk, shared by
 * default with the marketing site running on the same machine, so the whole
 * pipeline can be exercised locally with no accounts. Never use that in
 * production: serverless instances do not share a filesystem.
 */

const KV_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const KV_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

export const usingKv = Boolean(KV_URL && KV_TOKEN);

const FILE_DIR = process.env.DEMO_STORE_DIR || path.join(os.tmpdir(), "morebookednow-demos");

export type DemoFraming = "has_site" | "no_site";

export type DemoRecord = {
  slug: string;
  leadId: string;
  createdAt: string;
  expiresAt: string;
  config: SiteConfig;
  /** Raw pulled reviews / photos / hours. Written in a later step, unused today. */
  enrichment: unknown | null;
  framing: DemoFraming;
};

export const SLUG_RE = /^[a-z0-9][a-z0-9-]{1,80}$/;

async function kv(command: unknown[]): Promise<unknown> {
  const res = await fetch(KV_URL as string, {
    method: "POST",
    headers: { Authorization: `Bearer ${KV_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store"
  });
  if (!res.ok) throw new Error(`KV error ${res.status}`);
  return (await res.json()).result;
}

function filePath(slug: string) {
  return path.join(FILE_DIR, `demo-${slug}.json`);
}

export async function getDemo(slug: string): Promise<DemoRecord | null> {
  if (!SLUG_RE.test(slug)) return null;

  let raw: string | null = null;
  try {
    if (usingKv) {
      raw = ((await kv(["GET", `demo:${slug}`])) as string | null) ?? null;
    } else {
      raw = await fs.readFile(filePath(slug), "utf8");
    }
  } catch (err) {
    if ((err as NodeJS.ErrnoException)?.code !== "ENOENT") {
      console.error("[db] Failed to read demo", slug, err);
    }
    return null;
  }

  if (!raw) return null;
  try {
    const demo = JSON.parse(raw) as DemoRecord;
    return { ...demo, config: withOverrides(demo.slug, demo.config) };
  } catch (err) {
    console.error("[db] Corrupt demo record", slug, err);
    return null;
  }
}

export function isExpired(demo: DemoRecord) {
  return new Date(demo.expiresAt).getTime() < Date.now();
}

/* ------------------------------------------------------------------ */
/* Engagement                                                            */
/* ------------------------------------------------------------------ */

export type EngagementEvent = {
  event: string;
  page: string;
  value?: number;
  at: string;
  /** One id per page load, so events can be grouped into visits. */
  visit?: string;
  /** "Aurora, IL, US", from Vercel's IP location headers. Never the IP itself. */
  where?: string;
  /** "iPhone, Safari", from the user agent. */
  device?: string;
  /** What they would change, with a thumbs down (cta:change, lib/thumbs-bar.ts). */
  text?: string;
};

/** Plenty to judge interest; short enough that a bored tab cannot bloat it. */
const MAX_EVENTS = 200;

/**
 * Appends one thing the owner did with their draft.
 *
 * Kept under its own key rather than on the demo record: this is written far
 * more often than the demo is, and a lost or clashing write must never risk
 * the record the page renders from.
 */
export async function recordEngagement(slug: string, event: EngagementEvent): Promise<void> {
  const key = `engagement:${slug}`;
  try {
    if (usingKv) {
      await kv(["RPUSH", key, JSON.stringify(event)]);
      await kv(["LTRIM", key, -MAX_EVENTS, -1]);
      // Outlives the demo by a fortnight: still useful for following up
      // after the draft itself has come down.
      await kv(["EXPIRE", key, 60 * 60 * 24 * 45]);
      return;
    }
    await fs.mkdir(FILE_DIR, { recursive: true });
    const file = path.join(FILE_DIR, `engagement-${slug}.json`);
    let events: EngagementEvent[] = [];
    try {
      events = JSON.parse(await fs.readFile(file, "utf8")) as EngagementEvent[];
    } catch {
      events = [];
    }
    events.push(event);
    await fs.writeFile(file, JSON.stringify(events.slice(-MAX_EVENTS)), "utf8");
  } catch (err) {
    console.error("[db] Could not record engagement", slug, err);
  }
}

export async function getEngagement(slug: string): Promise<EngagementEvent[]> {
  if (!SLUG_RE.test(slug)) return [];
  try {
    if (usingKv) {
      const raw = (await kv(["LRANGE", `engagement:${slug}`, 0, -1])) as string[] | null;
      return (raw ?? []).map((r) => JSON.parse(r) as EngagementEvent);
    }
    return JSON.parse(await fs.readFile(path.join(FILE_DIR, `engagement-${slug}.json`), "utf8")) as EngagementEvent[];
  } catch {
    return [];
  }
}

/**
 * Write side. The marketing site owns generation, so the only caller here is
 * the dev seed route that renders a hand-written record.
 */
export async function putDemo(demo: DemoRecord): Promise<void> {
  const body = JSON.stringify(demo);
  if (usingKv) {
    const ttl = Math.max(60, Math.floor((new Date(demo.expiresAt).getTime() - Date.now()) / 1000));
    await kv(["SET", `demo:${demo.slug}`, body, "EX", ttl]);
    return;
  }
  await fs.mkdir(FILE_DIR, { recursive: true });
  await fs.writeFile(filePath(demo.slug), body, "utf8");
}

/* ------------------------------------------------------------------ */
/* Owner review notes                                                   */
/* ------------------------------------------------------------------ */

export type FeedbackItem = {
  id: string;
  type: "like" | "dislike" | "change";
  note: string;
  /** CSS path to the element the note is pinned to. */
  selector: string;
  /** The element's visible text, cut short, so a note survives small layout changes. */
  text: string;
  /** The nearest section heading or id, for reading the list without the page. */
  section: string;
  page: string;
  width: number;
  at: string;
  status: "open" | "done";
};

/**
 * Notes the owner pins to parts of a demo in review mode. One JSON list per
 * page under feedback:<slug>, kept until deleted.
 */
export async function getFeedback(slug: string): Promise<FeedbackItem[]> {
  if (!SLUG_RE.test(slug)) return [];
  try {
    const raw = usingKv
      ? ((await kv(["GET", `feedback:${slug}`])) as string | null)
      : await fs.readFile(path.join(FILE_DIR, `feedback-${slug}.json`), "utf8");
    return raw ? (JSON.parse(raw) as FeedbackItem[]) : [];
  } catch {
    return [];
  }
}

export async function putFeedback(slug: string, items: FeedbackItem[]): Promise<void> {
  const body = JSON.stringify(items);
  if (usingKv) {
    await kv(["SET", `feedback:${slug}`, body]);
    return;
  }
  await fs.mkdir(FILE_DIR, { recursive: true });
  await fs.writeFile(path.join(FILE_DIR, `feedback-${slug}.json`), body, "utf8");
}

/* ------------------------------------------------------------------ */
/* Sites the Replymint site maker built                                 */
/* ------------------------------------------------------------------ */

export type StoredSite = {
  slug: string;
  /** Which template in demo-templates/ renders it (lib/detailing-page.ts). */
  template: "detailing" | "pressure-washing" | "landscaping" | "lawn" | "roofing" | "contractor" | "cleaning" | "painting" | "handyman" | "handyman-photos" | "remodel" | "outdoor" | "junk" | "callout" | "fresh-wash" | "yards" | "trees" | "garden" | "window-cleaning";
  /** Everything about the business, the same shape as demo-templates/detailing/businesses/<slug>.json. */
  data: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
};

/**
 * Kept under site:<slug> with no expiry: a site is taken down by the site
 * maker, not by a clock, since the prospect may come back to it weeks later.
 */
export async function getSite(slug: string): Promise<StoredSite | null> {
  if (!SLUG_RE.test(slug)) return null;
  try {
    const raw = usingKv
      ? ((await kv(["GET", `site:${slug}`])) as string | null)
      : await fs.readFile(path.join(FILE_DIR, `site-${slug}.json`), "utf8");
    return raw ? (JSON.parse(raw) as StoredSite) : null;
  } catch {
    return null;
  }
}

export async function putSite(site: StoredSite): Promise<void> {
  const body = JSON.stringify(site);
  if (usingKv) {
    await kv(["SET", `site:${site.slug}`, body]);
    return;
  }
  await fs.mkdir(FILE_DIR, { recursive: true });
  await fs.writeFile(path.join(FILE_DIR, `site-${site.slug}.json`), body, "utf8");
}

/** The next number of a named counter, from 1 (used to hand out the roofing looks in turn). */
export async function nextCount(name: string): Promise<number> {
  if (usingKv) return Number(await kv(["INCR", `count:${name}`]));
  const file = path.join(FILE_DIR, `count-${name}.txt`);
  const n = Number(await fs.readFile(file, "utf8").catch(() => "0")) + 1;
  await fs.mkdir(FILE_DIR, { recursive: true });
  await fs.writeFile(file, String(n), "utf8");
  return n;
}
export async function deleteSite(slug: string): Promise<void> {
  if (usingKv) {
    await kv(["DEL", `site:${slug}`]);
    return;
  }
  await fs.rm(path.join(FILE_DIR, `site-${slug}.json`), { force: true });
}

/**
 * A call time booked from a preview's How it works page (lib/calls.ts): taken
 * once, never twice. Returns false when someone has it already.
 */
export async function takeCallSlot(iso: string, who: string): Promise<boolean> {
  const key = `call:${iso}`;
  if (usingKv) return (await kv(["SET", key, who, "NX", "EX", 60 * 60 * 24 * 21])) === "OK";
  await fs.mkdir(FILE_DIR, { recursive: true });
  try {
    await fs.writeFile(path.join(FILE_DIR, `${key.replace(/[^a-z0-9]/gi, "_")}.txt`), who, { flag: "wx" });
    return true;
  } catch {
    return false;
  }
}

/** Which of these call times are booked already. */
export async function takenCallSlots(isos: string[]): Promise<Set<string>> {
  if (!isos.length) return new Set();
  if (usingKv) {
    const got = ((await kv(["MGET", ...isos.map((t) => `call:${t}`)])) as (string | null)[] | null) ?? [];
    return new Set(isos.filter((_, i) => got[i]));
  }
  const taken = new Set<string>();
  for (const t of isos)
    try {
      await fs.access(path.join(FILE_DIR, `call:${t}`.replace(/[^a-z0-9]/gi, "_") + ".txt"));
      taken.add(t);
    } catch {
      /* free */
    }
  return taken;
}
