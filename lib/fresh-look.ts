/**
 * What the fresh pressure washing page (demo-templates/fresh-wash/README.md) adds to the photo page's
 * fields: the service photos and their jobs as grids that come out even, and the pressure gauge: which pressure
 * each surface they wash gets. The gauge reads from the services unless the data has its own
 * (`pressure.items`), and stays away when fewer than three of their services are on it, or when the
 * washing film shows how they do it (two or more of its eight parts fit their services).
 */
type Service = { value: string; title: string; short?: string; points?: string[] };
type Surface = { value: string; short: string; level: "Low" | "Medium" | "High"; title: string; text: string };

const SURFACES: [RegExp, Omit<Surface, "value">][] = [
  [/roof/i, { short: "Roof", level: "Low", title: "Soft wash only", text: "Soap does the work. High pressure would tear up the shingles." }],
  [/house|siding|soft ?wash|exterior wash/i, { short: "House", level: "Low", title: "Low and soapy", text: "The green comes off and the siding stays on." }],
  [/gutter|soffit|fascia/i, { short: "Gutters", level: "Low", title: "Low and close", text: "Cleaned out by hand, then the outside washed down." }],
  [/window|glass|solar/i, { short: "Windows", level: "Low", title: "Barely any", text: "A gentle rinse, so nothing gets past the seals." }],
  [/deck|wood|fence|stain/i, { short: "Wood", level: "Medium", title: "Enough for the grey", text: "It lifts the old grey layer and does not chew up the boards." }],
  [/concrete|driveway|patio|paver|sidewalk|walkway|flatwork/i, { short: "Concrete", level: "High", title: "Full power", text: "A round surface cleaner keeps it even, so there are no stripes." }],
];
/** the parts of the washing film (`public/cleaning-film`) and the services they show */
const FILM: [string, RegExp][] = [
  ["roof", /roof/i],
  ["walls", /house|siding|exterior wash|soft ?wash/i],
  ["glass", /window|glass/i],
  ["path", /patio|paver|walkway|sidewalk|path/i],
  ["drive", /concrete|driveway|parking|flatwork/i],
  ["oil", /\boil\b|degreas/i],
  ["rust", /rust/i],
  ["fence", /fence|deck|wood/i],
];
const TURN = { Low: "-84", Medium: "0", High: "84" };

export function freshFields(data: Record<string, unknown>): Record<string, unknown> {
  const services = ((data.services as { items?: Service[] } | undefined)?.items ?? []) as Service[];
  const jobs = ((data.jobs as { items?: unknown[] } | undefined)?.items ?? []).length;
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
  // the film plays only the parts they really do; a tap on "Get a price" there picks the service it shows
  const own = data.film as { off?: boolean; services?: string[]; title?: string; intro?: string } | undefined;
  const parts = FILM.flatMap(([id, re]) => {
    const s = services.find((x) => re.test(`${x.title} ${x.value}`)) ?? (id === "roof" || id === "walls" ? undefined : services.find((x) => (x.points ?? []).some((q) => re.test(q))));
    return own?.services ? (own.services.includes(id) ? [[id, s?.value ?? "unsure"]] : []) : s ? [[id, s.value]] : [];
  });
  const film = own?.off || parts.length < 2 ? undefined : { title: "See how we wash it.", intro: "Tap a label on the film to see how it is done.", ...own, list: parts.map(([id]) => id).join(","), mapText: parts.map((x) => x.join(":")).join(",") };
  return {
    film,
    ...(steps?.items ? { steps: { ...steps, plain: !shown, items: three.map((s, i) => ({ ...s, photo: shown ? s.photo : undefined, last: i === 2 })) } } : {}),
    // with "Something else?" after them; an odd count gives the first photo the whole row
    tiles: { wide: services.length % 2 === 0, cols: String(jobs <= 5 ? Math.max(jobs, 3) : jobs % 4 === 0 ? 4 : 3) },
    pressure: film || list.length < 3 || given?.off ? undefined : { title: "The right pressure.", intro: "Too much of it breaks things. Tap what you have.", ...given, items: list, first: list[0] },
  };
}
