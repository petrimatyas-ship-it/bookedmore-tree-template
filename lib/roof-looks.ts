/**
 * The roofing template's looks (demo-templates/roofing/README.md, "The looks"): the same page and the
 * same data with another face, so roofers do not all get the same-looking site. A site keeps the look
 * it was saved with; one saved without any gets the next in turn.
 */
export const ROOF_LOOKS = ["peak", "slope", "frame"] as const;
/** The ones new roofers get, in turn. `frame` stays available by name but is not handed out: the owner did not like it (29 December 2026). */
export const ROOF_TURN = ["peak", "slope"] as const satisfies readonly (typeof ROOF_LOOKS)[number][];
export type RoofLook = (typeof ROOF_LOOKS)[number];

/** The look a site's data asks for; the first one when it asks for none. */
export const roofLook = (look: unknown): RoofLook => ROOF_LOOKS.find((l) => l === look) ?? "peak";

/** What the template reads: `look` (its name, a class on the page) and `lk` (one flag per look, for the fonts). */
export const lookFields = (look: unknown) => {
  const l = roofLook(look);
  return { look: l, lk: Object.fromEntries(ROOF_LOOKS.map((x) => [x, x === l])) };
};
