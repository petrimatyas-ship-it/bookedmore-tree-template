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

## The brush look (`look: "brush"`)

The same page and the same data in other clothes, so the next painter does not
think they got somebody else's site. The owner likes the first look (True
Glaze, CH Bross) a lot, so this one stays close to it: the dark photo hero with
the words on their colour, services as rows, the gallery, round corners and
pills. What people recognize is different: tall narrow capitals (Barlow
Condensed), a real brush stroke of paint behind `hero.h1b` instead of the block,
the photo with the words, "Get a free estimate" beside "Call us" and "View our work" under them in
the middle (left on wide screens), the form lying over the photo's bottom so its top shows on a phone's
first screen (the photo itself stays full height)
(on the hero's right side on wide screens), one cream background from the hero to the
footer with white, thin-lined cards (never alternating grey, cream and white bands: the owner's
rule), the three steps as pictures, the gallery's big photo on the other side.
The paint in the design breaks up the cream twice: the strip after their work is
rolled on in their colour and the reviews sit on charcoal, both with dry-brush edges; the
strip runs down to a pencil-drawn roller (`/f/paint-kit/roller*.webp`,
the template's own); the hero's photo ends in the same brushed edge. No data for it.
New painters get the two looks in turn: leave `look` out and the save hands out the
next (`lib/paint-look.ts`; the answer names it). A site keeps the look it has; `"first"` or
`"brush"` asks for one. The brush look needs a short `h1b` and three steps, so write every
painter's data to fit both; one that does not fit gets the first look. The steps' title is
rolled on too, with the roller at its end: keep `steps.h2b` to 12 letters ("three steps.").
Everything is under `body.br`; a site without `look` is not touched by it.
Example: `ch-bross-painting-new`. Its own fields:

- `hero.h1b` stays on one line on a phone: 16 letters at most ("freshly painted.").
- The form is roofing's three taps, under the hero and again at the page's end: what
  needs painting (`quote.ask`, `quote.services`), the ZIP (`quote.zip`, an example of
  theirs), then name, phone, email and photos.
- `steps.items`: three, each with a picture (the template's own, `/f/paint-kit/`,
  the same for every painter): a phone photographing an old wall, writing the
  estimate next to a colour fan, a painter rolling the wall. The pictures tell it,
  so `title` is two to four words ("Show us the room", "Get a clear price", "We prep
  and paint") and `text` one short line. They are pencil drawings with one watercolour
  wash in the site's own colour (`colors.cta`): the wall on the phone, a few chips of
  the fan, the wet wall (`lib/paint-look.ts`). `colors.second` (the other colour of
  their logo, bright enough to see next to the first) adds a second wash in small
  amounts: the sofa, some chips, the painter's tape. It shows in the drawings only;
  the rest of the page keeps the one colour. Leave it out for a logo of one colour. The owner chose them over photographs;
  `steps.drawn: false` gives those.
  `more` (one to three short sentences, only what they say themselves) makes a step
  tappable: its number, picture or title opens a bubble with it and a link (a text
  message, the form, the gallery). Leave it out and the step is plain.
- `badges { items[{ file, alt, width, height, caption, href? }] }`: a row of **logos**
  right after the reviews, the widest first, two to five words under each. **Look
  for these on every painter**: state license or registration, lead-safe (EPA RRP),
  memberships, the paint they use (their posts often name it), Google with the
  score. Logos, not text: the owner wants to see them. Only what they say
  themselves or a public register shows; a paint brand's logo says "The paint we
  use", never that they are certified or approved by it unless they are.

On the first look the same goes in `badges` with its heading fields.
