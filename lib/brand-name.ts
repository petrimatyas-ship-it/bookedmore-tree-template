/**
 * The business's name in the header and the footer, set like the lettering of its own logo instead of the
 * template's font (the owner, 31 December 2026: "it has no style, always the same font; it should be like the logo
 * or the business"). Every template writes the name as <span class="wm">name<small>tagline</small></span>, so it is
 * swapped here, once for all of them, when the data has `brand`:
 *
 *   brand: {
 *     font: "Sofia Sans", weight: 900,        a Google font close to the logo's letters
 *     slant: 12,                              degrees the letters lean forward, for a logo in italics
 *     top: "DOMINGO", bottom: "TREE SERVICE", one or two lines; a line may be parts: [{ text, color, metal }]
 *     topSize: 34, bottomSize: 14,            px on a phone (a little larger on a laptop)
 *     topSpace: 0, bottomSpace: .2,           letter spacing in em
 *     bottomWeight: 600, rules: true,         a short line on both sides of the second line
 *     topColor, bottomColor,                  on the header
 *     footTop, footBottom,                    in the footer (white when left out; on a white footer give dark ones)
 *     bar: "#0b0b0d",                         the header in this dark colour, with light links on it
 *     tagline: true                           keep the tagline as a third, small line
 *   }
 *
 * Without `brand`, or with a wide logo that already says the name (`logoWide`), the page stays as it was.
 */
type Part = { text: string; color?: string; metal?: boolean };
type Line = string | Part[];
type Brand = {
  font?: string; weight?: number; slant?: number; top?: Line; bottom?: Line; topSize?: number; bottomSize?: number; topSpace?: number; bottomSpace?: number;
  bottomWeight?: number; rules?: boolean; topColor?: string; bottomColor?: string; footTop?: string; footBottom?: string; bar?: string; tagline?: boolean;
};

const esc = (s: string) => s.replace(/&(?!#?\w+;)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const color = (c: unknown) => (typeof c === "string" && /^#[0-9a-f]{3,8}$/i.test(c) ? c : "");
const num = (n: unknown, or: number, min: number, max: number) => (typeof n === "number" && Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : or);
const line = (l: Line | undefined, foot: boolean, plain = false) =>
  (typeof l === "string" ? [{ text: l } as Part] : (l ?? []))
    .map((p) => {
      const c = foot ? "" : color(p.color);
      const metal = p.metal && !plain;
      return metal || c ? `<i${metal ? ' class="bn-m"' : ""}${c ? ` style="color:${c}"` : ""}>${esc(p.text)}</i>` : esc(p.text);
    })
    .join(" ");

export function brandName(html: string, data: Record<string, unknown>): string {
  const b = data.brand as Brand | undefined;
  if (!b || typeof b !== "object" || !b.top || data.logoWide) return html;
  const font = typeof b.font === "string" && /^[\w ]{2,40}$/.test(b.font) ? b.font : "";
  const w = num(b.weight, 800, 100, 900), bw = num(b.bottomWeight, w, 100, 900);
  const weights = [...new Set([w, bw])].sort((x, y) => x - y).join(";");
  const foot = html.lastIndexOf("<footer");
  let out = html.replace(/<span class="wm">([\s\S]*?)<small>([\s\S]*?)<\/small><\/span>/g, (_m, _name, tag: string, at: number) => {
    const f = foot > 0 && at > foot;
    return `<span class="wm bn${f ? " bn-f" : ""}"><span class="bn-t">${line(b.top, f, f && !!color(b.footTop))}</span>${b.bottom ? `<span class="bn-b">${line(b.bottom, f, f && !!color(b.footBottom))}</span>` : ""}${b.tagline ? `<small>${tag}</small>` : ""}</span>`;
  });
  const ts = num(b.topSize, 26, 12, 60), bs = num(b.bottomSize, 13, 8, 40), bar = color(b.bar);
  const css =
    `.brand .wm.bn{display:grid;gap:3px;justify-items:start;font-family:${font ? `'${font}',` : ""}var(--sf,sans-serif);line-height:.9;letter-spacing:0;white-space:nowrap}` +
    `.bn-t,.bn-b{display:block;text-transform:none;font-style:normal${num(b.slant, 0, 0, 25) ? `;transform:skewX(-${num(b.slant, 0, 0, 25)}deg);transform-origin:0 100%` : ""}}.bn i{font-style:normal}` +
    `.bn-t{font-weight:${w};font-size:${ts}px;letter-spacing:${num(b.topSpace, 0, -0.1, 0.6)}em;color:${color(b.topColor) || "inherit"}}` +
    `.bn-b{font-weight:${bw};font-size:${bs}px;letter-spacing:${num(b.bottomSpace, 0, -0.1, 0.8)}em;color:${color(b.bottomColor) || "inherit"}${b.rules ? ";display:flex;align-items:center;gap:.55em;width:100%" : ""}}` +
    (b.rules ? `.bn-b::before,.bn-b::after{content:"";flex:1;min-width:8px;height:1.5px;background:currentColor;opacity:.8}.bn-b::before{margin-right:-.1em}` : "") +
    `.bn-m{background:linear-gradient(#fff 8%,#c9ccd1 46%,#8f949c 54%,#e6e8eb 92%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;padding-right:.08em}` +
    `.brand .wm.bn small{margin-top:3px}.bn-f .bn-t{color:${color(b.footTop) || "#fff"}}.bn-f .bn-b{color:${color(b.footBottom) || "#fff"}}` +
    `@media(min-width:900px){.bn-t{font-size:${Math.round(ts * 1.12)}px}.bn-b{font-size:${Math.round(bs * 1.12 * 10) / 10}px}}` +
    (bar
      ? `header.top.top{background:${bar};border-bottom-color:transparent}header.top.top nav.main a,header.top.top :is(.call,.top-ph,.hdr-phone),header.top.top :is(.call,.top-ph,.hdr-phone) .ic{color:#fff}header.top.top nav.main a:hover{background:rgba(255,255,255,.12)}header.top.top .burger{background:none;border-color:transparent;color:#fff}header.top.top .burger .ic{width:30px;height:30px}`
      : "");
  const link = font ? `<link href="https://fonts.googleapis.com/css2?family=${font.replace(/ /g, "+")}:wght@${weights}&display=swap" rel="stylesheet">` : "";
  // after the template's own styles
  const head = out.indexOf("</head>");
  out = head < 0 ? out : `${out.slice(0, head)}${link}<style>${css}</style>${out.slice(head)}`;
  return out;
}
