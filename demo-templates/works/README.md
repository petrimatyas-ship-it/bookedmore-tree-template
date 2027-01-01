# works: remodelers, fences and decks, concrete, junk removal, plumbing / septic / electric, and every other trade

One page with a kit for each trade (31 December 2026), generated once from `garden`, so it reads **the garden data**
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
- **plumb** was started over on 31 December 2026 (the owner: "straight to the point ... the checklist straight after the
  hero: this is shit, okay, this is our advice, call us"). No drawn or moving pictures anywhere:
  - **two kinds of plumbers, `urgent`** (the owner: "for those that their edge is that they are 24/7 ... those who don't,
    their main work is plumbing in houses, don't lean on it that much, but still have it"):
    `urgent: true` when they answer at any hour (their own site or Google says 24 hours): the number is the main button,
    it and the red dots beat, the list of problems stands straight after the hero, the steps are "You call. We come." on
    dark with reviews about nights and weekends, and the number again. `urgent: false` for work in houses: the free
    estimate is the main button, nothing beats, the steps are calm, and the list of problems comes after them;
  - in houses, "What pipes are in your house?" breaks the page between the photos and the steps: five real-looking pipes
    from edge to edge (`plumb-kit/pipe-<key>.webp`), tap one and read if it is fine, with the free estimate filled in. It
    comes by itself; `pipes { service, drains }` says which services the estimate picks (`drains` for cast iron),
    `pipes: false` leaves it out. The words are in `lib/works-look.ts`;
  - both are one white page with a few breaks, some of them dark (the owner: "make the background the same ... have a few
    breaks", "with some dark color"). In houses: the pipes on sand, "What's wrong?" on dark, the dark strip near the end.
    Emergency: "You call. We come." on dark and the dark strip;
  - a light, slim header with a small logo and the plain name (`images.darkLogo { file }`: a light version of a black logo for
    the dark footer);
  - the hero is one of their photos, whole, at work (a pump truck with a man rather than a parked pickup), then
    `hero.h1` "Call. We're on the way.", one line, and the number as the biggest button;
  - straight after it `mess { items[] { key, service } }`: "What's wrong?", our advice in numbered steps, call. `key`: `leak`,
    `toilet`, `sewage` (red, cannot wait), `drain`, `hot`, `yard`, `pump` (grey, with "Not urgent? Send it to us"). Only what
    this company fixes. The words are in `lib/works-look.ts`, the same for every plumber;
  - services are photo cards to swipe on a phone, a grid on a laptop (the plain list that opened was taken out on
    1 January 2027: "the services are not good"). Six cards look best, each with its own photo (16:10), one line and three
    `page.points`; `services.groups` only switches this page on, `services.items` is what shows. The form comes after them;
  - steps when `urgent`: `steps { h2, intro, call: true, items[3] { title, text, said, by } }`: you call, we come, we fix it,
    with real reviews about how fast they came; no `why`.
  - steps for everyone else, also on **general**: "Text us a photo", three steps as a chat on a phone (the owner: "use the
    1 2 3 with the phone, that's very good"). The words of each trade are in `lib/trades.ts`. You bring `steps { done { file,
    alt } }`: a finished job of theirs, upright crops best. `steps.ask { file, alt }`: only a real "before" of theirs (a green
    pool, a bare floor), then also `steps.chat { ask, how, answer }` to match it; without one the trade's own typical customer photo
    stands there (`general-kit/ask-<trade>-1.webp`, made once). A trade
    without words of its own needs `h2`, `chat { ask, how, answer, price }`, `one`, `two`, `three { title, text }` too.
    Companies that don't take texts: `steps.call: true` with calm words instead.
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
- **general** is every other trade (the owner: "for all other trades ... just customize one template"): the calm plumber's page
  (`urgent: false` above: hero, service cards, photos, the chat steps, about in "we"; no `yard`, no `mess`) with
  `trade`: `hvac`, `flooring`, `siding`, `gutters`, `epoxy`, `foundation`, `turf`, `movers`, `pest`, `pool`, `cleaning` (houses and offices), `garage` (garage doors), `tint`,
  `appliance`. The trade brings a picture that runs across the page and four or five questions with our advice
  (`lib/trades.ts`), each with the estimate filled in.
  - `ask { service, install?, leave? }`: which service the estimate picks (`install` for a new system or floor; `services { <key of the question>: <service> }` when they differ), and the `key`s
    of questions about things this company does not do, to leave out.
  - a trade that is not in the list: leave `trade` out and write your own `ask { h2, intro, service, items[4] { title, look,
    verdict, text, tone } }` (`tone`: `bad`, `mid`, `fine` or `none`). True, short advice, never a diagnosis or a price.
  - `colors` from their logo are a must here (`hi` dark enough for white letters): the page has no colour of its own.
  - `urgent: true` when they answer at any hour (HVAC, garage doors, locksmiths): the number first, as for plumbers.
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
`chucky-ducks-junk` (junk), `fair-air-hvac` (general, hvac; one for each other trade is named in the builder's table), `steady-flo-plumbing` (plumb, urgent),
`come-and-plumb-it-plumber` (plumb, in houses), `jaes-electric` (electric).
