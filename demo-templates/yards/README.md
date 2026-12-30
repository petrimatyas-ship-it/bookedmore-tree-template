# Yards: landscapers, their work as the page

Their photos are the page, not decoration between boxes. Picked by the owner on 30 December 2026 ("something that shows off
their work, not too template", "make it landscapy"). Two looks from the same data, `look`:

- `photos`: forest green, one photo after the other, each filling the screen with a few big words on it.
- `magazine`: paper white, a big serif, photos laid out left and right like in a garden magazine.

Examples: `coreas-landscaping-photos`, `coreas-landscaping-magazine` (`GET /api/sites?slug=...&data=1`). The fields are those
of `handyman-photos` and `fresh-wash` (`papers`, `steps`, `intro`, `band`, `quote`...), with this on top:

**Look at every photo they have first** (`gather.mts` gets up to 50 from Google; add `=s0` to a photo's address for the full
size). Needs six good ones: clean beds, fresh mulch, stone, lawns, planting. Leave out flyers, leaves on the ground, tools.
Each photo once, except that the hero may be the same house from another side.

1. `images.heroMobile` (900 wide, upright, under 250 KB) and `images.hero` (1700 wide for `photos`, upright 1100 for
   `magazine`), both as `/f/<slug>/<file>`. `hero.h1a`, `h1b`: two short lines ("Come home / to this."), `lead` one line.
2. `jobs.items[{photo, title, text, service, alt, width, height, position?}]`: the yards, six (or five or three). `title` says
   what one sees ("Stone edges"), `text` one short line, only what is in the picture. "I want this too" puts that photo and
   its service into the form. After the third comes `say {text, name}`: one or two sentences of a real review.
3. `pair {title, before, after, beforeAlt, afterAlt, position?}`: a real before and after of the same yard. Look for one,
   landscapers often post both (tall grass, then mowed). None: leave it out.
4. `mulch {service, items[{key, label, photo, chip}]}`: "Pick your mulch", for everyone who does beds. One bed of **theirs**
   in four colours: take a photo with a big mulched area, then `node scripts/site-kit/draw.mjs <out> "only the mulch in the bed
   is a different colour: ... Change nothing else at all: same plants, same grass, same camera, same light." edit <photo>`
   for the others (black, dark brown, brick red, light tan wood chips). Lay them next to each other and check that only the
   mulch changed. `chip` is a small cut of each mulch (160 x 138). No mulch in their services: leave it out.
5. `services.items[]` as rows that open (`photo` where one fits), `steps` (three), `intro`, `papers` (what stands behind
   them, see `fresh-wash`), `reviews`, `area` with its map, `faq`, `band.photo` (a wide lawn or yard) and the form.

`colors.cta` is the bright colour of their logo, `colors.navy` a deep green (or their dark colour). The logo stands free.
