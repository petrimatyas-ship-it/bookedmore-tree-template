/**
 * What the painting template's second look reads (demo-templates/painting/README.md, "The brush
 * look"): `brush`, whether the site has it, and its three steps, each with a picture. The pictures
 * are the template's own and suit every painter (/f/paint-kit/): pencil drawings with one wash of
 * the site's own colour (`duo-n` is the pencil, `duo-n-a` where the colour goes and how thick), and with
 * `colors.second` a second wash (`duo-n-b`: the sofa, some chips, the painter's tape); or with
 * `steps.drawn: false` photographs.
 */
const ALT = ["A phone taking a picture of an old, marked wall", "Writing down an estimate next to a fan of paint colors", "A painter rolling fresh paint on a living room wall"];

type Step = { title?: string; text?: string; more?: string };
/** Where each step's bubble (`more`) leads; on a phone the first one opens a text message instead. */
const LINK = [
  { link: "Get a free estimate", href: "#est" },
  { link: "Get a free estimate", href: "#est" },
  { link: "See our work", href: "#work" },
];

export function paintFields(data: Record<string, unknown>): Record<string, unknown> {
  const brush = data.look === "brush";
  const steps = data.steps as { items?: Step[]; drawn?: boolean } | undefined;
  if (!brush || !steps?.items) return { brush };
  const drawn = steps.drawn !== false;
  const two = drawn && Boolean((data.colors as { second?: string } | undefined)?.second);
  const tel = (data.phone as { tel?: string } | undefined)?.tel;
  const links = data.gallery ? LINK : [LINK[0], LINK[1], LINK[0]];
  return {
    brush,
    steps: {
      ...steps,
      drawn,
      items: steps.items.slice(0, 3).map((s, i) => ({ ...s, ...links[i], sms: i === 0 && tel ? `sms:${tel}` : "", n: i + 1, pic: `/f/paint-kit/w1080/${drawn ? "duo" : "step"}-${i + 1}.webp`, alt: ALT[i], wash: drawn ? `/f/paint-kit/w1080/duo-${i + 1}-a.webp` : "", wash2: two ? `/f/paint-kit/w1080/duo-${i + 1}-b.webp` : "" })),
    },
  };
}
