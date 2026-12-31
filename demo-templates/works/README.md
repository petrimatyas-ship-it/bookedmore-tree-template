# works: remodelers, fences and decks, concrete, junk removal, plumbing / septic / electric

One page with five kits (31 December 2026), generated once from `garden`, so it reads **the garden data**
(`demo-templates/garden/README.md`; no `mulch`, no `look`) plus:

- `about.paras` speak as the business: "we", "our" (or "I" for one man), never "they".
- `kit`: `remodel`, `fence`, `concrete`, `junk`, `plumb` (plumbing and septic) or `electric` (the plumber's house with
  its own edge; the light runs along the wires instead of the water). It sets everything a trade needs of its own: the material
  the second line of the headline stands on (marble, cedar boards, cast concrete, torn cardboard, riveted steel), the
  type, the colours, the icons and the cut-open scene. Pictures in `public/<kit>-kit/`, settings in `lib/works-look.ts`.
- `colors`: only to bring the page closer to their logo (`hi` the buttons, `accD` the dark parts, `acc` links on light,
  `cream` the page). Without it the kit's own colours are used.
- `hero.mark`: up to about 14 letters, it does not wrap.
- `yard.items[] { key, title, text, service, pic }`: a label for **what this company really does**, from their own list.
  5 to 9 of them; look at it at 360px, no two labels on top of each other. The places:

  | kit | `key` | `pic` |
  | --- | --- | --- |
  | remodel | kitchen island bath shower bedroom addition living fireplace dining floors stairs trim vault roof windows basement bar laundry doors paint lighting foundation chimney | kitchen bath shower floor addition basement deck paint window door roof fireplace garage foundation |
  | fence | cedar vinyl ranch iron gate deck stairs pergola railing posts repair shed firepit wall lights patio | cedar vinyl picket iron chain ranch gate deck pergola stairs post repair |
  | concrete | driveway extension steps walkway patio firepit wall sidewalk curb slab base foundation garage repair pad brick | driveway patio steps sidewalk slab stamped wall truck trowel firepit foundation repair |
  | junk | furniture appliances boxes hottub swing shed branches (the television goes with the furniture) | sofa mattress fridge washer tv boxes hottub shed branches bags garage truck |
  | plumb | faucet sink shower toilet vanity heater furnace panel pipes leak repipe drain septic pumping drainfield sewer charger light outlets wiring vent gas | faucet toilet shower heater drain septic pump panel outlet light charger generator |

- **junk**: a tap makes the thing disappear and puts it on the list for the estimate. `yard.hint`, `yard.note` (the box
  under it, before the first tap) and `yard.service`; the items need no `text`. The layers that hide things are part of
  the kit (`off-*.webp`).
  Its services are a wall instead of the swiping cards (the owner wanted another look): all photos at once, names on torn
  cardboard, a tap marks what has to go and the button counts them. Six services look best, each with its own clear photo.
- **plumb** has no house (the owner: "you call a plumber when something is shit, not for fancy"). Straight to the point:
  - the hero is their truck, `hero.h1` "Call us." / `mark` "We're on it.", one short `lead` and the number as a big button.
    No `alert`, no `trust`, nothing else;
  - straight after it `mess { items[] { key, service } }`: what is wrong, our advice, call. A list of plain problems; the
    open one shows the mess with the water running (small), three things to tick off until the plumber comes, and the
    number. The valve in the picture ticks its step and stops the water. `key`: `burst`, `toilet`, `drain`, `heater`,
    `septic` (red dot, cannot wait), `clog`, `cold` (grey, no picture); only what this company fixes, the most common
    first. Words and advice are in `lib/works-look.ts`, the same for every plumber. Pictures `plumb-kit/mess-<key>.webp`,
    `-off.webp` (the same with the water off) and `-map` (where it flows); `plumb-kit/mess-1.js` makes it run;
  - the steps are a phone call, not a texted photo: `steps { h2, call: true, who, items[3] { title, text, by, photo } }`,
    the first one without a photo (it shows the call), the second best with a real review about how fast they came.
- **remodel** is a page to research on, not to order from (the owner: "people look at the site and research more, they
  usually do not know what's up, so appointments"). No drawings or icons anywhere, no form under the hero, no "free
  estimate". What it has, in this order:
  - the hero is their best photo as big as the screen allows, with only the town on it (`hero.kicker`); one short line in
    `hero.lead` (about 38 letters), so the photo gets the room (`images.hero` and `heroMobile` the same 3:2 file);
  - `strip[] { photo { file, alt, width, height, caption } }`: 6 to 8 of their good wide photos that go round by themselves;
  - `projects { h2, intro, items[] { kind, title, text, count, said, by, photos[] } }`: 4 to 6 projects, the best kitchen
    first, each with all its photos; only put photos together that clearly show the same job;
  - `services` with `plain: true` and one line in `short`, no `pic`;
  - `room`: a new kitchen or bathroom in four styles (made pictures, the intro says it is an example; copy the block from
    `a-1-construction-house`);
  - `goes { h2, intro, items[5] { title, text, photos[], said, by } }`: how a project goes, from the visit to the keys, with
    their real building photos and reviews; no `steps`;
  - `quote { visit: true, label: "Book a visit", ... }` and `hero.cta` "Book a free visit": one contact form at the end and in the
    sheet, three short steps: what they think about, when to come by (a tap goes on), name, phone and email (optional). Only call the visit free when they say so; the times in
    `quote.when` must fit their opening hours.
- **plumb**: the phone number is the main button in the hero, the free estimate comes second. `alert { text, cta }` is
  the strip on top: only say 24/7 when they really answer day and night. For a septic company use the lower half.
- **electric**: `key` panel, outlets, charger, light, wiring (also heater, furnace, shower, sink); `pic` panel, outlet, light,
  wire, charger, generator. The number first, like `plumb`.
- `quote.free: false` when they do not offer free estimates: every button then says "Estimate" (and `hero.cta` "Get an
  estimate").

The scenes move (`works-kit/alive-1.js`, loaded when the picture comes near): fires, leaves, water through the pipes, the
television and the washing machine. Nothing to set. `works-kit/map-<kit>` says what moves: red the wind, green the fire (on
`plumb`: how far along the pipe), blue the pipes. A changed scene needs a new map, and new names for both.

Photos: their own for the hero, the services and the gallery, in the same sizes as `garden`. A service without a photo of
theirs leaves `photo` out and shows the kit's own edge picture. Say "free estimate", never "price". Pictures in the kits
are kept a year by browsers: a changed one needs a new name.

Examples: `a-1-construction-house` (remodel), `brothers-fences-yard` (fence), `jr-concrete-driveway` (concrete),
`chucky-ducks-junk` (junk), `steady-flo-plumbing` (plumb), `jaes-electric` (electric).
