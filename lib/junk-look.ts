/**
 * The junk removal page (demo-templates/junk/README.md): the truck that fills up. Every thing people get rid of is a
 * small drawing with a volume; the page's script stacks what they tap in the bed and says how much of a truck it is.
 */
import { remodelFields } from "@/lib/remodel-look";

/** what can be tapped: its name, cubic yards, and the drawing's size (about 1,400 square units to a yard; the bed is 230 x 92) */
const THINGS: Record<string, { title: string; yards: number; w: number; h: number; art: string }> = {
  sofa: { title: "Sofa", yards: 2, w: 76, h: 37, art: '<rect x="3" y="0" width="70" height="26" rx="7" fill="#4f7d8c"/><rect x="0" y="11" width="13" height="23" rx="5" fill="#3f6876"/><rect x="63" y="11" width="13" height="23" rx="5" fill="#3f6876"/><rect x="12" y="17" width="26" height="15" rx="3" fill="#5f91a1"/><rect x="38" y="17" width="26" height="15" rx="3" fill="#5f91a1"/><path d="M8 34v3M68 34v3" stroke="#3a2c20" stroke-width="4"/>' },
  mattress: { title: "Mattress", yards: 0.9, w: 16, h: 80, art: '<rect width="16" height="80" rx="5" fill="#f1efe8" stroke="#c9c4b6"/><path d="M4 6v68M12 6v68M1 20h14M1 40h14M1 60h14" stroke="#d5d0c2"/>' },
  fridge: { title: "Fridge", yards: 1.6, w: 33, h: 68, art: '<rect width="33" height="66" rx="3" fill="#dfe4e6" stroke="#a9b2b6"/><path d="M0 23h33" stroke="#a9b2b6" stroke-width="2"/><path d="M6 11v8M6 28v15" stroke="#7f898d" stroke-width="2.6"/><path d="M5 66v2M28 66v2" stroke="#555" stroke-width="4"/>' },
  washer: { title: "Washer", yards: 0.8, w: 34, h: 34, art: '<rect width="34" height="34" rx="3" fill="#f4f6f7" stroke="#b1babd"/><path d="M0 8h34" stroke="#b1babd"/><circle cx="17" cy="20.5" r="9.5" fill="#7c98a5" stroke="#d5dcdf" stroke-width="3"/><circle cx="28" cy="4" r="1.8" fill="#7f898d"/>' },
  tv: { title: "TV", yards: 0.3, w: 34, h: 23, art: '<rect width="34" height="20" rx="1.6" fill="#22282c"/><path d="M4 16 14 4" stroke="#5a666d" stroke-width="2"/><path d="M10 23h14l-3-3h-8z" fill="#3b444a"/>' },
  boxes: { title: "Boxes", yards: 0.8, w: 40, h: 33, art: '<rect y="15" width="21" height="18" fill="#c49a63"/><rect x="22" y="17" width="18" height="16" fill="#b58a52"/><rect x="7" width="22" height="15" fill="#d3aa73"/><path d="M8 15v7h5v-7M28 17v6h5v-6M15 0v6h5V0" fill="#e3c596"/>' },
  bags: { title: "Trash bags", yards: 0.9, w: 46, h: 30, art: '<path d="M2 30q-5-16 9-21l-2-6 4 2 4-2-2 6q12 4 9 21z" fill="#2b3034"/><path d="M22 30q-4-13 8-18l-1-6 3 2 4-2-1 6q12 5 9 18z" fill="#3a4146"/>' },
  table: { title: "Table &amp; chairs", yards: 1, w: 56, h: 28, art: '<rect width="56" height="5" rx="1.5" fill="#96643a"/><path d="M6 5l-3 23M50 5l3 23" stroke="#7d5130" stroke-width="4"/><path d="M18 28V11h20v17M18 19h20" stroke="#b07b4b" stroke-width="3" fill="none"/>' },
  desk: { title: "Dresser", yards: 1.1, w: 44, h: 37, art: '<rect width="44" height="35" rx="2" fill="#a06d3f"/><path d="M3 4h38v8H3zM3 14h38v8H3zM3 24h38v8H3z" fill="#b98350"/><path d="M19 8h6M19 18h6M19 28h6" stroke="#5e3d22" stroke-width="2"/><path d="M4 35v2M40 35v2" stroke="#5e3d22" stroke-width="4"/>' },
  yard: { title: "Yard waste", yards: 1.4, w: 64, h: 32, art: '<path d="M0 32q4-18 16-18 5-14 18-12 14-2 17 11 11 3 13 19z" fill="#5d8a45"/><path d="M8 30 26 10M20 31l22-24M36 31l14-18M50 30l6-10" stroke="#7b5836" stroke-width="2.6"/><path d="M14 20q6-6 10 0M38 16q6-7 11 0M28 25q6-7 11 0" stroke="#85b368" stroke-width="3" fill="none"/>' },
  grill: { title: "Grill", yards: 0.6, w: 32, h: 35, art: '<path d="M3 15a13 12 0 0 1 26 0z" fill="#30373b"/><rect x="2" y="15" width="28" height="8" rx="2" fill="#474f54"/><path d="M7 23v10M25 23v10M7 29h18" stroke="#474f54" stroke-width="2.6"/><circle cx="8" cy="32" r="3" fill="#22282c"/><path d="M12 6h8" stroke="#8d979c" stroke-width="2.4"/>' },
  tires: { title: "Tires", yards: 0.6, w: 34, h: 30, art: '<rect y="20" width="34" height="10" rx="5" fill="#26292b"/><rect x="1" y="10" width="33" height="10" rx="5" fill="#34383b"/><rect y="0" width="33" height="10" rx="5" fill="#26292b"/><path d="M8 3v4M16 3v4M24 3v4M9 13v4M17 13v4M25 13v4M8 23v4M16 23v4M24 23v4" stroke="#5a6064"/>' },
  treadmill: { title: "Treadmill", yards: 1, w: 48, h: 36, art: '<path d="M2 32 42 27" stroke="#33393d" stroke-width="7" stroke-linecap="round"/><path d="M40 27 31 4H22" stroke="#6b757b" stroke-width="4" fill="none"/><rect x="16" y="0" width="12" height="8" rx="2" fill="#2a3034"/><path d="M4 36h6M38 34h6" stroke="#222" stroke-width="3"/>' },
  hottub: { title: "Hot tub", yards: 4.5, w: 104, h: 60, art: '<rect y="7" width="104" height="51" rx="4" fill="#8a5f3e"/><path d="M13 9v48M26 9v48M39 9v48M52 9v48M65 9v48M78 9v48M91 9v48" stroke="#6f4a2e" stroke-width="1.6"/><rect x="-2" width="108" height="11" rx="5" fill="#dbe2e4"/><path d="M4 58h96v2H4z" fill="#4d3320"/>' },
};
/** what stands there unless a site says otherwise: twelve, so the rows come out even. Tires and treadmills only when they take them */
const ORDER = ["sofa", "mattress", "fridge", "washer", "tv", "boxes", "bags", "desk", "table", "yard", "grill", "hottub"];

/** the dump trailer on their truck: the bed is x 96 to 326, its floor y 150 */
const TRUCK =
  '<path d="M0 193h360" stroke="currentColor" stroke-opacity=".22" stroke-width="2"/>' +
  '<path d="M8 168V128q0-5 5-6l14-3 12-26q2-4 7-4h32v79z" fill="var(--red)"/><path d="M33 118l9-21q1-2 4-2h12v23z" fill="#cfe3ec"/><path d="M62 95h12v23H62z" fill="#cfe3ec"/><path d="M8 140h10v8H8z" fill="#ffe9a8"/><path d="M4 160h78v10H4z" fill="#1c2225"/>' +
  '<path d="M78 158h22" stroke="#1c2225" stroke-width="7"/><path d="M92 58v98h238V58" fill="none" stroke="#1c2225" stroke-width="7"/><path d="M92 156h238v9H92z" fill="#1c2225"/>';
const FRONT =
  '<g fill="none" stroke="#1c2225"><path d="M92 118h238M92 137h238" stroke-width="3.4" opacity=".9"/><path d="M139 112v46M187 112v46M235 112v46M283 112v46" stroke-width="3.4" opacity=".9"/></g>' +
  [40, 218, 262].map((x) => `<circle cx="${x}" cy="174" r="18" fill="#15191b"/><circle cx="${x}" cy="174" r="7.5" fill="#aeb7bb"/>`).join("");

/** the drawing on the button; a mattress lies down there, standing it is only a thin line */
const button = (k: string) => {
  const { w, h, art } = THINGS[k];
  const flat = k === "mattress";
  return `<svg viewBox="${flat ? `-3 -14 ${h + 6} ${w + 28}` : `-3 -2 ${w + 6} ${h + 4}`}" aria-hidden="true" focusable="false">${flat ? `<g transform="translate(0 ${w}) rotate(-90)">${art}</g>` : art}</svg>`;
};

export function junkFields(data: Record<string, unknown>): Record<string, unknown> {
  const out = remodelFields(data);
  const truck = data.truck as { off?: boolean; things?: string[]; without?: string[]; yards?: number } | undefined;
  if (truck?.off) return { ...out, truck: undefined };
  const names = (truck?.things ?? ORDER).filter((k) => THINGS[k] && !truck?.without?.includes(k));
  const items = names.map((k) => ({ key: k, title: THINGS[k].title, svg: button(k) }));
  return {
    ...out,
    truck: {
      h2: "How much is it?",
      intro: "Tap what has to go and watch the truck fill up.",
      ...truck,
      items,
      svg: `<svg class="trk" viewBox="0 36 360 160" role="img" aria-label="A truck with what you picked in it">${TRUCK}<g id="load"></g>${FRONT}</svg>`,
      data: { yards: truck?.yards ?? 15, things: Object.fromEntries(names.map((k) => [k, { t: THINGS[k].title.replace(/&amp;/g, "&"), y: THINGS[k].yards, w: THINGS[k].w, h: THINGS[k].h, a: THINGS[k].art }])) },
    },
  };
}
