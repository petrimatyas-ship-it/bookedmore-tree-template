/**
 * The trades that share one page (kit `general` of demo-templates/works, 31 December 2026; the owner: "for all other trades
 * ... just customize one template"). Each brings a real-looking picture that runs across the page and a few questions with
 * our advice, the way the plumber has his pipes. The advice is the same for every company, so it is right; the data only says
 * which services the estimate picks (`ask.service`, or `ask.services` by question), which questions do not fit (`ask.leave`), or brings its own (`ask.items`) for a trade
 * that is not here.
 */
type Ask = { key: string; tone: "bad" | "mid" | "fine" | "none"; title: string; look: string; verdict: string; text: string; ask: boolean; install?: boolean; img?: string };
type Trade = { strip?: string; h?: number; h2: string; intro: string; items: Ask[] };
const q = (key: string, tone: Ask["tone"], title: string, look: string, verdict: string, text: string, ask = true, install = false, img = ""): Ask => ({ key, tone, title, look, verdict, text, ask, install, img });

export const TRADES: Record<string, Trade> = {
  hvac: { strip: "hvac-1", h: 170, h2: "What is your system doing?", intro: "Tap it. Some of it you can check yourself.", items: [
    q("warm", "mid", "It runs, but the house stays warm", "Or stays cold in winter", "Check the filter first.", "A dirty filter blocks the air. If it is clean, turn the system off and call us."),
    q("ice", "bad", "There is ice on it", "On the pipe or the outside unit", "Turn it off.", "Let it thaw. Running it like that can break the most expensive part."),
    q("cycles", "mid", "It starts and stops all the time", "Every few minutes", "Have it looked at.", "It wears itself out that way, and the bill goes up."),
    q("gas", "bad", "You smell gas", "Near the furnace", "Leave the house.", "Call the gas company from outside. Then call us.", false),
    q("old", "none", "It is more than 15 years old", "The year is on the label", "Think about a new one.", "Many last 15 to 20 years. Compare the repair with a new system before you decide.", true, true),
  ] },
  flooring: { h2: "Which floor fits your house?", intro: "Tap the one you like.", items: [
    q("oak", "none", "Hardwood", "Real wood", "It lasts for decades.", "It can be sanded and finished again. Keep it out of the bathroom.", true, true, "floor-oak-2"),
    q("vinyl", "none", "Luxury vinyl", "Looks like wood, handles water", "Good with kids and dogs.", "Spills stay on top and it is easy to clean. It cannot be sanded.", true, true, "floor-vinyl-2"),
    q("tile", "none", "Tile", "Kitchens and bathrooms", "The toughest one.", "Water does not hurt it. It is hard and cold under your feet.", true, true, "floor-tile-2"),
    q("carpet", "none", "Carpet", "Bedrooms and stairs", "Soft and quiet.", "Warm in the morning. Stains are harder to get out.", true, true, "floor-carpet-2"),
  ] },
  siding: { h2: "Which siding fits your house?", intro: "Tap the one you like.", items: [
    q("vinyl", "none", "Vinyl", "Light, in many colors", "No painting.", "You wash it with a hose. A hard hit in the cold can crack it.", true, true, "sid-vinyl-1"),
    q("cement", "none", "Fiber cement", "Looks like painted wood", "The tough one.", "It does not rot or burn. After many years it needs new paint.", true, true, "sid-cement-1"),
    q("wood", "none", "Wood", "Cedar or pine", "Nothing looks warmer.", "It needs stain or paint every few years, or the weather gets it.", true, true, "sid-wood-1"),
    q("batten", "none", "Board and batten", "Tall boards, standing up", "The farmhouse look.", "It comes in vinyl, fiber cement and wood.", true, true, "sid-batten-1"),
  ] },
  epoxy: { h2: "Which floor do you want?", intro: "Tap the one you like.", items: [
    q("flake", "none", "Flakes", "Garages and basements", "It hides dirt well.", "It has some grip, and small stains don't show.", true, true, "ep-flake-1"),
    q("metal", "none", "Metallic", "Living rooms, shops, showrooms", "No two are the same.", "It is very smooth, so wipe up water right away.", true, true, "ep-metal-1"),
    q("solid", "none", "One color", "Workshops and storage", "The simple one.", "Easy to sweep. Dust and scratches show more.", true, true, "ep-solid-1"),
    q("quartz", "none", "Quartz", "Patios, kitchens, wet rooms", "The best grip.", "There is colored sand in the coating. Good where it gets wet.", true, true, "ep-quartz-1"),
  ] },
  gutters: { strip: "gutters-1", h: 173, h2: "What are your gutters doing?", intro: "Tap it. Some of it you can check yourself.", items: [
    q("over", "mid", "Water runs over the edge", "When it rains hard", "Look for leaves first.", "If they are clean, the gutter may be too small or hang the wrong way."),
    q("sag", "bad", "They hang down", "Or pull off the house", "Don't lean a ladder on them.", "The screws have let go, and the wood behind them may be wet."),
    q("leak", "mid", "It drips at the joints", "Long after the rain", "Joints wear out.", "Gutters made in one piece have far fewer of them."),
    q("wall", "bad", "Water stands by the house", "At the wall or in the basement", "Don't wait with this one.", "The downspout has to take the water away from the wall."),
    q("guards", "none", "You clean them all the time", "And don't like the ladder", "Think about guards.", "They keep most leaves out. A look once a year is still good.", true, true),
  ] },
  foundation: { strip: "foundation-1", h: 251, h2: "What do you see?", intro: "Tap it. Not every crack is a bad one.", items: [
    q("stairs", "bad", "A crack that looks like stairs", "In brick or block", "Have it looked at.", "It can mean that one side of the house is sinking."),
    q("thin", "fine", "A thin crack, straight up", "Thinner than a dime", "Often it is only the concrete drying.", "Mark both ends with a pencil and write the date. If it grows, call us.", false),
    q("doors", "mid", "Doors and windows stick", "They used to be fine", "Look at the corners above them.", "New cracks there and a door that sticks often come together."),
    q("floor", "mid", "The floor slopes or bounces", "Over the crawl space", "Someone has to look underneath.", "Often it is wet wood, or a post that sank."),
    q("water", "bad", "Water comes in", "In the basement or crawl space", "Look outside first.", "Gutters and ground that lead water to the wall make it worse."),
  ] },
  turf: { strip: "turf-1", h: 202, h2: "What is it for?", intro: "Tap it, and see what matters.", items: [
    q("yard", "none", "The yard", "Green all year", "No mowing.", "In the summer sun it gets warmer than real grass. Water cools it down."),
    q("dogs", "none", "Dogs", "A run, or a corner for them", "It needs a base that drains.", "Then you rinse it, and the smell goes with the water."),
    q("play", "none", "A place to play", "Under a swing set", "Ask for a soft layer under it.", "It makes a fall softer."),
    q("golf", "none", "A putting green", "At home", "Short and dense.", "It is a different grass from the rest of the yard."),
  ] },
  movers: { strip: "movers-1", h: 187, h2: "What are you moving?", intro: "Tap it, and see what helps on the day.", items: [
    q("small", "none", "A studio or one bedroom", "Mostly boxes and a bed", "Pack the small things first.", "Tell us about stairs, elevators and where a truck can stop."),
    q("house", "none", "Two or three bedrooms", "And everything in the closets", "Start with the garage.", "It is always more than people think. A photo of it makes the estimate fit better."),
    q("large", "none", "Four bedrooms or more", "A whole house", "Show us every room.", "Photos are enough. That way nothing is forgotten on the day."),
    q("heavy", "none", "Only a few heavy things", "A piano, a safe, a sofa", "Measure the doors.", "And count the stairs. That is what we need to know."),
  ] },
  pest: { strip: "pest-3", h: 131, h2: "What did you see?", intro: "Tap it. We tell you what to do until we get there.", items: [
    q("ants", "mid", "Ants", "A line along the wall", "Don't spray them.", "Spray kills the ones you see, and the nest stays. Wipe the trail with soap and water."),
    q("roaches", "bad", "Roaches", "Even one in daylight", "There are more.", "Leave no food or water out at night, and have it looked at soon."),
    q("termites", "bad", "Termites", "Wings on the windowsill, mud lines on the wall", "Don't wait.", "They eat the wood from the inside. Keep a few of the wings to show us."),
    q("mice", "mid", "Mice", "Droppings, scratching at night", "Close the food away.", "A gap as wide as a dime is enough for them to get in."),
    q("wasps", "bad", "Wasps", "A nest near the door", "Stay away from it.", "Don't hose it down. Keep kids and pets inside."),
  ] },
  pool: { strip: "pool-1", h: 202, h2: "What does your pool look like?", intro: "Tap it. Some of it you can check yourself.", items: [
    q("green", "mid", "The water is green", "Algae", "Don't swim in it yet.", "Keep the pump running if it works, and send us a photo."),
    q("cloudy", "bad", "The water is cloudy", "You can't see the bottom", "Nobody goes in.", "If you can't see the drain, it is not safe. Often it is the filter."),
    q("level", "mid", "The water keeps going down", "More than half an inch a day", "It could be a leak.", "A little always dries up. More than that is worth a look."),
    q("pump", "bad", "The pump is loud or stopped", "Humming, rattling, nothing", "Turn it off.", "A pump that runs dry breaks."),
  ] },
  cleaning: { strip: "cleaning-2", h: 294, h2: "What kind of cleaning?", intro: "Tap the one that fits.", items: [
    q("regular", "none", "A regular clean", "Every week or two", "It keeps the house easy.", "Kitchen, bathrooms, floors and dust."),
    q("deep", "none", "A deep clean", "The first time, or after a long while", "Start with this one.", "Behind, under and on top: the places nobody gets to."),
    q("move", "none", "Moving in or out", "Empty rooms", "Book it for after the movers.", "Empty rooms are easier to get really clean."),
    q("build", "none", "After building work", "Fine dust on everything", "Wait until the workers are done.", "The dust needs a day to settle. Then one good clean gets it."),
  ] },
  garage: { strip: "garage-1", h: 130, h2: "What is the door doing?", intro: "Tap it. Some of it you can check yourself.", items: [
    q("spring", "bad", "A loud bang, and it won't open", "The spring broke", "Don't touch the spring.", "It is wound very tight. Don't use the opener either."),
    q("back", "mid", "It goes down and comes back up", "Look near the floor", "Wipe the two small sensors.", "Make sure nothing stands between them. If that is not it, call us."),
    q("crooked", "bad", "It hangs crooked", "One side is lower", "Stop using it.", "A cable may be off, and the door can fall."),
    q("loud", "none", "It is loud", "It squeaks and rattles", "Not urgent.", "Often it is worn rollers. Better to fix it before something breaks."),
  ] },
  tint: { strip: "tint-1", h: 195, h2: "What bothers you?", intro: "Tap it, and see which film helps.", items: [
    q("heat", "none", "It gets too hot", "Rooms on the sunny side", "Heat film.", "It keeps a good part of the heat outside, and you still see out."),
    q("glare", "none", "The sun is on the screen", "Offices and living rooms", "A darker film.", "It takes the glare away. We bring samples you can hold against the glass."),
    q("privacy", "none", "People can look in", "Ground floor, bathrooms, doors", "Mirror or frosted.", "Mirror film works by day. At night, with the light on, only frosted hides you."),
    q("fade", "none", "Floors and sofas fade", "Next to big windows", "Any good film helps.", "It stops most of the UV light. Fading gets slower, it does not stop."),
  ] },
  appliance: { strip: "appliance-1", h: 226, h2: "What is it doing?", intro: "Tap it. Some of it you can check yourself.", items: [
    q("fridge", "bad", "The fridge is warm", "The light is on, but it does not cool", "Keep the door closed.", "Food stays safe for about 4 hours. Make sure nothing blocks the vents inside."),
    q("washer", "mid", "The washer won't drain", "Water stays in the drum", "Turn it off.", "Often something small is stuck in the pump, like a sock or a coin."),
    q("dryer", "mid", "The dryer takes forever", "Two or three rounds", "Clean the vent.", "Lint in the hose behind it can catch fire. If it is clean, call us."),
    q("oven", "bad", "The oven does not heat", "Gas or electric", "Smell gas? Leave the house.", "Call the gas company from outside. No smell? Then it can wait for us."),
    q("old", "none", "It is more than 10 years old", "Is it worth fixing?", "Ask first.", "Find out what the repair costs before you decide."),
  ] },
};

type Own = { service?: string; install?: string; leave?: string[]; services?: Record<string, string>; h2?: string; intro?: string; items?: Partial<Ask>[] };
/** The questions of this trade, in the shape of the plumber's pipes. Null when there is nothing to ask. */
export function tradeAsk(trade: unknown, own: Own | undefined) {
  const t = typeof trade === "string" && Object.keys(TRADES).includes(trade) ? TRADES[trade] : null;
  const items: Partial<Ask>[] = own?.items?.length ? own.items : (t?.items ?? []).filter((i) => !own?.leave?.includes(i.key)), h2 = own?.h2 ?? t?.h2;
  if (!h2 || items.length < 2) return null;
  return {
    h2, intro: own?.intro ?? t?.intro ?? "Tap it.", service: own?.service ?? "", strip: t?.strip ? `/general-kit/${t.strip}.webp` : "", stripH: String(t?.h ?? 0), foot: "Not sure?", photoNote: "Photo attached.",
    items: items.map((i) => ({ key: "", tone: "none", look: "", verdict: "", text: "", ask: true, h: "150", ...i, img: i.img ? `/general-kit/${i.img}.webp` : "", service: own?.services?.[i.key ?? ""] || (i.install && own?.install) || (own?.service ?? ""), note: `${i.title}.` })),
  };
}

/**
 * "Text us a photo": the three steps as a chat on a phone (the owner: "use the 1 2 3 with the phone, that's very good").
 * `[headline, the customer's words, what we ask, their answer, label on the finished job, title of step 3]`; the data brings
 * `steps.done`, a finished job of their own, and may bring `steps.ask`, a real "before" of theirs, or its own words.
 */
const CHATS: Record<string, [string, string, string, string, string, string]> = {
  plumb: ["From photo to fixed", "It drips under the sink", "Close the valve under it. Does it still drip?", "No, it stopped", "Done.", "We fix it"],
  hvac: ["From photo to fixed", "There is ice on my AC", "Turn it off and let it thaw. How old is it?", "About 12 years", "Runs again.", "We fix it"],
  flooring: ["From photo to new floor", "What would a new floor in here cost?", "How big is the room, about?", "12 by 14 feet", "Done.", "We put it in"],
  siding: ["From photo to new siding", "Can you fix this, or is it time for new?", "Is it only this side?", "The back looks the same", "Done.", "We put it up"],
  gutters: ["From photo to dry walls", "My gutter looks like this", "We can help. One floor or two?", "One floor", "Done.", "We put it up"],
  epoxy: ["From photo to new floor", "Can this floor still look good?", "Yes. One car or two?", "Two", "Done.", "We coat it"],
  foundation: ["From photo to solid", "Is this crack a bad one?", "Could be. Do any doors stick?", "Yes, the back door", "Done.", "We fix it"],
  turf: ["From photo to green", "Can this be green all year?", "Yes. Do you have dogs?", "Two of them", "Done.", "We lay it"],
  movers: ["From photo to moved", "Can you move all of this?", "Yes. Are there stairs?", "Second floor", "All in.", "We move it"],
  pest: ["From photo to gone", "What do I do about these?", "Don't spray them. Where did you see them?", "In the kitchen", "Gone.", "We take care of it"],
  pool: ["From green to clear", "Can you save this?", "Yes. Does the pump still run?", "It does", "Clear again.", "We clean it"],
  cleaning: ["From photo to clean", "Can you help with this?", "Yes. How many bedrooms?", "Three, and two baths", "Clean.", "We clean it"],
  garage: ["From photo to fixed", "It hangs like this now", "Please don't open it. Is a car inside?", "Yes, mine", "Done.", "We fix it"],
  tint: ["From photo to shade", "The sun is too much in here", "Which way do the windows face?", "West", "Done.", "We put the film on"],
  appliance: ["From photo to fixed", "There is water under my washer", "Turn it off. How old is it?", "About 6 years", "Works again.", "We fix it"],
};
// a typical customer's photo for each trade, public/general-kit/ask-<trade>-1.webp: made once, the same on every site
const ASKS = Object.keys(CHATS);

type Pic = { file: string; alt?: string; width?: number; height?: number; label?: string };
type Steps = { call?: boolean; h2?: string; ask?: Pic; done?: Pic; chat?: Record<string, string>; one?: { title?: string; text?: string }; two?: { title?: string; text?: string }; three?: { title?: string; text?: string } };
/** The steps of a trade filled up with its chat. Steps as a phone call (`call`) and pages without a finished job stay as they are. */
export function tradeSteps(trade: unknown, steps: Steps | undefined, free: boolean) {
  const c = typeof trade === "string" && Object.keys(CHATS).includes(trade) ? CHATS[trade] : null;
  if (!steps || steps.call || !steps.done || !c) return steps;
  const pic = (x: Pic) => ({ alt: "", width: 900, height: 900, label: c[4], ...x });
  return {
    eyebrow: "How it works", h2: c[0], ...steps, done: pic(steps.done),
    ask: steps.ask ? pic(steps.ask) : ASKS.includes(trade as string) ? pic({ file: `/general-kit/ask-${trade}-1.webp`, alt: "A customer's photo", width: 720, height: 720 }) : null,
    chat: { ask: c[1], how: c[2], answer: c[3], price: free ? "Thanks. Here is your free estimate." : "Thanks. Here is what it would cost.", ...steps.chat },
    one: { title: "Send a photo", text: "Text it to us. One photo is enough.", ...steps.one },
    two: { title: free ? "Get a free estimate" : "Get an estimate", text: "We ask what we need to know, and you know the cost first.", ...steps.two },
    three: { title: c[5], text: "On the day we said, and we clean up after.", ...steps.three },
  };
}
