# Painting template

The painters' page: a soft tinted page with white sections, charcoal
headings in a heavy geometric sans (Figtree), one strong colour for the
buttons and the highlighted words, round pills and 16px corners. Modelled
on the kind of site painting companies like (Texas Professional Painting),
mixed with the pressure-washing page's machinery, so it reads **the same
data as `pressure-washing`** and every site-kit script works unchanged.

Top to bottom on the home page: a white pill header floating on the tint;
the headline with its second half in a coloured block that runs off the
left edge, the lead and the buttons beside it, and under them a strip of
their photos to scroll (`gallery.photos`; without a gallery, `images.hero`
as one wide picture); the quick estimate card over the seam; the services
as rows that open one at a time (icon, title, text, points, the buttons),
with the open service's photo in a panel beside them on desktop and inside
the row on phones; their work (the same grid as pressure-washing, "See all
our work" to the gallery page); how it works as three tinted cards with
numbered circles; about: their photo with a floating label card and the
"5.0 stars on Google" badge, the story, the checks, a quote from a review;
the Google reviews as centred cards and a trust strip (the three
`intro.checks`); a dark band; the service area with the real map and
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
- `images.hero` is only shown when there is no gallery; `images.heroMobile`
  is not used. `images.about` is the about photo and the services panel's
  fallback picture; `images.about2` is not used.
- optional `services.panel { file, alt, caption }`: the picture in the
  panel beside the service rows when no row is open with a photo of its
  own (default `images.about`). Rows with `items[].photo` swap it in.
- optional `services.items[].tag`: a short line under the title in the
  closed row ("Walls, ceilings, trim and doors").
- optional `intro.label`: the floating card on the about photo ("Floors and
  furniture covered", "At your home within a week"); a fact from their
  reviews or site, never invented. The badge under the photo is
  `rating.score` + "stars on Google".
- The defaults for a trade that does not paint: `quote.ask` ("What needs
  painting?"), `quote.textHint` ("Send a photo of the room or the house"),
  `quote.placeholder`, `reviews.ask` ("Happy with your new paint?").
- `intro.checks`: exactly three, they are also the trust strip under the
  reviews.

Their own photos only, never stock. Icons for the rows: `brush`, `roller`,
`bucket`, `wall`, plus the pressure-washing sprite (`house`, `roof`,
`fence`, `window`, `spark`, `target`, `drop`, `truck`, `gutter`).

First site: CH Bross Painting (`/ch-bross-painting`).
