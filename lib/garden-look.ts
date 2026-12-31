/**
 * The landscaping page (demo-templates/garden/README.md): which of its two looks, and the garden to tap.
 *
 * `yard.items[]` names what the business does; every name has its place in the one picture (public/garden-kit/
 * garden.webp), so only what they really do gets a label. A name that is not in the picture is left out.
 */
type Item = { key: string; title: string; text: string; service?: string; pic?: string };
// where each thing stands in the picture, in % from its left and top edge
const at = (x: number, y: number) => [((x - 6) / 1012) * 100, ((y - 56) / 1435) * 100] as const;
export const SPOTS: Record<string, readonly [number, number]> = {
  hedge: at(845, 215), fence: at(925, 470), pergola: at(330, 215), firepit: at(520, 415), patio: at(345, 505), pots: at(230, 440), steps: at(505, 625),
  flowers: at(735, 590), wall: at(255, 945), pond: at(220, 775), lawn: at(490, 790), beds: at(815, 895), tree: at(140, 1050), mulch: at(885, 1268), plants: at(925, 1040),
  sprinkler: at(737, 1150), path: at(480, 1290), lights: at(563, 1000), boulders: at(950, 1215), soil: at(270, 1365), irrigation: at(330, 1405), drain: at(785, 1420), edging: at(205, 1235)
};

export function gardenFields(data: Record<string, unknown>, look: unknown): Record<string, unknown> {
  const yard = data.yard as { items?: Item[] } | undefined;
  const items = (yard?.items ?? [])
    .filter((i) => i && SPOTS[i.key])
    .map((i) => ({ ...i, x: SPOTS[i.key][0].toFixed(1), y: SPOTS[i.key][1].toFixed(1), a: SPOTS[i.key][0] > 72 ? "-80%" : SPOTS[i.key][0] < 24 ? "-20%" : "-50%" }));
  return { gold: look === "gold", yard: yard && items.length ? { ...yard, items } : null };
}
