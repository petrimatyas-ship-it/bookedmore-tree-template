/**
 * The page for fences, decks and concrete (demo-templates/outdoor/README.md): the styles they build, each with a
 * photo of theirs. No drawings: the owner took them out (31 December 2026).
 */
import { picks, remodelFields, type Pick } from "@/lib/remodel-look";

export function outdoorFields(data: Record<string, unknown>): Record<string, unknown> {
  const out = remodelFields(data);
  const picker = data.picker as { items?: Pick[] } | undefined;
  const items = picks(picker?.items ?? []);
  return { ...out, picker: items && { ...picker, items } };
}
