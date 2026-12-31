/**
 * The page for fences, decks and concrete (demo-templates/outdoor/README.md): the picker. One drawn house front, and
 * the thing they build drawn in front of it in every style they really do. Plain SVG, made here once per render.
 */
import { remodelFields } from "@/lib/remodel-look";

type Item = { key: string; title: string; label?: string; text: string; service: string; photo?: string; alt?: string; position?: string };
type Kind = "fence" | "concrete" | "deck";
const n = (v: number) => Number(v.toFixed(1));
/** the same "random" numbers every time, so a page does not change between two visits */
const rnd = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const run = (from: number, to: number, step: number, f: (x: number, i: number) => string) => {
  let s = "";
  for (let x = from, i = 0; x < to - 1e-9; x += step, i++) s += f(Number(x.toFixed(step < 1 ? 4 : 1)), i);
  return s;
};

// ---- fences: 13 units to a foot, drawn 6 ft high from the ground up (y 0 = ground); the page scales the height
const H = 78;
const WOOD = ["#c9955c", "#c18b52", "#cf9d66", "#bd864c"];
const FENCES: Record<string, () => string> = {
  privacy: () => run(-4, 366, 11.4, (x, i) => `<rect x="${x}" y="${-H}" width="10.9" height="${H}" fill="${WOOD[(i * 7) % 4]}"/>`) + `<rect x="-4" y="${-H - 3}" width="370" height="5" fill="#b17b43"/><path d="M-4 ${-H + 14}H366M-4 -16H366" stroke="#000" stroke-opacity=".12" stroke-width="1.4"/>`,
  vinyl: () => `<rect x="-4" y="${-H + 5}" width="370" height="${H - 5}" fill="#f6f7f7"/>` + run(6, 366, 9, (x) => `<path d="M${x} ${-H + 11}V-7" stroke="#d3d8d9"/>`) + `<path d="M-4 ${-H + 8}H366M-4 -4H366" stroke="#fff" stroke-width="7"/><path d="M-4 ${-H + 12}H366M-4 -8H366" stroke="#cfd5d6"/>` + run(16, 366, 82, (x) => `<rect x="${x}" y="${-H - 3}" width="10" height="${H + 3}" fill="#fff" stroke="#cdd3d4" stroke-width=".8"/><path d="M${x - 2} ${-H - 3}h14l-7-6z" fill="#fff" stroke="#cdd3d4" stroke-width=".8"/>`),
  picket: () => `<path d="M-4 ${-H + 18}H366M-4 -16H366" stroke="#e4e6e4" stroke-width="6"/>` + run(-2, 366, 13.5, (x) => `<path d="M${x} 0V${-H + 6}l4.2-6 4.2 6V0z" fill="#fff" stroke="#c9cfcc" stroke-width=".8"/>`),
  ranch: () => [0.2, 0.44, 0.68, 0.92].map((f) => `<path d="M-4 ${n(-H * f)}H366" stroke="#c9955c" stroke-width="7.5"/><path d="M-4 ${n(-H * f + 3.4)}H366" stroke="#8d6233" stroke-width="1" stroke-opacity=".6"/>`).join("") + run(14, 366, 80, (x) => `<rect x="${x}" y="${-H - 4}" width="9" height="${H + 4}" fill="#b17b43"/>`),
  crossbuck: () => run(16, 366, 80, (x) => `<path d="M${x + 4} ${-H * 0.84}l80 ${H * 0.7}M${x + 4} ${-H * 0.14}l80 ${-H * 0.7}" stroke="#c18b52" stroke-width="6"/>`) + `<path d="M-64 ${-H * 0.84}l80 ${H * 0.7}M-64 ${-H * 0.14}l80 ${-H * 0.7}" stroke="#c18b52" stroke-width="6"/><path d="M-4 ${-H * 0.9}H366M-4 ${-H * 0.1}H366" stroke="#cf9d66" stroke-width="7"/>` + run(15, 366, 80, (x) => `<rect x="${x}" y="${-H - 4}" width="10" height="${H + 4}" fill="#b17b43"/>`),
  aluminum: () => run(-2, 366, 8.6, (x) => `<path d="M${x} 0V${-H}" stroke="#1b1e20" stroke-width="1.7"/>`) + `<path d="M-4 ${-H + 5}H366M-4 ${-H + 17}H366M-4 -8H366" stroke="#1b1e20" stroke-width="3"/>` + run(16, 366, 82, (x) => `<rect x="${x}" y="${-H - 5}" width="6" height="${H + 5}" fill="#1b1e20"/>`),
  chainlink: () => `<path d="${run(-90, 366, 8, (x) => `M${x} 0l${H} ${-H}M${n(x + H)} 0l${-H} ${-H}`)}" stroke="#8d979b" stroke-width=".9" fill="none"/><path d="M-4 ${-H}H366" stroke="#a7b0b3" stroke-width="3.6"/>` + run(16, 366, 88, (x) => `<rect x="${x}" y="${-H - 4}" width="5" height="${H + 4}" rx="2" fill="#a7b0b3"/>`),
};

// ---- concrete: a driveway running from the garage to the street; (u, v) on the slab to a point in the picture
type P = (u: number, v: number) => string;
const slab = (top: [number, number, number], bottom: [number, number, number], bend = 1.55): P => (u, v) => {
  const t = Math.pow(v, bend);
  const l = top[0] + (bottom[0] - top[0]) * t;
  const r = top[1] + (bottom[1] - top[1]) * t;
  return `${n(l + (r - l) * u)} ${n(top[2] + (bottom[2] - top[2]) * t)}`;
};
const quad = (p: P, a: number, b: number, c: number, d: number, at: string) => `<path d="M${p(a, b)}L${p(c, b)}L${p(c, d)}L${p(a, d)}z" ${at}/>`;
const drive = slab([168, 268, 168], [28, 338, 252]);
const joints = (p: P, o = 0.28) => `<path d="M${p(0.5, 0)}L${p(0.5, 1)}${[0.3, 0.58, 0.8].map((v) => `M${p(0, v)}L${p(1, v)}`).join("")}" stroke="#40484b" stroke-opacity="${o}" stroke-width="1.6" fill="none"/>`;
const brick = (p: P, rows: number, cols: number, colors: string[], gap: number, jitter = 0) => {
  const r = rnd(7 + rows);
  let s = "";
  for (let i = 0; i < rows; i++) {
    const off = i % 2 ? 0.5 : 0;
    for (let k = -off; k < cols; k++) {
      const a = Math.max(0, (k + gap + jitter * r()) / cols), b = Math.min(1, (k + 1 - gap - jitter * r()) / cols);
      if (b > a) s += quad(p, a, (i + gap) / rows, b, (i + 1 - gap) / rows, `fill="${colors[Math.floor(r() * colors.length)]}"`);
    }
  }
  return s;
};
const dots = (p: P, count: number, colors: string[]) => {
  const r = rnd(41);
  let s = "";
  for (let i = 0; i < count; i++) {
    const v = r();
    const [x, y] = p(r(), v).split(" ");
    s += `<ellipse cx="${x}" cy="${y}" rx="${n(0.7 + 1.9 * v)}" ry="${n(0.5 + 1.1 * v)}" fill="${colors[i % colors.length]}"/>`;
  }
  return s;
};
const CONCRETE: Record<string, () => string> = {
  broom: () => quad(drive, 0, 0, 1, 1, 'fill="#c9cdcc"') + `<path d="${run(0.02, 1, 0.022, (v) => `M${drive(0, v)}L${drive(1, v)}`)}" stroke="#8f9796" stroke-opacity=".34" stroke-width=".7"/>` + joints(drive),
  smooth: () => quad(drive, 0, 0, 1, 1, 'fill="#d3d7d6"') + quad(drive, 0.1, 0.05, 0.42, 1, 'fill="#fff" opacity=".22"') + joints(drive, 0.2),
  aggregate: () => quad(drive, 0, 0, 1, 1, 'fill="#b3aa9b"') + dots(drive, 620, ["#7d7466", "#d8cfbf", "#94897a", "#5f584e", "#c4b49a"]) + joints(drive, 0.35),
  stamped: () => quad(drive, 0, 0, 1, 1, 'fill="#5f564c"') + brick(drive, 9, 4, ["#a4937f", "#978672", "#b09f8a", "#8d7d6b"], 0.035, 0.12),
  pavers: () => quad(drive, 0, 0, 1, 1, 'fill="#6e625a"') + brick(drive, 16, 9, ["#a8705a", "#b57f67", "#9b6552", "#b98a72", "#8f6a5c"], 0.05),
  stained: () => quad(drive, 0, 0, 1, 1, 'fill="#8b6249"') + quad(drive, 0.05, 0.1, 0.6, 0.7, 'fill="#a67a5b" opacity=".5"') + quad(drive, 0.5, 0.5, 0.95, 1, 'fill="#6f4c37" opacity=".35"') + joints(drive, 0.45),
};

// ---- decks: a platform behind the house, in the boards they use
const top = slab([86, 330, 172], [30, 350, 226], 1.2);
const deck = (boards: string[], rail: string, roof = "") =>
  `<path d="M30 226H350V244H30z" fill="${boards[1]}"/><path d="M30 226H350" stroke="#000" stroke-opacity=".25"/>` +
  run(0, 1, 1 / 22, (u, i) => quad(top, u, 0, Math.min(1, u + 1 / 22 - 0.004), 1, `fill="${boards[i % boards.length]}"`)) +
  `<path d="M118 226h64l6 8h-76zM112 234h76l6 10h-88z" fill="${boards[0]}" stroke="#000" stroke-opacity=".28"/>` +
  roof +
  `<g stroke="${rail}" fill="none"><path d="M30 190H112M188 190H350M30 220H112M188 220H350" stroke-width="4"/><path d="${run(37, 112, 7, (x) => `M${x} 190V220`)}${run(194, 350, 7, (x) => `M${x} 190V220`)}" stroke-width="1.6"/><path d="M31 186V228M111 186V228M189 186V228M269 186V228M349 186V228" stroke-width="6"/></g>`;
const DECKS: Record<string, () => string> = {
  wood: () => deck(["#d3a56d", "#c9985e", "#dab07b"], "#c08b50"),
  stained: () => deck(["#9a5a33", "#8e5029", "#a5653c"], "#7d4524"),
  composite: () => deck(["#9b9a96", "#8e8d8a", "#a7a6a2"], "#f4f5f5"),
  covered: () => deck(["#d3a56d", "#c9985e", "#dab07b"], "#c08b50", '<path d="M46 96L350 96 332 74H92z" fill="#5a4a3c"/><path d="M46 96H350V104H46z" fill="#7a624b"/><path d="M52 104V226M343 104V226M200 104V172" stroke="#a87a48" stroke-width="7"/>'),
  screened: () => deck(["#d3a56d", "#c9985e", "#dab07b"], "#c08b50", '<path d="M46 96L350 96 332 74H92z" fill="#5a4a3c"/><path d="M50 100H345V226H50z" fill="#24312f" opacity=".32"/><path d="M50 100H345M50 100V226M124 100V226M197 100V226M271 100V226M345 100V226" stroke="#e9ebe8" stroke-width="5" fill="none"/>'),
};
const KINDS: Record<Kind, Record<string, () => string>> = { fence: FENCES, concrete: CONCRETE, deck: DECKS };

const SKY = '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9d3ec"/><stop offset="1" stop-color="#e4f2f8"/></linearGradient></defs><rect width="360" height="252" fill="url(#sky)"/><g fill="#fff" opacity=".8"><ellipse cx="66" cy="38" rx="34" ry="9"/><ellipse cx="88" cy="31" rx="20" ry="9"/><ellipse cx="300" cy="24" rx="30" ry="7"/></g><path d="M0 142q24-22 52-14 22-28 54-12 30-20 62 0h26q40-26 74-4 36-20 92 4v90H0z" fill="#7fa06c"/>';
const HOUSE = '<path d="M66 116h232v72H66z" fill="#eef0ee"/><path d="M66 126h232M66 136h232M66 146h232M66 156h232M66 166h232M66 176h232" stroke="#d6dad7" stroke-width="1"/><path d="M52 118 96 66H268l44 52z" fill="#566069"/><path d="M52 118h260" stroke="#434c54" stroke-width="3"/>';
const FRONT = HOUSE + '<g fill="#8fb4c6" stroke="#fff" stroke-width="3"><path d="M84 132h26v28H84zM120 132h18v28h-18z"/></g><path d="M146 134h18v54h-18z" fill="#3c4a45"/><path d="M174 128h92v60h-92z" fill="#fafbfb" stroke="#cfd5d2" stroke-width="2"/><path d="M174 143h92M174 158h92M174 173h92" stroke="#d5dad8" stroke-width="1.6"/>';
const BACK = HOUSE + '<g fill="#8fb4c6" stroke="#fff" stroke-width="3"><path d="M84 132h40v26H84zM250 132h30v26h-30z"/><path d="M152 128h72v60h-72zM188 128v60"/></g>';
const LAWN = '<path d="M0 186H360V252H0z" fill="#86ad62"/><path d="M0 186H360V192H0z" fill="#75994f" opacity=".6"/>';
// a person of 5 ft 9 and a dog, so a height means something
const PERSON = '<g fill="#2b3338" transform="translate(300 0)"><circle cx="0" cy="-68.5" r="6.2"/><path d="M-8.5-59q8.5-4.5 17 0l2 27q-1.6 2.4-3.8 0L5.4-48 6 0H1L0-29-1 0h-5l.6-48-1.3 16q-2.2 2.4-3.8 0z"/></g><path fill="#8a5a33" d="M262-22l5-3 3-6 3 5 4 2v4h-7l-1 5h-22l-1 15h-4l1-14-3 2v12h-4l0-17q-5-4-6-12 2-1 3 1 2 6 8 6h20z" transform="translate(14 0)"/>';

export function outdoorFields(data: Record<string, unknown>): Record<string, unknown> {
  const out = remodelFields(data);
  const pick = data.picker as { kind?: Kind; items?: Item[]; heights?: number[]; button?: string } | undefined;
  const kind: Kind = pick?.kind && KINDS[pick.kind] ? pick.kind : "fence";
  const items = (pick?.items ?? []).filter((i) => KINDS[kind][i.key]);
  // two styles are not much of a choice
  if (items.length < 3) return { ...out, picker: undefined };
  const drawn = items.map((i, k) => `<g class="v${k ? "" : " on"}" data-v="${i.key}">${KINDS[kind][i.key]()}</g>`).join("");
  const heights = kind === "fence" ? (pick?.heights ?? [4, 5, 6]) : [];
  const h0 = heights.at(-1) ?? 6;
  const scene =
    kind === "fence"
      ? `${SKY}${FRONT}${LAWN}<g transform="translate(0 226)"><g class="grow" style="--s:${n(h0 / 6)}">${drawn}</g>${PERSON}</g>`
      : kind === "concrete"
        ? `${SKY}${FRONT}${LAWN}${drawn}`
        : `${SKY}${BACK}${LAWN}${drawn}`;
  return {
    ...out,
    picker: {
      ...pick,
      svg: `<svg class="scn" viewBox="0 0 360 252" role="img" aria-label="A house with the style you picked">${scene}</svg>`,
      items: items.map((i, k) => ({ ...i, label: i.label ?? i.title, on: String(k === 0), shown: k === 0 })),
      heights: heights.length > 1 ? heights.map((h) => ({ h: String(h), s: String(n(h / 6)), on: String(h === h0) })) : undefined,
    },
  };
}
