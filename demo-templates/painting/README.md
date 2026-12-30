# Painting template

The painters' page: a soft tinted page with white sections, charcoal
headings in a heavy geometric sans (Plus Jakarta Sans), one strong colour for the
buttons and the highlighted words, round pills and 16px corners. Modelled
on the kind of site painting companies like (Texas Professional Painting),
mixed with the pressure-washing page's machinery, so it reads **the same
data as `pressure-washing`** and every site-kit script works unchanged.

Every section sits on the same tint; the cards are white. Top to bottom on
the home page: a white header bar; their photo behind
the headline under a dark wash (`images.hero`, `images.heroMobile` on
phones), its second half in a coloured block that runs off the left edge,
the lead and the buttons beside it (without a photo of theirs: the words on
the tint); the quick estimate card over the hero's bottom edge; under it a
strip of their wide (landscape) gallery photos to scroll, running off the
right edge, when they have three or more (`gallery.wide`, computed in
`scripts/site-pages.mjs`; upright photos stay out of the strip); the services
as rows that open one at a time (icon, title, text, points, the buttons),
with the open service's photo in a panel beside them on desktop and inside
the row on phones; their work (the same grid as pressure-washing, "See all
our work" to the gallery page); how it works as three dark cards standing in
a row, each with its number cut in 3D in their colour, rising into place as
they scroll in; about: their photo with a customer's words over its bottom edge
(`intro.review`) and the "5.0 stars on Google" badge in its corner, the
story, the checks; the first six Google reviews as the pressure-washing
cards (the reviews page shows them all); a dark band; the service area with the real map and
hours; the FAQ; the estimate form with the call, text and assistant cards;
a light footer. The menu, the footer and each row's "Learn more" open the
full site's other pages as locked, or the real pages with `pages: true`.

Stored sites use it with `template: "painting"` (`POST /api/sites`,
rendered by `lib/detailing-page.ts`).

Data: everything in `demo-templates/pressure-washing/README.md`, with these
differences:

- `hero { kicker, h1a, h1b, lead }`: `h1b` is the words in the coloured
  block, so keep it to two or three words ("freshly painted.", "Top rated");
  optional `hero.h1c`, a third line after the block ("Painters").
- `colors { blue, blueD, sky, cta, ctaD, navy?, navyD?, heroAccent? }`: `cta`
  is the one colour that matters here (buttons, the block, icons, stars);
  `blue` is kept for data that moves between templates. The page tint and
  the pale fills are mixed from `cta` automatically. `navy` replaces the
  charcoal of the headings and the band; `heroAccent` the block's colour.
- `why { eyebrow, h2a, h2b, intro?, items[{ icon, title, text }], stats?[{ n, label }] }`
  (optional): a tile grid after the about block on the home and about pages and
  on the reviews page, with a dark numbers strip under it. `icon` is one of the
  template's symbols without `i-` (check, clock, shield, star, award, spark,
  target, user, brush, roller, bucket, pin, chat, clip, house).
- Whole sites: a standard page (about, services, reviews, service-areas, faq)
  takes its own sections as `extraPages` do, under `pageHeads[key]`: `top[]`
  renders first, `sections[]` after the about block (before the why tiles) and
  `after[]` after the reviews. Every section takes `paras[]`; a section may also
  carry `cards[{ icon?, title, text }]` (a tile grid) and `pull { text, name }`
  (a pull quote). Area pages' sections take the same.
- optional `badges { eyebrow, h2a, h2b, intro?, items[{ file, alt, caption, width, height }] }`:
  their memberships, certifications and platform badges (only ones they show
  themselves), as logo tiles on the home page after the reviews.
- `images.hero` and `images.heroMobile` as on pressure-washing. `images.about`
  is the about photo and the services panel's fallback picture;
  `images.about2` is not used. `images.about.full: true` shows the about photo
  whole (its own shape) instead of cropped square.
- optional `services.panel { file, alt, caption }`: the picture in the
  panel beside the service rows when no row is open with a photo of its
  own (default `images.about`). Rows with `items[].photo` swap it in.
- optional `services.items[].tag`: a short line under the title in the
  closed row ("Walls, ceilings, trim and doors").
- optional `intro.label`: a floating card at the top of the about photo
  ("At your home within a week"); a fact from their reviews or site, never
  invented. Usually left out: the review card over the photo's bottom edge
  (`intro.review`) and the "stars on Google" badge are already there.
- optional `steps.items[].icon`: the icon in each step's corner (default:
  chat, clipboard, roller).
- The defaults for a trade that does not paint: `quote.ask` ("What needs
  painting?"), `quote.textHint` ("Send a photo of the room or the house"),
  `quote.placeholder`, `reviews.ask` ("Happy with your new paint?").
- `intro.checks`: three, in the about section.

Their own photos only, never stock. Icons for the rows: `brush`, `roller`,
`bucket`, `wall`, plus the pressure-washing sprite (`house`, `roof`,
`fence`, `window`, `spark`, `target`, `drop`, `truck`, `gutter`).

First site: CH Bross Painting (`/ch-bross-painting`).

## The magazine look (`look: "magazine"`)

The same page and data with another face, so two painters do not get the same
site: white, quiet, a serif (Fraunces), thin lines, no cards. Everything is
under `body.mag`; a site without `look` is not touched by it. **It is not
handed out by itself: use it when the owner asks for it.** Example:
`ch-bross-painting-new`.

- The hero photo fills a phone's first screen with the words on it and the small
  Google pill (`rating.label`, "5 stars"; without it the score). Give
  `images.heroMobile` a good upright photo; keep `hero.h1b` short enough for one
  line ("freshly painted.") and `hero.lead` under 32 characters.
- `jobs { h2, intro, items[{ name, hex, ink, file, alt, caption, position }] }`:
  five or six colours from their own job photos, one photo each. A tap on a
  colour turns the whole section that colour and shows the job. `hex` is read
  from the photo (the middle of the painted surface, a touch cleaner), `ink` is
  `#ffffff` on a dark colour and `#1d1b18` on a light one, `name` is a plain
  description ("Sage green"), never a paint brand's name for it, `caption` what
  was painted. Different colours next to each other. It replaces the photo strip
  and the gallery on the home page, so use photos the services do not use.
- `room { h2, intro, items[4]{ title, text } }`: one room before, covered and
  repaired, being painted, done. The four pictures are the template's own, made
  from one camera spot, the same for every painter (`/f/paint-kit/`). It replaces
  the three steps. Only say what they really do.
- The home page has no dark call band.
