/**
 * The remodeler's page (demo-templates/remodel/README.md): what it adds to the photo-first handyman page it grew from.
 * The rooms to tap are the company's own photos. No drawings: the owner took them out (31 December 2026).
 */
import { photoFields } from "@/lib/handy-photos";

export type Pick = { key: string; title: string; label?: string; text: string; service: string; photo?: string; alt?: string; position?: string };

/** names to tap with a photo each: only those that have one, and none at all when there are fewer than three */
export function picks(items: Pick[]) {
  const shown = items.filter((i) => i.photo);
  return shown.length < 3 ? undefined : shown.map((i, n) => ({ ...i, label: i.label ?? i.title, on: String(n === 0), shown: n === 0 }));
}

export function remodelFields(data: Record<string, unknown>): Record<string, unknown> {
  const out = photoFields(data);
  // up to five steps, each with a photo of a job at that point when they have one
  const steps = data.steps as { items?: object[] } | undefined;
  if (steps?.items) out.steps = { ...steps, items: steps.items.slice(0, 5).map((s, i) => ({ ...s, n: i + 1 })) };
  const plan = data.plan as { items?: Pick[]; whole?: Omit<Pick, "key"> } | undefined;
  const items = picks([...(plan?.items ?? []), ...(plan?.whole ? [{ ...plan.whole, key: "whole" }] : [])]);
  out.plan = items && { ...plan, items };
  return out;
}
