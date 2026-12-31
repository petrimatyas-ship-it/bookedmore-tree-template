/**
 * What the handyman page (demo-templates/handyman/README.md) adds: the open house. Each room the
 * business works in is a spot on the picture (`/f/handyman-kit/house.webp` on phones,
 * `hero-wide.webp` above 600px), a card that opens when it is tapped, a picture further down and a
 * box to tick in the form. The rooms come from the data (`rooms.items`), or else from the services.
 */
type Spot = { name: string; phone: [number, number]; wide: [number, number] };
/** where each room is, in percent of its picture, on the phone's picture and on the wide one */
const SPOTS: Record<string, Spot> = {
  windows: { name: "Windows", phone: [47.6, 21], wide: [71.6, 22.6] },
  bathroom: { name: "Bathroom", phone: [21.6, 42], wide: [59.4, 42.2] },
  bedroom: { name: "Bedroom", phone: [57, 42], wide: [80, 40.2] },
  kitchen: { name: "Kitchen", phone: [23, 68], wide: [60.4, 72.6] },
  living: { name: "Living room", phone: [57, 66], wide: [75.8, 70.6] },
  porch: { name: "Outside walls", phone: [84, 57], wide: [88.6, 57.2] },
  yard: { name: "Yard", phone: [30, 89], wide: [66, 91] },
  driveway: { name: "Driveway", phone: [87, 95], wide: [91, 96] },
};
/** which room a service belongs to, when the data does not say */
const GUESS: [RegExp, string][] = [
  [/kitchen|cabinet|counter|repair|handyman/i, "kitchen"],
  [/bath|tub|tile|plumb|faucet|leak/i, "bathroom"],
  [/asphalt|driveway|concrete|haul|junk|pressure/i, "driveway"],
  [/window|storm|hurricane|gutter|roof|attic|insul/i, "windows"],
  [/fence|lawn|yard|deck|landscap|garden/i, "yard"],
  [/assembl|furniture|bed|closet/i, "bedroom"],
  [/paint|siding|door|exterior|porch/i, "porch"],
  [/shel|mount|tv|drywall|trim|electric|floor|light/i, "living"],
];

type Room = { room?: string; title?: string; text?: string; service?: string; photo?: string; alt?: string; position?: string; points?: string[]; label?: string; said?: { text: string; name: string } };
type Service = { value: string; title: string; text?: string; tag?: string; photo?: string; pic?: string; short?: string; position?: string; points?: string[] };

function roomsOf(data: Record<string, unknown>) {
  const given = (data.rooms as { items?: Room[] } | undefined)?.items;
  const services = ((data.services as { items?: Service[] } | undefined)?.items ?? []) as Service[];
  const used = new Set<string>();
  const list: Room[] = given ?? services.map((s) => {
    const room = GUESS.find(([re, key]) => re.test(s.title) && !used.has(key))?.[1];
    if (room) used.add(room);
    return { room, title: s.short || s.title, text: s.tag || s.text, service: s.value, photo: s.photo, position: s.position, points: s.points };
  });
  return list.map((r) => {
    const spot = r.room ? SPOTS[r.room] : undefined;
    return {
      ...r,
      value: spot && given ? r.room : r.service || r.room,
      title: r.title || spot?.name,
      name: (services.find((s) => s.value === r.service)?.title ?? r.title ?? spot?.name) as string,
      pic: r.photo || (r.room && r.room !== "driveway" ? `/f/handyman-kit/w1080/room-${r.room}.webp` : ""),
      own: Boolean(r.photo),
      spot: spot ? { at: `--px:${spot.phone[0]}%;--py:${spot.phone[1]}%;--wx:${spot.wide[0]}%;--wy:${spot.wide[1]}%` } : false,
    };
  });
}

export function handyFields(data: Record<string, unknown>): Record<string, unknown> {
  // the stars filled as far as the score goes, and the rating on the hero only when it helps them
  const score = Number((data.rating as { score?: string } | undefined)?.score);
  const out: Record<string, unknown> = {};
  // the words burned into the board after the work
  out.cut = { a: "Big or small,", b: "we fix it.", ...(data.cut as object | undefined) };
  if (score > 0) out.rating = { ...(data.rating as object), pct: `${Math.round(score * 20)}%`, top: score >= 4.7 };
  // `rooms.fold`: under the house their real services, each a row that opens, and the same list in the form;
  // the rooms are only the spots on the house then
  // `rooms.cards`: every room as a card with a picture, also when one of them has a photo of theirs
  const cards = Boolean((data.rooms as { cards?: boolean } | undefined)?.cards);
  const fold = Boolean((data.rooms as { fold?: boolean } | undefined)?.fold);
  const items = roomsOf(data).map((r) => ({ ...r, own: cards ? false : r.own, form: fold ? r.service || "unsure" : r.value }));
  const jobs = (((data.services as { items?: Service[] } | undefined)?.items ?? []) as Service[]).map((s) => {
    const room = items.find((r) => r.service === s.value && r.pic);
    return { ...s, title: s.short || s.title, name: s.title, service: s.value, pic: s.photo || s.pic || room?.pic || "" };
  });
  if (items.length) {
    // with photos of their own, those rooms are shown big and the others are rows that open; with none,
    // every room gets the kit's picture
    const shown = items.filter((r) => r.own);
    out.rooms = { ...(data.rooms as object | undefined), items, mixed: shown.length > 0, shown, rows: fold ? jobs : items.filter((r) => !r.own), n: Math.min(shown.length, 4) };
    out.quote = {
      ...(data.quote as object),
      services: (fold ? jobs : items).map((r) => ({ value: r.value, label: r.title, service: r.service || r.value })),
      serviceNames: { ...Object.fromEntries((fold ? jobs : items).map((r) => [r.value, r.title])), unsure: "Something else" },
    };
  }
  const steps = data.steps as { items?: object[] } | undefined;
  if (steps?.items) out.steps = { ...steps, items: steps.items.slice(0, 3).map((s, i) => ({ ...s, n: i + 1, s1: i === 0, s2: i === 1, s3: i === 2 })), chat: { ask: "Can you fix this?", yes: "Yes. Anything else while I am there?", more: "The door next to it sticks too", price: "Got it. Here is your free estimate for both.", ...(data.steps as { chat?: object }).chat } };
  return out;
}
