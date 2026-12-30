/**
 * What the painting template's second look reads (demo-templates/painting/README.md, "The brush
 * look"): `brush`, whether the site has it, and its three steps, each with a picture. The pictures
 * are the template's own and suit every painter (/f/paint-kit/): pencil drawings with one wash of
 * the site's own colour (`draw-n` is the pencil, `wash-n` where the colour goes and how thick), or
 * with `steps.drawn: false` photographs.
 */
const ALT = ["A phone taking a picture of an old, marked wall", "Writing down an estimate next to a fan of paint colors", "A painter rolling fresh paint on a living room wall"];

type Step = { title?: string; text?: string };

export function paintFields(data: Record<string, unknown>): Record<string, unknown> {
  const brush = data.look === "brush";
  const steps = data.steps as { items?: Step[]; drawn?: boolean } | undefined;
  if (!brush || !steps?.items) return { brush };
  const drawn = steps.drawn !== false;
  return {
    brush,
    steps: {
      ...steps,
      drawn,
      items: steps.items.slice(0, 3).map((s, i) => ({ ...s, n: i + 1, pic: `/f/paint-kit/w1080/${drawn ? "draw" : "step"}-${i + 1}.webp`, alt: ALT[i], wash: drawn ? `/f/paint-kit/w1080/wash-${i + 1}.webp` : "" })),
    },
  };
}
