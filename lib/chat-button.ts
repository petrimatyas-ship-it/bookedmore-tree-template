/**
 * The chat button of every site (31 December 2026, the owner: "the chat icons look the same for all, and very small; a
 * little bit bigger, and match the style"). One place for all templates: a speech bubble cut from the material the page
 * is about (public/chat-kit/), with corners like the page's own and three dots that type now and then. It dresses the
 * button the templates already have (`#cwb`), so the chat itself does not change.
 */
type Look = { mat?: string; shape: "round" | "soft" | "square" | "torn"; ink: "dark" | "light"; tint?: string };

const LOOKS: Record<string, Look> = {
  remodel: { mat: "marble", shape: "square", ink: "dark" },
  fence: { mat: "cedar", shape: "soft", ink: "dark" },
  concrete: { mat: "concrete", shape: "square", ink: "dark" },
  junk: { mat: "cardboard", shape: "torn", ink: "dark" },
  steel: { mat: "steel", shape: "soft", ink: "dark" },
  stone: { mat: "stone", shape: "soft", ink: "dark" },
  oak: { mat: "oak", shape: "soft", ink: "dark" },
  pine: { mat: "pine", shape: "soft", ink: "dark" },
  grass: { mat: "grass", shape: "soft", ink: "light" },
  shingle: { mat: "shingle", shape: "soft", ink: "light" },
  glass: { mat: "glass", shape: "round", ink: "dark" },
  car: { mat: "carpaint", shape: "round", ink: "light" },
  // brush paint in the page's own colour
  paint: { mat: "paint", shape: "round", ink: "light", tint: "var(--red)" },
  // a trade with no material of its own on the general page: the page's colour
  plain: { shape: "soft", ink: "light", tint: "var(--red)" },
};
const BY_TEMPLATE: Record<string, string> = {
  remodel: "remodel", garden: "stone", yards: "stone", landscaping: "stone", trees: "oak", lawn: "grass", roofing: "shingle",
  painting: "paint", handyman: "pine", "handyman-photos": "pine", contractor: "pine", "window-cleaning": "glass",
  "fresh-wash": "glass", cleaning: "glass", detailing: "car",
};
const BY_KIT: Record<string, string> = { remodel: "remodel", fence: "fence", concrete: "concrete", junk: "junk", plumb: "steel", electric: "steel" };

export function chatLook(name: string, data: Record<string, unknown>): string {
  if (name === "works") return BY_KIT[String((data.kit as { key?: string } | undefined)?.key ?? "")] ?? "concrete";
  // the older pages serve many trades: the trade decides
  if (name === "pressure-washing" || name === "landscaping" || name === "contractor" || name === "cleaning") {
    const trade = String((data.assistant as { trade?: unknown } | undefined)?.trade ?? "").toLowerCase();
    const by: [RegExp, string][] = [[/roof|gutter/, "shingle"], [/tree|stump/, "oak"], [/paint/, "paint"], [/fenc|deck/, "fence"], [/concrete|mason|paver/, "concrete"], [/junk|haul/, "junk"], [/plumb|septic|electric|hvac|heating|cooling/, "steel"], [/landscap|garden/, "stone"], [/lawn|mow/, "grass"], [/remodel|contractor|handyman|construction/, "pine"], [/detail|auto|car /, "car"], [/wash|window|clean|tint/, "glass"]];
    const hit = by.find(([re]) => re.test(trade));
    if (hit) return hit[1];
    if (name === "pressure-washing") return "plain";
  }
  return BY_TEMPLATE[name] ?? "plain";
}

const SHAPES: Record<Look["shape"], string> = {
  round: "M36 3C17.5 3 3 14.800 3 30.500S17.500 58 36 58c3.200 0 6.300-.4 9.200-1L61 65l-3.300-13.200C64.800 46.700 69 39.200 69 30.500 69 14.800 54.500 3 36 3z",
  soft: "M16 3h40a13 13 0 0 1 13 13v25a13 13 0 0 1-9 12.400V66L45 54H16A13 13 0 0 1 3 41V16A13 13 0 0 1 16 3z",
  square: "M3 3h66v50h-9v13L45 53H3z",
  torn: "M4 6l7-2 6 1.500 8-2.500 7 2 9-1.500 7 1.500 8-2 7 2.500 5-.5-1 8 2 7-1.500 8 1.500 8-1 9 .5 7-7 1.500L62 66l-9-6-7-6.500-8 1.500-8-1.500-9 2-7-1.500-10 1 1-9-2-7 1.500-8L3 23l1.500-8z",
};

export function chatButton(html: string, name: string, data: Record<string, unknown>): string {
  if (!html.includes('id="cwb"') || !html.includes("</head>")) return html;
  const look = LOOKS[chatLook(name, data)];
  const mask = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 72 68'><path d='${SHAPES[look.shape]}'/></svg>`)}")`;
  const light = look.mat === "carpaint" || look.mat === "shingle" || look.mat === "grass" ? "rgba(255,255,255,.28)" : "rgba(255,255,255,.34)";
  const face = [`linear-gradient(158deg,${light},rgba(255,255,255,0) 42%,rgba(0,0,0,.2))`, ...(look.mat ? [`url(/chat-kit/${look.mat}.webp) 50%/cover`] : [])].join(",");
  // a dark or busy material gets a thin white edge, so it shows on a photo of the same thing
  const rim = look.ink === "light" && look.mat && !look.tint ? "drop-shadow(1.5px 0 0 #fff) drop-shadow(-1.5px 0 0 #fff) drop-shadow(0 1.5px 0 #fff) drop-shadow(0 -1.5px 0 #fff) " : "";
  const css = `<style>
body #cwb.cw-b{width:72px;height:68px;padding:0;border:0;border-radius:0;background:none;box-shadow:none;color:${look.ink === "dark" ? "#1b1916" : "#fff"};display:grid;place-items:center;filter:${rim}drop-shadow(0 0 1px rgba(0,0,0,.75)) drop-shadow(0 7px 10px rgba(0,0,0,.34))}body #cwb.cw-b::after{display:none}body #cwb.cw-b>*{grid-area:1/1}
body #cwb.cw-b::before{content:"";position:absolute;inset:0;background:${face}${look.tint ? `,${look.tint}` : ""};background-blend-mode:normal${look.mat ? `,${look.tint ? "multiply" : "normal"}` : ""};-webkit-mask:${mask} 50%/100% 100% no-repeat;mask:${mask} 50%/100% 100% no-repeat;transition:transform .2s}
body #cwb.cw-b .cwd{position:relative;display:flex;gap:6px;margin-top:-10px}body #cwb.cw-b.open .cwd{display:none}body #cwb.cw-b .ic.x{position:relative;width:28px;height:28px;margin-top:-10px;stroke-width:2.8}
body #cwb.cw-b .cwd i{width:9px;height:9px;border-radius:50%;background:currentColor;${look.ink === "light" ? "box-shadow:0 1px 3px rgba(0,0,0,.6);" : ""}animation:cwd 6s ease-in-out infinite}body #cwb.cw-b .cwd i:nth-child(2){animation-delay:.16s}body #cwb.cw-b .cwd i:nth-child(3){animation-delay:.32s}@keyframes cwd{0%,14%,100%{transform:none}4%{transform:translateY(-6px)}9%{transform:none}}
body #cwb.cw-b:hover::before{transform:scale(1.05)}body #cwb.cw-b:focus-visible{outline:3px solid currentColor;outline-offset:2px}
@media(max-width:600px){body #cwb.cw-b{right:9px;bottom:10px;width:68px;height:64px}body .cw{bottom:84px}}
@media(min-width:900px){body #cwb.cw-b{width:84px;height:79px}body #cwb.cw-b .cwd{gap:7px;margin-top:-12px}body #cwb.cw-b .cwd i{width:11px;height:11px}body .cw{bottom:106px}}
@media(prefers-reduced-motion:reduce){body #cwb.cw-b .cwd i{animation:none}}
</style>`;
  const at = html.indexOf('id="cwb"'), from = html.indexOf("<svg", at), to = html.indexOf("</svg>", from) + 6;
  if (from < 0 || to < 6) return html;
  html = html.slice(0, from) + '<span class="cwd" aria-hidden="true"><i></i><i></i><i></i></span>' + html.slice(to);
  return html.replace("</head>", () => css + "</head>");
}
