/**
 * The chat button of every site (31 December 2026, the owner: bigger, and "a color and a form ... something very
 * normal"; a version cut from real materials was "horrible"). One place for all templates: a plain button in the colour
 * of the page's own main button, with the page's own corners, and a solid chat icon. It dresses the button the templates
 * already have (`#cwb`), so the chat itself does not change.
 */
type Look = { bg?: string; ink?: string; radius: string; icon: "round" | "soft" | "square" };

const HI = { bg: "var(--hi)", ink: "var(--dk)" }, RED = { bg: "var(--red)", ink: "var(--on,#fff)" }, SOFT = "max(10px,calc(var(--r,8px)*2))";
const LOOKS: Record<string, Look> = {
  works: { ...HI, radius: SOFT, icon: "soft" },
  garden: { ...HI, radius: SOFT, icon: "soft" },
  trees: { ...HI, radius: SOFT, icon: "soft" },
  lawn: { ...HI, radius: SOFT, icon: "soft" },
  roofing: { ...HI, radius: SOFT, icon: "square" },
  contractor: { ...HI, radius: SOFT, icon: "soft" },
  painting: { ...RED, radius: "50%", icon: "round" },
  "pressure-washing": { ...RED, radius: "14px", icon: "soft" },
  "window-cleaning": { ...RED, radius: "50%", icon: "round" },
  "fresh-wash": { ...RED, radius: SOFT, icon: "soft" },
  handyman: { ...RED, radius: SOFT, icon: "soft" },
  "handyman-photos": { ...RED, radius: SOFT, icon: "soft" },
  remodel: { ...RED, radius: SOFT, icon: "soft" },
  yards: { ...RED, radius: SOFT, icon: "square" },
  landscaping: { bg: "var(--acc)", ink: "#fff", radius: "50%", icon: "round" },
  // these two already colour the button themselves
  cleaning: { radius: "50%", icon: "round" },
  detailing: { radius: "50%", icon: "round" },
};
const lines = (y: number, w: number) => `<path d="M6.500 ${y}h${w}" stroke="var(--cwbg)" stroke-width="1.900" stroke-linecap="round"/>`;
const ICONS: Record<Look["icon"], string> = {
  round: '<path d="M12 2.500C6.300 2.500 1.800 6.500 1.800 11.500c0 2.700 1.300 5.100 3.400 6.700L4.300 22.300l4.700-2.200c1 .2 2 .3 3 .3 5.700 0 10.200-4 10.200-8.900S17.700 2.500 12 2.500z"/><g fill="var(--cwbg)"><circle cx="7.500" cy="11.500" r="1.400"/><circle cx="12" cy="11.500" r="1.400"/><circle cx="16.500" cy="11.500" r="1.400"/></g>',
  soft: `<path d="M5 2.500h14a3 3 0 0 1 3 3v9.500a3 3 0 0 1-3 3h-6.500L7 22.500V18H5a3 3 0 0 1-3-3V5.500a3 3 0 0 1 3-3z"/>${lines(8.2, 11)}${lines(12.4, 7)}`,
  square: `<path d="M2 2.500h20V18h-9.500L7 22.500V18H2z"/>${lines(8.2, 11)}${lines(12.4, 7)}`,
};

export function chatButton(html: string, name: string, data: Record<string, unknown>): string {
  if (!html.includes('id="cwb"') || !html.includes("</head>")) return html;
  const base = LOOKS[name] ?? { bg: "var(--acc,#1f2937)", ink: "#fff", radius: "50%", icon: "round" as const };
  const kit = (data.kit as { key?: string } | undefined)?.key;
  const look: Look = kit === "remodel" || kit === "concrete" ? { ...base, icon: "square" } : base;
  const css = `<style>
body #cwb.cw-b{${look.bg ? `--cwbg:${look.bg};background:var(--cwbg);color:${look.ink};` : "--cwbg:rgba(0,0,0,.62);"}width:72px;height:72px;padding:0;border:0;border-radius:${look.radius};box-shadow:0 0 0 2.500px #fff,0 10px 24px -6px rgba(0,0,0,.45)}
body #cwb.cw-b .ic{width:36px;height:36px;stroke:none;fill:currentColor}body #cwb.cw-b .ic.x{width:32px;height:32px;fill:none;stroke:currentColor;stroke-width:2.600}
body #cwb.cw-b:focus-visible{outline:3px solid var(--dk,#111);outline-offset:4px}
@media(max-width:600px){body #cwb.cw-b{right:12px;bottom:12px;width:62px;height:62px}body #cwb.cw-b .ic{width:32px;height:32px}body #cwb.cw-b .ic.x{width:28px;height:28px}body .cw{bottom:84px}}
@media(min-width:601px){body .cw{bottom:102px}}
</style>`;
  const at = html.indexOf('id="cwb"'), from = html.indexOf("<svg", at), to = html.indexOf("</svg>", from) + 6;
  if (from < 0 || to < 6) return html;
  html = html.slice(0, from) + `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[look.icon]}</svg>` + html.slice(to);
  return html.replace("</head>", () => css + "</head>");
}
