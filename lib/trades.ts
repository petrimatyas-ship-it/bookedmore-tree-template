/**
 * The trades that share one page (kit `general` of demo-templates/works, 31 December 2026; the owner: "for all other trades
 * ... just customize one template"). Each brings a real-looking picture that runs across the page and a few questions with
 * our advice, the way the plumber has his pipes. The advice is the same for every company, so it is right; the data only says
 * which services the estimate picks, which questions do not fit (`ask.leave`), or brings its own (`ask.items`) for a trade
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
    q("oak", "none", "Hardwood", "Real wood", "It lasts for decades.", "It can be sanded and finished again. Keep it out of the bathroom.", true, true, "floor-oak-1"),
    q("vinyl", "none", "Luxury vinyl", "Looks like wood, handles water", "Good with kids and dogs.", "Spills stay on top and it is easy to clean. It cannot be sanded.", true, true, "floor-vinyl-1"),
    q("tile", "none", "Tile", "Kitchens and bathrooms", "The toughest one.", "Water does not hurt it. It is hard and cold under your feet.", true, true, "floor-tile-1"),
    q("carpet", "none", "Carpet", "Bedrooms and stairs", "Soft and quiet.", "Warm in the morning. Stains are harder to get out.", true, true, "floor-carpet-1"),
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
    q("heat", "none", "It gets too hot", "Rooms or cars in the sun", "Heat film.", "It keeps a good part of the heat outside, and you still see out."),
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

type Own = { service?: string; install?: string; leave?: string[]; h2?: string; intro?: string; items?: Partial<Ask>[] };
/** The questions of this trade, in the shape of the plumber's pipes. Null when there is nothing to ask. */
export function tradeAsk(trade: unknown, own: Own | undefined) {
  const t = typeof trade === "string" && Object.keys(TRADES).includes(trade) ? TRADES[trade] : null;
  const items: Partial<Ask>[] = own?.items?.length ? own.items : (t?.items ?? []).filter((i) => !own?.leave?.includes(i.key)), h2 = own?.h2 ?? t?.h2;
  if (!h2 || items.length < 2) return null;
  return {
    h2, intro: own?.intro ?? t?.intro ?? "Tap it.", service: own?.service ?? "", strip: t?.strip ? `/general-kit/${t.strip}.webp` : "", stripH: String(t?.h ?? 0), foot: "Not sure?", photoNote: "Photo attached.",
    items: items.map((i) => ({ key: "", tone: "none", look: "", verdict: "", text: "", ask: true, h: "150", ...i, img: i.img ? `/general-kit/${i.img}.webp` : "", service: (i.install && own?.install) || (own?.service ?? ""), note: `${i.title}.` })),
  };
}
