# garden: landscapers

The old `landscaping` page grown up (31 December 2026, the owner: "based on the old template, just better"): its serif
letters, warm paper colour and big photos stayed; the hero, the services, the steps and the icons are new. Generated once
from the `trees` page, so it reads **the trees data** (`demo-templates/trees/README.md`) with these differences:

- `hero.h1` + `hero.mark`: two short lines, `mark` stands on a limestone slab (up to about 14 letters, it does not wrap).
- `images.heroMobile` (about 1080 x 1900): one of their yards with sky or trees on top, the house or the bed in the upper
  half and grass below, because the words stand on the lower half. `images.hero`: the same or another one, about 1600 wide.
- `services.items[].photo`: the photo **is** the button (an arrow in the corner says so; it opens the service's page, or
  the form when the site has no pages), so take the best photo of each service, about 900 x 1100, with the subject in the
  upper two thirds. Under it only `title` and `short` (up to about 24 letters). A card without a photo shows the plant
  border. `pic` (also in `quote.services[]` and `materials.layers[]`): `mow`, `trim`, `mulch`, `plant`, `patio`, `wall`,
  `sod`, `water`, `light`, `flowers`, `rake`, `bed`, `snow`, `gutter`, `wash`, `drain`.
- `materials { h2, intro, alt, done, layers[] { n, title, text, service, pic } }`: a tired front yard (a made picture, the
  same for every site) that gets better with every tap. **Only the spots they really do**, in the order you want them
  listed: `n` 1 the wild hedge, 2 the empty bed (planting), 3 weeds round the tree (mulch), 4 the patchy lawn, 5 the pile
  of leaves and branches, 6 the full gutters, 7 the cracked walk (new pavers). A spot left out is shown finished.
- `mulch { h2, intro, service, items[] { label, photo, chip, alt } }`: one bed of theirs in four colours, the first one
  their real photo (`draw.mjs ... edit` for the others), the chips `chip-*.webp` of the Coreas site. For companies that
  do mulch and have a good bed photo; it takes the place of `materials`.
- `steps.ask` and `steps.done`: best the same yard of theirs before and after; `done.label` stands on a small slab.
- `colors.cream` is the page (a warm paper colour), `accD` the header, the quote box and the yard section, `hi` the buttons.
- `brand`: always (`lib/brand-name.ts`), next to their own logo, whole.

## Two looks

- **stone** (no `look`): the headline on a limestone slab, dark green, the yard to tap. `coreas-landscaping-new`.
- **`look: "gold"`**: the old page itself, better: its gold, its serif, the header lying on a photo that fills the whole
  first screen, the words centred low on it, pill buttons, `mulch` instead of `materials`. `images.hero` about 2000 x 1200
  with what matters in the upper third, `heroMobile` about 1080 x 1600 the same way. Colours: `acc` #9a6a26, `accD`
  #1c1a14, `cream` #f6f1e9, `hi` #e0ac5e. `hero.mark` up to about 15 letters. `coreas-landscaping-gold`.

Pictures of the page itself: `public/garden-kit/` (kept a year by browsers: a changed
picture needs a new name).
