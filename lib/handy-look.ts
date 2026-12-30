/**
 * What the handyman page (demo-templates/handyman/README.md) adds to its three steps: each one's
 * picture, a pencil drawing that suits every handyman (/f/handyman-kit/: `step-n` is the pencil,
 * `step-n-a` where the site's own colour goes and how thick), and where its bubble (`more`) leads.
 */
const ALT = ["A hand ticking off jobs on a to-do list, a screwdriver and a loose cabinet knob beside it", "A handyman measuring a door with a tape measure", "A handyman with a tool belt putting a kitchen cabinet door back on its hinges"];

type Step = { title?: string; text?: string; more?: string };

export function handyFields(data: Record<string, unknown>): Record<string, unknown> {
  // the stars filled as far as the score goes, and the rating on the hero only when it helps them
  const score = Number((data.rating as { score?: string } | undefined)?.score);
  const rating = score > 0 ? { rating: { ...(data.rating as object), pct: `${Math.round(score * 20)}%`, top: score >= 4.7 } } : {};
  const steps = data.steps as { items?: Step[] } | undefined;
  if (!steps?.items) return rating;
  const tel = (data.phone as { tel?: string } | undefined)?.tel;
  const list = { link: "Write my list", href: "#est" };
  const links = [list, list, data.gallery ? { link: "See our work", href: "#work" } : list];
  return {
    ...rating,
    steps: {
      ...steps,
      items: steps.items.slice(0, 3).map((s, i) => ({ ...s, ...links[i], sms: i === 0 && tel ? `sms:${tel}` : "", n: i + 1, pic: `/f/handyman-kit/w1080/step-${i + 1}.webp`, wash: `/f/handyman-kit/w1080/step-${i + 1}-a.webp`, alt: ALT[i] })),
    },
  };
}
