# works: remodelers, fences and decks, concrete, junk removal, plumbing / septic / electric

One page with five kits (31 December 2026), generated once from `garden`, so it reads **the garden data**
(`demo-templates/garden/README.md`; no `mulch`, no `look`) plus:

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
- **plumb** has no house (the owner: "you call a plumber when something is shit, not for fancy"; urgency is what counts).
  The hero says one thing, the number is right under it: `hero.h1` "Call us." / `mark` "We're on it.", `hero.trust[]
  { icon: "check", text }` three short true facts (24/7, Licensed, Flat rate). `mess { items[] { key, service } }` instead
  of `yard`: they pick what is wrong, see the real mess with the water running, tick off what to do until the plumber
  comes (the valve in the picture ticks its step and stops the water), and the number is under it. `key`: `burst`,
  `toilet`, `drain`, `heater`, `septic`, only what this company fixes, at least two, the most common first. Words and
  advice are in `lib/works-look.ts`, the same for every plumber. Pictures `plumb-kit/mess-<key>.webp`, `-off.webp` (the
  same with the water off) and `-map` (where it flows); `plumb-kit/mess-1.js` makes it run.
  The steps are a phone call, not a texted photo: `steps { h2, call: true, who, items[3] { title, text, by, photo } }`,
  the first one without a photo (it shows the call), the second best with a real review about how fast they came.
- **remodel** has no house either: `room` is a new kitchen in four styles, and the same for a bathroom; a tap changes the
  picture and the style goes into the notes of the estimate. `room { h2, intro, tabs, service, rooms[] { rk, name, service,
  styles[] { label, alt, photo, chip } } }`, pictures `remodel-kit/room-<kitchen|bath>-<green|white|wood|dark>` (and `-s` for
  the small ones): copy the block from `a-1-construction-house`. Only kitchens or only bathrooms: one entry in `rooms`, no
  `tabs`. The intro says that it is an example; their own jobs are in the gallery. No old room, no line to slide (the owner:
  "it makes it buggy"). No `steps`: nobody gets a remodel quote from a photo, the estimate is a visit.
  The hero is clean: their best room untouched (`images.hero` and `heroMobile` the same wide photo, about 3:2, 1400 or more),
  the words on a light panel under it, or beside it on a laptop.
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
