# garden: landscapers

The old `landscaping` page grown up (31 December 2026, the owner: "based on the old template, just better"): its serif
letters, warm paper colour and big photos stayed; the hero, the services, the steps and the icons are new. Generated once
from the `trees` page, so it reads **the trees data** (`demo-templates/trees/README.md`) with these differences:

- `hero.h1` + `hero.mark`: two short lines, `mark` stands on a limestone slab (up to about 14 letters, it does not wrap).
- `images.heroMobile` (about 1080 x 1900): one of their yards with sky or trees on top, the house or the bed in the upper
  half and grass below, because the words stand on the lower half. `images.hero`: the same or another one, about 1600 wide.
- `services.items[].photo` fills the whole card with the words over its lower half: keep what matters in the upper half.
  A card without a photo shows the plant border. `pic` (also in `quote.services[]`): `mow`, `trim`, `mulch`, `plant`,
  `patio`, `wall`, `sod`, `water`, `light`, `flowers`, `rake`, `bed`, `snow`, `gutter`, `wash`, `drain`.
- `materials { h2, intro, alt, done, layers[4] { n, title, text, service } }`: a tired front yard (a made picture, the
  same for every site) that gets better with every tap: 1 the wild hedge, 2 the weedy bed, 3 the patchy lawn, 4 the pile of
  branches, always in this order. `done` is the line once all four are fixed. Leave the section out for a company that
  does not do upkeep (only patios and walls, for example).
- `steps.ask` and `steps.done`: best the same yard of theirs before and after; `done.label` stands on a small slab.
- `colors.cream` is the page (a warm paper colour), `accD` the header, the quote box and the yard section, `hi` the buttons.
- `brand`: always (`lib/brand-name.ts`), next to their own logo, whole.

Example: `coreas-landscaping-new`. Pictures of the page itself: `public/garden-kit/` (kept a year by browsers: a changed
picture needs a new name).
