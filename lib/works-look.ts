/**
 * `works` (demo-templates/works/README.md): several trades on one page, each with a kit of its own in public/<kit>-kit/:
 * the material its headline stands on (slab.webp), the edge that grows out of the dark section (border.webp), twelve
 * icons (i-*.webp) and one cut-open scene with everything the trade does (scene.webp). `data.kit` says which.
 *
 * `yard.items[].key` is a place in that scene: only what the business does gets a label. On `junk` a tap makes the thing
 * go away instead (`layers`), and what went is what the estimate is for.
 */
import { tradeAsk, tradeSteps } from "./trades";

type Item = { key: string; title: string; text?: string; service?: string; pic?: string };
type Layer = { key: string; file: string; x: string; y: string; w: string };
type Kit = { box: [number, number, number, number]; fonts: string; colors: { acc: string; accD: string; accL: string; cream: string; hi: string }; alt: string; spots: Record<string, [number, number]>; call?: boolean; layers?: Layer[] };

const KITS: Record<string, Kit> = {
  remodel: {
    box: [0, 176, 1024, 1230],
    fonts: "family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Jost:wght@400;500;600;700",
    colors: { acc: "#7d5f33", accD: "#211f1b", accL: "#efe7d9", cream: "#f8f6f2", hi: "#d9b56f" },
    alt: "A house with its front wall off: bedrooms and a bathroom upstairs, a living room and kitchen on the main floor, a finished basement with a bar",
    spots: { kitchen: [690, 880], island: [665, 905], bath: [820, 612], shower: [925, 520], bedroom: [205, 600], addition: [205, 600], living: [420, 850], fireplace: [418, 846], dining: [872, 905], floors: [235, 968], stairs: [118, 830], trim: [520, 640], vault: [514, 330], roof: [205, 318], windows: [298, 520], basement: [370, 1180], bar: [790, 1165], laundry: [592, 1200], doors: [595, 560], paint: [560, 460], lighting: [514, 425], foundation: [742, 1290], chimney: [895, 300] },
  },
  fence: {
    box: [7, 97, 1009, 1395],
    fonts: "family=Figtree:wght@400;500;600;700&family=Zilla+Slab:wght@600;700",
    colors: { acc: "#7b4f1f", accD: "#1d2a20", accL: "#f3e8d6", cream: "#f8f3e8", hi: "#f0b352" },
    alt: "A back yard with a cedar fence on the left, a white vinyl fence on the right, a rail fence at the back, a black metal fence in front and a deck with a pergola",
    spots: { cedar: [88, 650], vinyl: [948, 780], ranch: [690, 250], iron: [128, 1238], gate: [536, 1290], deck: [500, 1125], stairs: [538, 1225], pergola: [640, 895], railing: [860, 1118], posts: [962, 1420], repair: [72, 930], shed: [798, 380], firepit: [692, 590], wall: [400, 560], lights: [585, 962], patio: [690, 590], pool: [560, 690] },
  },
  concrete: {
    box: [13, 459, 1002, 897],
    fonts: "family=Big+Shoulders+Display:wght@800;900&family=Inter+Tight:wght@400;500;600;700",
    colors: { acc: "#4b555d", accD: "#1a1f23", accL: "#e6e6e0", cream: "#f0f0ec", hi: "#ffc21a" },
    alt: "A house with a new driveway, a stamped walk, a round patio with a fire pit and a low wall; the ground is cut open and shows steel bars, concrete and gravel",
    spots: { driveway: [713, 959], extension: [860, 1010], steps: [428, 824], walkway: [338, 1108], patio: [150, 1007], firepit: [178, 945], wall: [53, 914], sidewalk: [120, 1098], curb: [180, 1186], slab: [880, 1136], base: [600, 1243], foundation: [915, 800], garage: [708, 840], repair: [620, 1040], pad: [540, 1120], drain: [420, 1180], brick: [330, 760] },
  },
  junk: {
    box: [1, 147, 1020, 1215],
    fonts: "family=Bowlby+One&family=DM+Sans:wght@400;500;600;700",
    colors: { acc: "#b44700", accD: "#17130f", accL: "#ffe9c7", cream: "#fff8ea", hi: "#ffb703" },
    alt: "A house with a driveway and yard full of junk: a sofa, a mattress and an old television, a fridge and a washing machine, boxes in the garage, a hot tub, a swing set, a rotten shed and a pile of branches",
    spots: { furniture: [420, 836], appliances: [628, 662], boxes: [448, 558], hottub: [160, 672], swing: [96, 942], shed: [180, 378], branches: [866, 940] },
    // a+b: both gone, !a: still there (kept in front of what went behind it)
    layers: [
      { key: "furniture", file: "off-furniture.webp", x: "28.43", y: "40.33", w: "35.20" },
      { key: "appliances", file: "off-appliances.webp", x: "54.61", y: "35.56", w: "21.27" },
      { key: "boxes", file: "off-boxes.webp", x: "34.22", y: "27.41", w: "33.92" },
      { key: "hottub", file: "off-hottub.webp", x: "3.73", y: "30.95", w: "26.67" },
      { key: "swing", file: "off-swing.webp", x: "0.78", y: "42.63", w: "30.98" },
      { key: "shed", file: "off-shed.webp", x: "3.53", y: "4.28", w: "27.65" },
      { key: "branches", file: "off-branches.webp", x: "56.08", y: "43.13", w: "42.75" },
      { key: "boxes+!furniture", file: "off-keep-furniture.webp", x: "37.35", y: "40.66", w: "13.04" },
      { key: "boxes+!appliances", file: "off-keep-appliances.webp", x: "55.98", y: "36.71", w: "10.39" },
      { key: "appliances+!furniture", file: "off-keep-tv.webp", x: "48.33", y: "53.99", w: "9.41" },
      { key: "furniture+appliances+boxes+hottub+swing+shed+branches", file: "off-all.webp", x: "0", y: "0", w: "100" },
    ],
  },
  plumb: {
    box: [0, 99, 1024, 1437],
    fonts: "family=Figtree:wght@400;500;600;700&family=Saira+Condensed:wght@700;800",
    colors: { acc: "#a3161b", accD: "#14202b", accL: "#e8edf2", cream: "#f3f5f7", hi: "#ffcc29" },
    alt: "A house with its front wall off: water pipes, drains and wires in the walls, a bathroom, a kitchen, a water heater and a breaker panel, and a septic tank in the ground",
    call: true,
    spots: { faucet: [291, 990], sink: [291, 990], shower: [890, 548], toilet: [800, 728], vanity: [702, 655], heater: [688, 1062], panel: [914, 922], pipes: [527, 900], leak: [493, 702], repipe: [600, 1080], drain: [690, 1237], septic: [500, 1400], pumping: [395, 1306], drainfield: [870, 1402], charger: [990, 1052], furnace: [800, 1146], light: [293, 488], outlets: [231, 632], wiring: [470, 900], vent: [553, 430], gas: [414, 1060], sewer: [527, 1290] },
  },
};
// Every other trade (lib/trades.ts): the calm plumber's page in their own colours, with their own picture and questions.
KITS.general = { ...KITS.plumb, call: false, spots: {}, colors: { acc: "#1f4f82", accD: "#17202b", accL: "#eceff2", cream: "#ffffff", hi: "#1f5fae" } };
// Electricians: the plumber's house, with their own edge, and the light runs along the wires instead of the water.
const ELECTRIC = ["panel", "charger", "light", "outlets", "wiring", "heater", "furnace", "shower", "sink"];
KITS.electric = { ...KITS.plumb, alt: "A house with its front wall off: the wires, outlets and lights in the walls, the breaker panel and a car charger", spots: Object.fromEntries(Object.entries(KITS.plumb.spots).filter(([k]) => ELECTRIC.includes(k))) };
// `pipes` (plumb, in houses): which pipes are in the house, and are they fine. The same words for every plumber; the data only
// says what the estimate picks.
const PIPES = [
  { key: "copper", h: 118, tone: "fine", title: "Copper", look: "Orange or brown metal", verdict: "Good pipe.", text: "It often lasts 50 years or more. Green spots or a small drip mean it is wearing through.", ask: false },
  { key: "pex", h: 158, tone: "fine", title: "PEX", look: "Red, blue or white bendy plastic", verdict: "You are fine.", text: "Newer houses have it. It does not rust. If it leaks, it is usually at a joint.", ask: false },
  { key: "steel", h: 165, tone: "bad", title: "Galvanized steel", look: "Gray metal, a magnet sticks", verdict: "Plan to replace it.", text: "It rusts from the inside. Weak water, or brown water in the morning, is the sign.", ask: true },
  { key: "poly", h: 125, tone: "bad", title: "Gray plastic", look: "Soft pipe, houses from 1978 to 1995", verdict: "Have it looked at.", text: "It is called polybutylene. It can split without warning, and it is not used in new houses anymore.", ask: true },
  { key: "iron", h: 232, tone: "mid", title: "Cast iron", look: "Thick black drain in older houses", verdict: "It depends.", text: "Slow drains or a sewer smell mean it may be cracked or rusted through.", ask: true },
];
// `mess` (plumb): what is wrong, our advice, call. The words are ours, the same for every plumber, so the advice is right;
// the data only says which ones they fix and what the estimate picks. now: it cannot wait (the red dot).
type Mess = { key: string; service?: string };
const MESS: Record<string, { title: string; now: boolean; steps: string[] }> = {
  leak: { title: "Water is leaking", now: true, steps: ["Turn off the main water valve. It is where the water pipe comes into the house, or at the meter.", "Open a faucet to let the pressure out.", "Stay away from water that is near outlets or the electric panel."] },
  toilet: { title: "The toilet is overflowing", now: true, steps: ["Don't flush again.", "Turn the small valve behind the toilet to the right until it stops.", "Keep the lid open so you can see the water go down."] },
  sewage: { title: "Sewage is coming up", now: true, steps: ["Stop using every sink, toilet, shower and washer.", "Keep children and pets away from it.", "Don't open the tank. The gas in it is dangerous."] },
  drain: { title: "It won't drain", now: false, steps: ["Stop running water into it.", "Leave the drain cleaner out. It can burn whoever opens the pipe."] },
  hot: { title: "No hot water", now: false, steps: ["Smell gas? Leave the house and call the gas company from outside.", "Water under the tank? Turn off the cold water valve above it."] },
  yard: { title: "The yard is wet or smells", now: false, steps: ["Use as little water as you can.", "Keep children and pets off the wet spot.", "Don't drive or park on it."] },
  pump: { title: "The tank needs pumping", now: false, steps: ["Most tanks need it every 3 to 5 years.", "If you know where the lid is, tell us. If not, we find it."] },
};
export const WORKS_KITS = Object.keys(KITS);

export function worksFields(data: Record<string, unknown>, name: unknown): Record<string, unknown> {
  const key = typeof name === "string" && WORKS_KITS.includes(name) ? name : "concrete";
  const kit = KITS[key], [bx, by, bw, bh] = kit.box;
  const yard = data.yard as { items?: Item[] } | undefined;
  const items = (yard?.items ?? [])
    .filter((i) => i && kit.spots[i.key])
    .map((i) => {
      const x = ((kit.spots[i.key][0] - bx) / bw) * 100, y = ((kit.spots[i.key][1] - by) / bh) * 100;
      return { ...i, text: i.text ?? "", x: x.toFixed(1), y: y.toFixed(1), a: x > 80 ? "-88%" : x > 70 ? "-72%" : x < 16 ? "-12%" : x < 27 ? "-28%" : "-50%" };
    });
  const pipes = data.pipes as { service?: string; drains?: string } | undefined;
  const mess = data.mess as { items?: Mess[] } | undefined, broken = (mess?.items ?? []).filter((m) => m && Object.keys(MESS).includes(m.key)).map((m) => ({ service: "", ...MESS[m.key], ...m }));
  const colors = { ...kit.colors, ...(data.colors as object | undefined) };
  const free = (data.quote as { free?: boolean } | undefined)?.free !== false, dir = key === "electric" || key === "general" ? "plumb" : key;
  // a plumber whose edge is that they come at any hour (true), or one who works in houses (false): the README says what changes
  const urgent = (key === "plumb" || key === "general") && data.urgent === true;
  return {
    ...(key === "plumb" || key === "general" ? { steps: tradeSteps(key === "plumb" ? "plumb" : data.trade, data.steps as Parameters<typeof tradeSteps>[1], free) } : {}),
    gold: false,
    colors,
    pipes: key === "general" ? tradeAsk(data.trade, data.ask as Parameters<typeof tradeAsk>[1]) : key === "plumb" && !urgent && data.pipes !== false ? { h2: "What pipes are in your house?", intro: "Look under a sink or next to the water heater. Then tap the one you see.", service: pipes?.service ?? "", strip: "", stripH: "", foot: "Not sure which one it is?", photoNote: "What pipes do I have? Photo attached.", items: PIPES.map((p) => ({ ...p, img: `/plumb-kit/pipe-${p.key}.webp`, service: (p.key === "iron" && pipes?.drains) || (pipes?.service ?? ""), note: `My pipes: ${p.title.toLowerCase().replace("pex", "PEX")}.` })) } : null,
    mess: mess && broken.length > 1 ? { h2: "What's wrong?", intro: "Tap it. We tell you what to do until we get there.", ...mess, items: broken } : null,
    yard: yard && items.length ? { service: items[0].service ?? "", ...yard, items } : null,
    kit: { key, css: (dir === key ? `k-${key}` : `k-${dir} k-${key}`) + (urgent ? " urgent" : ""), urgent, dir: `${dir}-kit`, free, est: (data.quote as { label?: string } | undefined)?.label ?? (free ? "Free estimate" : "Estimate"), fonts: kit.fonts.replace(/&/g, "&amp;"), w: String(bw), h: String(bh), alt: kit.alt, call: urgent || (Boolean(kit.call) && data.urgent !== false), layers: kit.layers ?? null },
  };
}
