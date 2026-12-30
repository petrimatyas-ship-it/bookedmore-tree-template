/**
 * What the painting template's second look reads (demo-templates/painting/README.md, "The brush
 * look"): `brush`, whether the site has it, and its three steps, each with a picture. The pictures
 * are the template's own and suit every painter (/f/paint-kit/): photographs, or with
 * `steps.drawn` pencil drawings, the last one with its freshly painted wall in the site's colour.
 */
const ALT = ["A phone taking a picture of an old, marked wall", "Writing down an estimate next to a fan of paint colors", "A painter rolling fresh paint on a living room wall"];

type Step = { title?: string; text?: string };

export function paintFields(data: Record<string, unknown>): Record<string, unknown> {
  const brush = data.look === "brush";
  const steps = data.steps as { items?: Step[]; drawn?: boolean } | undefined;
  if (!brush || !steps?.items) return { brush };
  const drawn = Boolean(steps.drawn);
  return {
    brush,
    steps: {
      ...steps,
      drawn,
      items: steps.items.slice(0, 3).map((s, i) => ({ ...s, n: i + 1, pic: `/f/paint-kit/w1080/${drawn ? "sketch" : "step"}-${i + 1}.webp`, alt: ALT[i], wall: drawn && i === 2 })),
    },
  };
}
