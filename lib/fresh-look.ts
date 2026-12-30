/**
 * What the fresh pressure washing page (demo-templates/fresh-wash/README.md) adds to the photo page's
 * fields: whether a last card fills the row of services, and the pressure gauge: which pressure
 * each surface they wash gets. The gauge reads from the services unless the data has its own
 * (`pressure.items`), and stays away when fewer than three of their services are on it.
 */
type Service = { value: string; title: string; short?: string };
type Surface = { value: string; short: string; level: "Low" | "Medium" | "High"; title: string; text: string };

const SURFACES: [RegExp, Omit<Surface, "value">][] = [
  [/roof/i, { short: "Roof", level: "Low", title: "Soft wash only", text: "Soap does the work. High pressure would tear up the shingles." }],
  [/house|siding|soft ?wash|exterior wash/i, { short: "House", level: "Low", title: "Low and soapy", text: "The green comes off and the siding stays on." }],
  [/gutter|soffit|fascia/i, { short: "Gutters", level: "Low", title: "Low and close", text: "Cleaned out by hand, then the outside washed down." }],
  [/window|glass|solar/i, { short: "Windows", level: "Low", title: "Barely any", text: "A gentle rinse, so nothing gets past the seals." }],
  [/deck|wood|fence|stain/i, { short: "Wood", level: "Medium", title: "Enough for the grey", text: "It lifts the old grey layer and does not chew up the boards." }],
  [/concrete|driveway|patio|paver|sidewalk|walkway|flatwork/i, { short: "Concrete", level: "High", title: "Full power", text: "A round surface cleaner keeps it even, so there are no stripes." }],
];
const TURN = { Low: "-84", Medium: "0", High: "84" };

export function freshFields(data: Record<string, unknown>): Record<string, unknown> {
  const services = ((data.services as { items?: Service[] } | undefined)?.items ?? []) as Service[];
  const given = data.pressure as { items?: Surface[]; off?: boolean } | undefined;
  const seen = new Set<string>();
  const items: Surface[] = given?.items ?? services.flatMap((s) => {
    const hit = SURFACES.find(([re, x]) => re.test(`${s.title} ${s.value}`) && !seen.has(x.short));
    if (!hit) return [];
    seen.add(hit[1].short);
    return [{ value: s.value, ...hit[1] }];
  });
  const LEVELS = ["Low", "Medium", "High"];
  const list = [...items].sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level)).slice(0, 4).map((x, i) => ({ ...x, turn: TURN[x.level] ?? "0", on: i === 0 ? "true" : "false" }));
  // each step may stand under one of their own photos, never a made one; all three or none
  const steps = data.steps as { items?: { photo?: string }[] } | undefined;
  const three = (steps?.items ?? []).slice(0, 3);
  const shown = three.length > 0 && three.every((s) => s.photo);
  // a business without a colour of its own gets the page's red on deep blue
  const colors = (data.colors ?? {}) as Record<string, string>;
  // licence, insurance, memberships, press; Google's rating joins them by itself. One alone is not a section
  const rating = data.rating as { score?: string; count?: string; top?: boolean } | undefined;
  const own = data.papers as { title?: string; items?: { icon?: string; file?: string; title: string }[] } | undefined;
  const papers = (own?.items ?? []).map((x) => ({ icon: "shield", ...x }));
  const listing = (data.links as { googleReviews?: string } | undefined)?.googleReviews;
  if (rating?.top && listing && !papers.some((x) => x.icon === "google")) papers.push({ icon: "google", solid: true, title: `${rating.score} on Google`, text: `From ${rating.count} customers.`, href: listing, link: "Read them" } as never);
  // on laptops a wide photo of theirs lies behind the words, one that is not stands beside them
  const wide = (data.images as { hero?: { width?: string; height?: string } } | undefined)?.hero;
  return {
    heroHalf: !!wide && Number(wide.width) / Number(wide.height) < 1.5,
    strip: { a: "If it is dirty,", b: "we wash it.", ...(data.strip as object | undefined) },
    papers: papers.length > 1 ? { title: "Good to know.", ...own, items: papers } : undefined,
    colors: { blue: "#0b4fa6", blueD: "#083c82", ...colors, ...(colors.cta && colors.ctaD ? {} : { cta: "#d3161d", ctaD: "#a90f15", on: "#fff", tx: "#d3161d" }) },
    ...(steps?.items ? { steps: { ...steps, plain: !shown, items: three.map((s, i) => ({ ...s, photo: shown ? s.photo : undefined, last: i === 2 })) } } : {}),
    // a last card, "Something else?", where the rows of three would end one short
    tiles: { more: services.length % 3 === 2 },
    pressure: list.length < 3 || given?.off ? undefined : { title: "The right pressure.", intro: "Too much of it breaks things. Tap what you have.", ...given, items: list, first: list[0] },
  };
}
