# garden: landscapers

The old `landscaping` page grown up (31 December 2026, the owner: "based on the old template, just better"): its serif
letters, warm paper colour and big photos stayed; the hero, the services, the steps and the icons are new. Generated once
from the `trees` page, so it reads **the trees data** (`demo-templates/trees/README.md`) with these differences:

- `hero.h1` + `hero.mark`: two short lines, `mark` stands on a limestone slab (up to about 14 letters, it does not wrap).
- `images.heroMobile` (about 1080 x 1900): one of their yards with sky or trees on top, the house or the bed in the upper
  half and grass below, because the words stand on the lower half. `images.hero`: the same or another one, about 1600 wide.
- `services.items[].photo` fills the card: a tap on it (the arrow says so) opens the service's page, the small "Free estimate"
  under the title opens the form in a sheet right there. Take the best photo of each service, about 900 x 1100, with the
  subject in the upper two thirds; `title` up to about 16 letters. **Landscaping first**: beds, planting, patios before
  mowing, and a hero with plants, stone or a bed in it, not only a lawn (the owner: "it feels lawn, but it's a landscape
  company"). A card without a photo shows the plant
  border. `pic` (also in `quote.services[]` and `yard.items[]`): `mow`, `trim`, `mulch`, `plant`, `patio`, `wall`,
  `sod`, `water`, `light`, `flowers`, `rake`, `bed`, `snow`, `gutter`, `wash`, `drain`.
- `yard { h2, intro, items[] { key, title, text, service, pic } }`: one picture of a whole landscaped garden, cut open like
  the handyman's house (`garden-kit/garden.webp`, the same for every site; the owner: "customizable, only those have a
  label that is available"). **Only what this company really does**, from their own list of services: `key` says where the
  label stands: `hedge`, `fence`, `pergola`, `firepit`, `patio`, `pots`, `steps`, `flowers`, `wall`, `pond`, `lawn`, `beds`,
  `tree`, `mulch`, `plants`, `sprinkler`, `path`, `lights`, `boulders`, `soil`, `irrigation`, `drain`, `edging`
  (`lib/garden-look.ts`). `title` is their word for it, up to about 14 letters ("Lawn mowing", "New lawn", "Walks washed");
  `text` one plain line; `service` is what "Free estimate" picks. 5 to 14 items; look at it at 360px: no two labels on
  top of each other. Fewer than four: leave `yard` out.
  The picture moves (`garden-kit/alive-1.js`, loaded when it comes near): wind in the plants, waterfall, pond, fire,
  sprinkler, bulbs, clouds, drawn live over `garden.webp`, so there is no loop to see and no video to load. Nothing to set.
  `alive-map.webp` says what the wind moves (red), falls (green) and ripples (blue); `alive-off.webp` holds the two spots
  with the sprinkler and the fire off. A changed picture needs new ones of all three, and new names.
- `mulch { h2, intro, service, items[] { label, photo, chip, alt } }`: one bed of theirs in four colours, the first one
  their real photo (`draw.mjs ... edit` for the others), the chips `chip-*.webp` of the Coreas site. For companies that
  do mulch and have a good bed photo; optional, after the garden.
- `steps.ask` and `steps.done`: best the same yard of theirs before and after; `done.label` stands on a small slab.
- `colors.cream` is the page (a warm paper colour), `accD` the header, the quote box and the yard section, `hi` the buttons.
- `brand`: always (`lib/brand-name.ts`), next to their own logo, whole.

## Two looks

New landscapers get **stone** (the owner's choice, 31 December 2026); gold only when he asks for it.

- **stone** (no `look`): the headline on a limestone slab, dark green, the quote box right after the hero, plants growing
  out of the garden section. `coreas-landscaping-new`.
- **`look: "gold"`**: the landscaping page of November, better: `alert { text: town, cta: phone }` as the gold bar on top,
  the header with its glass menu on a photo that fills the first screen, centred serif words (`hero.kicker` "Welcome to
  ..."), `stats[3] { big, label, star? }` on a white card over the photo's edge (no `hero.stars` then), outlined tags,
  cream sections, the gold form at the end (no `quote.top`). `images.hero` about 2000 x 1200 with what matters in the
  upper third, `heroMobile` about 1080 x 1600 the same way. Colours: `acc` #a06f2b, `accD` #1c1a14, `cream` #f6f1e9,
  `hi` #e0ac5e. `coreas-landscaping-gold`.

Pictures of the page itself: `public/garden-kit/` (kept a year by browsers: a changed
picture needs a new name).
