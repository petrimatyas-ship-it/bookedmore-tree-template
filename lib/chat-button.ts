/**
 * The chat button of every site (31 December 2026, the owner: bigger than it was but "it doesn't have to be big", "not a
 * square, but like message type", a plain colour; cut from real materials was "horrible", a square button too). One
 * place for all templates: the button is a message bubble in the colour of the page's own main button, round or soft
 * like the page. It dresses the button the templates already have (`#cwb`), so the chat itself does not change.
 */
type Look = { bg: string; ink: string; form: "round" | "soft" };

const HI = { bg: "var(--hi)", ink: "var(--hi-ink,var(--dk))" }, RED = { bg: "var(--red)", ink: "var(--on,#fff)" };
const LOOKS: Record<string, Look> = {
  works: { ...HI, form: "soft" },
  garden: { ...HI, form: "round" },
  trees: { ...HI, form: "soft" },
  lawn: { ...HI, form: "soft" },
  roofing: { ...HI, form: "soft" },
  contractor: { ...HI, form: "soft" },
  painting: { ...RED, form: "round" },
  "pressure-washing": { ...RED, form: "soft" },
  "window-cleaning": { ...RED, form: "round" },
  "fresh-wash": { ...RED, form: "soft" },
  handyman: { ...RED, form: "soft" },
  "handyman-photos": { ...RED, form: "round" },
  remodel: { ...RED, form: "soft" },
  yards: { ...RED, form: "round" },
  landscaping: { bg: "var(--acc)", ink: "#fff", form: "round" },
  cleaning: { bg: "var(--red)", ink: "#fff", form: "round" },
  detailing: { bg: "var(--cw,#1b78d6)", ink: "#fff", form: "round" },
};
const FORMS: Record<Look["form"], { body: string; mark: string }> = {
  round: {
    body: "M30 3C14.500 3 3 13.200 3 26.500S14.500 50 30 50c3.300 0 6.500-.5 9.500-1.300L51 56l-2.600-11.200C53.700 40.300 57 33.800 57 26.500 57 13.200 45.500 3 30 3z",
    mark: '<circle cx="19" cy="26.500" r="3.600"/><circle cx="30" cy="26.500" r="3.600"/><circle cx="41" cy="26.500" r="3.600"/>',
  },
  soft: {
    body: "M15 4h30a12 12 0 0 1 12 12v19a12 12 0 0 1-7 10.900V57L38.500 47H15A12 12 0 0 1 3 35V16A12 12 0 0 1 15 4z",
    mark: '<path d="M17 19.500h26M17 31h16" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>',
  },
};

export function chatButton(html: string, name: string): string {
  if (!html.includes('id="cwb"') || !html.includes("</head>")) return html;
  const look = LOOKS[name] ?? { bg: "var(--acc,#1f2937)", ink: "#fff", form: "round" as const }, form = FORMS[look.form];
  const css = `<style>
body #cwb.cw-b{width:60px;height:60px;padding:0;border:0;border-radius:0;background:none;box-shadow:none;color:${look.ink};filter:drop-shadow(0 5px 9px rgba(0,0,0,.32))}
body #cwb.cw-b>*{grid-area:1/1}body #cwb.cw-b::before,body #cwb.cw-b::after{display:none}
body #cwb.cw-b .cwm{width:100%;height:100%;fill:${look.bg};stroke:#fff;stroke-width:2.400;paint-order:stroke;overflow:visible}body #cwb.cw-b .ic{width:100%;height:100%;stroke:none;fill:currentColor}
body #cwb.cw-b .ic.x{width:42%;height:42%;margin-top:-12%;fill:none;stroke:currentColor;stroke-width:3}
body.th-classic #cwb,.th-classic #cwb{--cw:#86583a}
body #cwb.cw-b:focus-visible{outline:3px solid var(--dk,#111);outline-offset:3px;border-radius:12px}
@media(max-width:600px){body #cwb.cw-b{right:11px;bottom:11px;width:54px;height:54px}body .cw{bottom:76px}}
@media(min-width:601px){body .cw{bottom:90px}}
</style>`;
  const at = html.indexOf('id="cwb"'), from = html.indexOf("<svg", at), to = html.indexOf("</svg>", from) + 6;
  if (from < 0 || to < 6) return html;
  html = html.slice(0, from) + `<svg class="cwm" viewBox="0 0 60 60" aria-hidden="true" focusable="false"><path d="${form.body}"/></svg><svg class="ic" viewBox="0 0 60 60" aria-hidden="true" focusable="false">${form.mark}</svg>` + html.slice(to);
  return html.replace("</head>", () => css + "</head>");
}
