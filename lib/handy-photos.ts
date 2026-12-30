/**
 * What the photo-first handyman page (demo-templates/handyman-photos/README.md) adds: the jobs on
 * its wall, numbered and labelled by the service they belong to, the filters above it, the same
 * jobs for the page's script (a tapped photo goes into the form), and text colours that stay
 * readable on whatever colour the business has.
 */
type Job = { id?: string; title: string; text?: string; service: string; photo: string; alt: string; width: string; height: string; tag?: string; ratio?: string; hidden?: boolean };
type Service = { value: string; title: string; short?: string };

/** how light a colour is, 0 to 1 (WCAG relative luminance); an unreadable value counts as dark */
function light(hex: unknown): number {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex ?? ""));
  if (!m) return 0;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const plain = (s: string) => s.replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"');

export function photoFields(data: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  const score = Number((data.rating as { score?: string } | undefined)?.score);
  if (score > 0) out.rating = { ...(data.rating as object), pct: `${Math.round(score * 20)}%`, top: score >= 4.7 };
  const colors = (data.colors ?? {}) as Record<string, string>;
  const l = light(colors.cta);
  // black or white on their colour, whichever reads better; their colour as text on white only when it reads
  out.colors = { ...colors, on: (l + 0.05) / 0.05 > 1.05 / (l + 0.05) * 1.6 ? "#111416" : "#fff", tx: 1.05 / (l + 0.05) >= 4 ? colors.cta : colors.navy || "#14171a" };
  const services = ((data.services as { items?: Service[] } | undefined)?.items ?? []) as Service[];
  const given = data.jobs as { items?: Job[]; first?: number } | undefined;
  let shown = 0;
  const items = (given?.items ?? []).map((j, i) => ({
    ...j,
    n: i + 1,
    tag: j.tag ?? "",
    late: !j.hidden && ++shown > (given?.first ?? 8),
    // the wall keeps each photo's own shape, but nothing taller than 3:4 or wider than 4:3
    ratio: j.ratio ?? String(Math.min(1.34, Math.max(0.75, Number(j.width) / Number(j.height) || 1)).toFixed(3)),
  }));
  const tags = [...new Set(items.filter((j) => !j.hidden).map((j) => j.tag).filter(Boolean))];
  out.jobs = {
    ...given,
    items: items.filter((j) => !j.hidden),
    count: items.filter((j) => !j.hidden).length,
    more: items.some((j) => j.late && !j.hidden),
    tags: tags.length > 1 ? [{ key: "", label: "All", on: "true" }, ...tags.map((t) => ({ key: t, label: t, on: "false" }))] : undefined,
    data: items.map((j) => ({ id: j.id ?? "", title: plain(j.title), text: plain(j.text ?? ""), alt: plain(j.alt), photo: j.photo, service: j.service, label: plain(services.find((s) => s.value === j.service)?.title ?? "") })),
  };
  out.quote = {
    ...(data.quote as object),
    services: services.map((s) => ({ value: s.value, label: s.short ?? s.title, service: s.value })),
    serviceNames: { ...Object.fromEntries(services.map((s) => [s.value, s.title])), unsure: "Something else" },
  };
  const steps = data.steps as { items?: object[] } | undefined;
  if (steps?.items) out.steps = { ...steps, items: steps.items.slice(0, 3).map((s, i) => ({ ...s, n: i + 1 })) };
  return out;
}
