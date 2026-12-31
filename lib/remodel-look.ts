/**
 * The remodeler's page (demo-templates/remodel/README.md): what it adds to the photo-first handyman page it grew from.
 *
 * `plan.items[]` names the rooms this company really does; every key has its place on one drawn floor plan, so only
 * those get a name and can be tapped. A key that is not on the plan is left out. The drawing is plain SVG, the same
 * for everyone; a tapped room fills with the company's own photo of one.
 */
import { photoFields } from "@/lib/handy-photos";

type Item = { key: string; title: string; label?: string; text: string; service: string; photo?: string; alt?: string; position?: string };

/** each room: its corner, its size, and what is drawn in it */
const ROOMS: Record<string, { x: number; y: number; w: number; h: number; art: string; out?: boolean }> = {
  patio: { x: 22, y: 12, w: 182, h: 78, out: true, art: '<path d="M22 28h182M22 44h182M22 60h182M22 76h182" opacity=".45"/>' },
  addition: { x: 228, y: 8, w: 120, h: 84, out: true, art: '<path d="M262 8.5h52" stroke-width="5"/><path d="M262 8.5h52" class="gap"/>' },
  bedroom: { x: 12, y: 92, w: 108, h: 112, art: '<rect x="30" y="98" width="66" height="60" rx="4"/><rect x="36" y="102" width="25" height="14" rx="3"/><rect x="65" y="102" width="25" height="14" rx="3"/><path d="M30 124h66"/>' },
  living: { x: 120, y: 92, w: 108, h: 188, art: '<rect x="132" y="176" width="24" height="76" rx="6"/><path d="M139 176v76"/><rect x="172" y="192" width="24" height="44" rx="3"/><rect x="216" y="188" width="7" height="52" rx="1"/>' },
  kitchen: { x: 228, y: 92, w: 120, h: 136, art: '<path d="M250 98h92v124h-22V120h-70z"/><circle cx="270" cy="105" r="3.4"/><circle cx="280" cy="105" r="3.4"/><circle cx="270" cy="114" r="3.4"/><circle cx="280" cy="114" r="3.4"/><rect x="323" y="150" width="15" height="24" rx="3"/><rect x="258" y="146" width="28" height="58" rx="2"/>' },
  bath: { x: 12, y: 204, w: 108, h: 76, art: '<rect x="18" y="210" width="26" height="62" rx="9"/><rect x="22" y="215" width="18" height="52" rx="7"/><ellipse cx="62" cy="262" rx="8" ry="10"/><rect x="82" y="264" width="30" height="11" rx="2"/>' },
  garage: { x: 12, y: 280, w: 134, h: 108, art: '<rect x="52" y="292" width="54" height="86" rx="13"/><path d="M58 316c14-7 28-7 42 0M58 356c14 5 28 5 42 0M58 316v40M100 316v40"/>' },
  basement: { x: 146, y: 280, w: 82, h: 108, art: '<path d="M158 318h32M158 326h32M158 334h32M158 342h32M158 350h32M158 358h32M158 366h32M158 374h32M158 310h32v72h-32zM174 376v-58m-5 7 5-8 5 8"/>' },
  rooms: { x: 228, y: 228, w: 120, h: 160, art: '<rect x="312" y="258" width="26" height="62" rx="2"/><circle cx="298" cy="289" r="9"/><path d="M238 238h48v13h-48zM254 238v13M270 238v13"/>' },
};
/** the walls, their openings and the doors: over the photos, so a filled room still reads as a room */
const WALLS =
  '<path class="w1" d="M12 92H348V388H12z"/><path class="w1 ad" d="M228 92V8H348V92"/><path class="w2" d="M120 92V280M12 204H120M12 280H228M228 92V388M146 280V388M228 228H348"/>' +
  '<path class="gap" d="M132 92h72M252 92h72M120 168v26M120 216v26M228 118v72M172 280h34M228 292v26M242 388h34M22 388h112"/>' +
  '<path class="w3" d="M132 89.5h72M132 94.5h72M168 88v8M22 388h112M120 194a26 26 0 0 0-26-26M120 242a26 26 0 0 1-26-26M242 388a34 34 0 0 1 34-34v34M228 318a26 26 0 0 0 26-26"/>' +
  '<path class="w4" d="M12 118v40M12 226v32M348 128v60M348 258v70M286 388h46M160 388h48"/>';

function drawing(items: Item[]): string {
  const have = new Map(items.map((i) => [i.key, i]));
  const first = items[0]?.key;
  const rooms = Object.entries(ROOMS)
    .map(([key, r]) => {
      const it = have.get(key);
      const box = `x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}"`;
      if (!it) return r.out ? "" : `<g class="rf"><g class="art">${r.art}</g></g>`;
      return (
        `<g class="rm-r${r.out ? " out" : ""}" role="button" tabindex="0" aria-pressed="${key === first}" aria-label="${it.title}" data-plan="${key}">` +
        `<rect class="fl" ${box}/><g class="art">${r.art}</g>` +
        (it.photo ? `<svg ${box} viewBox="0 0 ${r.w} ${r.h}" class="ph-r"><image href="${it.photo}" width="${r.w}" height="${r.h}" preserveAspectRatio="xMidYMid slice"/></svg>` : "") +
        "</g>"
      );
    })
    .join("");
  // the names last, over the walls and the doors
  const names = items
    .map((it) => {
      const r = ROOMS[it.key];
      const label = it.label ?? it.title;
      const w = Math.round(label.replace(/&[a-z#0-9]+;/g, "&").length * 6.9 + 18);
      const cx = r.x + r.w / 2;
      const cy = r.y + r.h - 21;
      return `<g class="nm" data-name="${it.key}"><rect x="${cx - w / 2}" y="${cy - 12}" width="${w}" height="24" rx="3"/><text x="${cx}" y="${cy + 4.6}" text-anchor="middle">${label}</text></g>`;
    })
    .join("");
  const walls = have.has("addition") ? WALLS : WALLS.replace(/<path class="w1 ad"[^>]*>/, "").replace("M252 92h72", "");
  // without anything behind the house the drawing starts at its back wall
  const top = have.has("addition") || have.has("patio") ? 0 : 82;
  return `<svg class="fp" viewBox="0 ${top} 360 ${396 - top}" role="group" aria-label="A floor plan. Tap a room.">${rooms}<g class="walls" aria-hidden="true">${walls}</g><g class="nms" aria-hidden="true">${names}</g></svg>`;
}

export function remodelFields(data: Record<string, unknown>): Record<string, unknown> {
  const out = photoFields(data);
  // up to five steps, each with a photo of a job at that point when they have one
  const steps = data.steps as { items?: object[] } | undefined;
  if (steps?.items) out.steps = { ...steps, items: steps.items.slice(0, 5).map((s, i) => ({ ...s, n: i + 1 })) };
  const plan = data.plan as { items?: Item[]; whole?: Item } | undefined;
  const items = (plan?.items ?? []).filter((i) => ROOMS[i.key]);
  // fewer than three rooms is not a house to walk through
  out.plan =
    items.length < 3
      ? undefined
      : { ...plan, svg: drawing(items), whole: plan?.whole, items: [...items, ...(plan?.whole ? [{ ...plan.whole, key: "whole" }] : [])].map((i, n) => ({ ...i, shown: n === 0 })) };
  return out;
}
