/**
 * The landscapers' page (demo-templates/yards/README.md): their yards as the page, in two looks from the same data,
 * "photos" (dark, photo after photo) and "magazine". Builds on the photo page's fields (`jobs` are the big photos,
 * "I want this too" puts one into the form) and on the fresh page's (`papers`, colours).
 */
import { freshFields } from "@/lib/fresh-look";
import { photoFields } from "@/lib/handy-photos";

export const YARD_LOOKS = ["photos", "magazine"] as const;
type Job = { id?: string; photo: string; title: string; alt: string; service: string; hidden?: boolean; say?: unknown };
type Mulch = { title?: string; intro?: string; service?: string; items?: { key: string; label: string; photo: string; chip: string; alt?: string }[] };

/** where each photo stands on a wide screen, over and over */
const PLACE = {
  photos: ["big", "w7", "w5", "w5", "w7", "big"],
  magazine: ["a1", "a2", "big", "a3", "a4", "big"],
};

export function yardsFields(data: Record<string, unknown>): Record<string, unknown> {
  const look = data.look === "magazine" ? "magazine" : "photos";
  const mulch = data.mulch as Mulch | undefined;
  const colours = (mulch?.items ?? []).map((m, i) => ({ ...m, id: `mulch-${m.key}`, alt: m.alt ?? `A garden bed with ${m.label.toLowerCase()} mulch`, on: String(i === 0) }));
  const jobs = data.jobs as { items?: Job[] } | undefined;
  // the mulch colours are photos for the form as well, not shown among the yards
  const hidden = colours.map((m) => ({ id: m.id, photo: m.photo, title: `${m.label} mulch`, alt: m.alt, service: mulch?.service ?? "mulch", hidden: true }));
  // garden greens for a business without colours of its own
  const own = { blue: "#1f4a22", blueD: "#163719", cta: "#a9d42c", ctaD: "#8db61f", navy: "#1f4a22", navyD: "#163719", ...(data.colors as object | undefined) };
  const base = { ...data, colors: own, jobs: { ...jobs, items: [...(jobs?.items ?? []), ...hidden] } } as Record<string, unknown>;
  const photo = photoFields(base);
  const fresh = freshFields({ ...base, ...photo });
  const items = ((photo.jobs as { items: Job[] }).items ?? []).map((j, i, all) => {
    const place = PLACE[look][i % 6];
    // the last one alone in its row takes the whole of it
    const alone = i === all.length - 1 && ["w7", "a1", "a3"].includes(place) || (i === all.length - 1 && place === "w5" && i % 6 === 3);
    return { ...j, cls: alone ? "big" : place, say: j.say ?? (i === 2 ? data.say : undefined) };
  });
  const colors = { ...(fresh.colors as object), ...(photo.colors as object) } as Record<string, string>;
  return {
    ...photo,
    ...fresh,
    dark: look === "photos",
    colors,
    jobs: { ...(photo.jobs as object), items },
    mulch: colours.length > 1 ? { title: "Pick your mulch.", intro: "Tap a color to see it in one of our beds.", ...mulch, items: colours, first: colours[0].label.toLowerCase() } : undefined,
    pair: data.pair ? { title: "Same yard, before and after.", ...(data.pair as object) } : undefined,
    steps: { ...(fresh.steps as object), items: ((fresh.steps as { items?: object[] } | undefined)?.items ?? []).map((s, i) => ({ ...s, n: i + 1 })) },
  };
}
