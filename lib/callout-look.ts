/**
 * The page for plumbers, septic companies and electricians (demo-templates/callout/README.md): "What's wrong?".
 * A tap on a problem says what to do right now and puts the phone number under it; a cut-open house shows where.
 *
 * What to do stands here and not in a site's data: it is safety advice, the same for everyone, and must not be made up
 * per site. Only the usual first steps a homeowner can take without opening anything.
 */
import { remodelFields } from "@/lib/remodel-look";

type Trade = "plumbing" | "septic" | "electric";
const NOW: Record<string, { trade: Trade; title: string; x: number; y: number; hot?: boolean; first: string[] }> = {
  leak: { trade: "plumbing", title: "Water is leaking", x: 62, y: 236, hot: true, first: ["Turn off the main water valve. It is where the water pipe comes into the house, or at the meter.", "Open a faucet to let the pressure out.", "Stay away from water that is near outlets or the electric panel."] },
  toilet: { trade: "plumbing", title: "The toilet is overflowing", x: 70, y: 112, hot: true, first: ["Don&#39;t flush again.", "Turn the small valve behind the toilet to the right until it stops.", "Keep the lid open so you can see the water go down."] },
  drain: { trade: "plumbing", title: "It won&#39;t drain", x: 66, y: 180, first: ["Stop running water into it.", "Leave the drain cleaner out. It can burn whoever opens the pipe."] },
  hotwater: { trade: "plumbing", title: "No hot water", x: 122, y: 226, first: ["Smell gas? Leave the house and call the gas company from outside.", "Water under the tank? Turn off the cold water valve above it."] },
  sewage: { trade: "septic", title: "Sewage is coming up", x: 122, y: 108, hot: true, first: ["Stop using every sink, toilet, shower and washer.", "Keep children and pets away from it.", "Don&#39;t open the tank. The gas in it is dangerous."] },
  wetyard: { trade: "septic", title: "The yard is wet or smells", x: 316, y: 204, first: ["Use as little water as you can.", "Keep children and pets off the wet spot.", "Don&#39;t drive or park on it."] },
  pump: { trade: "septic", title: "The tank needs pumping", x: 268, y: 236, first: ["Most tanks need it every 3 to 5 years.", "If you know where the lid is, tell us. If not, we find it."] },
  burning: { trade: "electric", title: "Sparks or a burning smell", x: 224, y: 160, hot: true, first: ["See smoke or fire? Get everyone out and call 911.", "Don&#39;t touch it, and keep water away from it.", "If the panel is safe to reach, turn off the breaker for that room."] },
  breaker: { trade: "electric", title: "The breaker keeps tripping", x: 196, y: 226, first: ["Unplug what is on that circuit.", "Reset it once. If it trips again, leave it off."] },
  outage: { trade: "electric", title: "Part of the house is dark", x: 196, y: 84, first: ["Ask a neighbor. If they are dark too, call the power company.", "Turn off the big appliances.", "Leave the cover on the panel."] },
  outlet: { trade: "electric", title: "An outlet is hot or buzzing", x: 168, y: 190, hot: true, first: ["Stop using it.", "Turn off the breaker for that room.", "Pull the plug out only if it is cool and dry."] },
};
const SERVES: Record<Trade, string[]> = { plumbing: ["leak", "toilet", "drain", "hotwater"], septic: ["sewage", "wetyard", "pump"], electric: ["burning", "breaker", "outage", "outlet"] };

/** a house cut open: bathroom and bedroom up, kitchen and living room down, a basement, the yard with the tank */
function house(trades: Trade[], keys: string[]): string {
  const has = (t: Trade) => trades.includes(t);
  const base =
    '<path d="M0 200H360V268H0z" fill="var(--dirt)"/><path d="M0 200H360" stroke="var(--grass)" stroke-width="5"/>' +
    '<path d="M28 74 130 26 232 74z" fill="var(--roof)"/><path d="M40 72H220V250H40z" fill="var(--in)"/><path d="M40 74H220M40 138H220M40 200H220M130 74V200" stroke="var(--wall)" stroke-width="4"/><path d="M40 72V250H220V72" fill="none" stroke="var(--wall)" stroke-width="6"/>' +
    // furniture: tub, toilet, sink; bed; kitchen counter; sofa; heater, panel
    '<g fill="var(--fur)"><path d="M88 118h36v8q0 8-8 8H96q-8 0-8-8zM60 116h15v7q-1 6-5 7v5h-6v-5q-4-2-4-7zM60 104h5v13h-5zM46 112h10v4H46zM50 116h3v19h-3z"/><path d="M150 118h52v8h-52zM150 126h4v9h-4zM198 126h4v9h-4zM152 111h15v7h-15z"/><path d="M46 172h46v26H46zM98 160h26v38H98z"/><path d="M150 180h42q5 0 5 5v11h-52v-11q0-5 5-5zM144 184h8v13h-8zM190 184h8v13h-8z"/></g>';
  const water =
    '<path d="M20 236H112M62 236V204 146H56V118M62 172H70M62 146H104V120M122 214V206H62" fill="none" stroke="#3b9ddb" stroke-width="3.4"/><rect x="112" y="212" width="20" height="36" rx="4" fill="#e6ecef" stroke="#8fa0a8" stroke-width="2"/><path d="M36 229h12M42 229v7" stroke="#d2453b" stroke-width="3.4"/>';
  const drains = `<path d="M106 134V150H52M67 134V150M52 150V244M78 198V206H52M52 244H${has("septic") ? 246 : 14}" fill="none" stroke="#7a6a58" stroke-width="5.4"/>`;
  const tank = '<path d="M246 228h52v26h-52z" fill="#b9bfc1" stroke="#7f898d" stroke-width="2.4"/><path d="M247 238h50v15h-50z" fill="#8d7553"/><path d="M264 203h14v25h-14z" fill="#b9bfc1" stroke="#7f898d" stroke-width="2"/><path d="M298 240H350" stroke="#7a6a58" stroke-width="4" stroke-dasharray="7 4"/>';
  const wires = '<path d="M196 212V206H176V190M196 206H212V160H222M176 206V142M176 142V86H196M176 86H92M92 86V94M196 86V92" fill="none" stroke="#e8a913" stroke-width="2.4"/><rect x="186" y="212" width="20" height="28" rx="2" fill="#aab4b9" stroke="#76838a" stroke-width="2"/><path d="M191 218h10M191 223h10M191 228h10M191 233h10" stroke="#4e5a60" stroke-width="2"/><path d="M191 92h10l3 7h-16zM87 94h10l3 7H84z" fill="#ffd769"/><rect x="172" y="184" width="8" height="11" rx="1.5" fill="#fff" stroke="#76838a"/>';
  const spots = keys.map((k, i) => `<g class="spot${NOW[k].hot ? " hot" : ""}${i ? "" : " on"}" data-spot="${k}" transform="translate(${NOW[k].x} ${NOW[k].y})"><circle r="17"/><circle r="9"/></g>`).join("");
  return `<svg class="cut" viewBox="0 18 360 250" role="img" aria-label="A house cut open, with the spot marked">${base}${has("plumbing") || has("septic") ? drains : ""}${has("septic") ? tank : ""}${has("plumbing") ? water : ""}${has("electric") ? wires : ""}${spots}</svg>`;
}

export function calloutFields(data: Record<string, unknown>): Record<string, unknown> {
  const out = remodelFields(data);
  const now = data.now as { off?: boolean; trades?: Trade[]; items?: { key: string; service: string }[] } | undefined;
  const trades = (now?.trades ?? ["plumbing"]).filter((t) => SERVES[t]);
  const services = ((data.services as { items?: { value: string }[] } | undefined)?.items ?? []).map((s) => s.value);
  const given = new Map((now?.items ?? []).map((i) => [i.key, i.service]));
  // the ones they named, else all of their trades; the urgent ones first
  const keys = (given.size ? [...given.keys()] : trades.flatMap((t) => SERVES[t])).filter((k) => NOW[k] && trades.includes(NOW[k].trade));
  keys.sort((a, b) => Number(Boolean(NOW[b].hot)) - Number(Boolean(NOW[a].hot)));
  if (now?.off || !keys.length) return { ...out, now: undefined };
  return {
    ...out,
    now: {
      h2: "What&#39;s wrong?",
      intro: "Tap it. We tell you what to do until we get there.",
      ...now,
      svg: house(trades, keys),
      items: keys.map((k, i) => ({ key: k, title: NOW[k].title, first: NOW[k].first, service: given.get(k) ?? services[0] ?? "", hot: Boolean(NOW[k].hot), on: String(i === 0), shown: i === 0 })),
    },
  };
}
