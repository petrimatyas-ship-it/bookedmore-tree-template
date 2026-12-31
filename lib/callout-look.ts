/**
 * The page for plumbers, septic companies and electricians (demo-templates/callout/README.md): "What's wrong?".
 * A tap on a problem says what to do right now and puts the phone number under it. No drawings:
 * the owner took them out (31 December 2026).
 *
 * What to do stands here and not in a site's data: it is safety advice, the same for everyone, and must not be made up
 * per site. Only the usual first steps a homeowner can take without opening anything.
 */
import { remodelFields } from "@/lib/remodel-look";

type Trade = "plumbing" | "septic" | "electric";
const NOW: Record<string, { trade: Trade; title: string; hot?: boolean; first: string[] }> = {
  leak: { trade: "plumbing", title: "Water is leaking", hot: true, first: ["Turn off the main water valve. It is where the water pipe comes into the house, or at the meter.", "Open a faucet to let the pressure out.", "Stay away from water that is near outlets or the electric panel."] },
  toilet: { trade: "plumbing", title: "The toilet is overflowing", hot: true, first: ["Don&#39;t flush again.", "Turn the small valve behind the toilet to the right until it stops.", "Keep the lid open so you can see the water go down."] },
  drain: { trade: "plumbing", title: "It won&#39;t drain", first: ["Stop running water into it.", "Leave the drain cleaner out. It can burn whoever opens the pipe."] },
  hotwater: { trade: "plumbing", title: "No hot water", first: ["Smell gas? Leave the house and call the gas company from outside.", "Water under the tank? Turn off the cold water valve above it."] },
  sewage: { trade: "septic", title: "Sewage is coming up", hot: true, first: ["Stop using every sink, toilet, shower and washer.", "Keep children and pets away from it.", "Don&#39;t open the tank. The gas in it is dangerous."] },
  wetyard: { trade: "septic", title: "The yard is wet or smells", first: ["Use as little water as you can.", "Keep children and pets off the wet spot.", "Don&#39;t drive or park on it."] },
  pump: { trade: "septic", title: "The tank needs pumping", first: ["Most tanks need it every 3 to 5 years.", "If you know where the lid is, tell us. If not, we find it."] },
  burning: { trade: "electric", title: "Sparks or a burning smell", hot: true, first: ["See smoke or fire? Get everyone out and call 911.", "Don&#39;t touch it, and keep water away from it.", "If the panel is safe to reach, turn off the breaker for that room."] },
  breaker: { trade: "electric", title: "The breaker keeps tripping", first: ["Unplug what is on that circuit.", "Reset it once. If it trips again, leave it off."] },
  outage: { trade: "electric", title: "Part of the house is dark", first: ["Ask a neighbor. If they are dark too, call the power company.", "Turn off the big appliances.", "Leave the cover on the panel."] },
  outlet: { trade: "electric", title: "An outlet is hot or buzzing", hot: true, first: ["Stop using it.", "Turn off the breaker for that room.", "Pull the plug out only if it is cool and dry."] },
};
const SERVES: Record<Trade, string[]> = { plumbing: ["leak", "toilet", "drain", "hotwater"], septic: ["sewage", "wetyard", "pump"], electric: ["burning", "breaker", "outage", "outlet"] };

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
      items: keys.map((k, i) => ({ key: k, title: NOW[k].title, first: NOW[k].first, service: given.get(k) ?? services[0] ?? "", hot: Boolean(NOW[k].hot), on: String(i === 0), shown: i === 0 })),
    },
  };
}
