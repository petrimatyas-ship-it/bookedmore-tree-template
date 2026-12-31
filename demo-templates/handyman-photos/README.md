# handyman-photos

For a handyman who **has** good photos of jobs: eight or more, sharp, clearly theirs. The photos are
the menu: people tap a job, see it big, and take it into the form as "like this one". A handyman
without photos gets `handyman` (the open house) instead.

Black like a work shirt, white, one loud colour of the business. The other pages (services, gallery,
about, reviews, areas, FAQ, contact) are the shared ones and take the same data as `handyman`.

## The home page, top to bottom

1. **Hero** `hero.kicker`, `h1a` + `h1b` (three words is best, with the owner's name: "Paul's on it."),
   `lead` (one plain sentence, never about prices or estimates: the button says that). `images.heroMobile` (about 1.14:1) and `images.hero` (laptop, right half). `heroMobile.position` moves the crop.
   Use their best finished job in daylight, whole and sharp. Never a photo of the person: the
   owner finds that weird on a hero, however good it is. Keep that job off the wall (`hidden: true`).
   The rating shows from 4.7 up.
2. **The wall** `jobs: {title, intro, first, items}`; each item `{id, title, text, service, tag, photo,
   alt, width, height}`. `service` is a `services.items[].value`: a tapped photo ticks it in the form.
   `tag` makes the filters (three or four short words; none when all are the same). `first` (8) is how
   many a phone shows before "Show all". Titles in two to four words, texts say only what the photo
   shows. `hidden: true` keeps a job off the wall (the hero's).
3. **Services**: the title is just "Services" (`h2a: "Services"`, `h2b: ""`), rows that open under one heading per
   `group`: "Inside" and "Outside" for most. `services.items[]`: `{value, title, group, sub, short, tool, text,
   points, asks, photo, photoAlt, position, belt, said: {text, name}}`. `title` in one to three plain words, `sub` the
   three or four things in it ("Drywall, doors, blinds, locks"), so nobody has to open a row to get it. Items of
   one group stand together. `short` is the name on the leather and in the form. `belt: false` keeps a service
   off the tool belt (more than eight do not fit). `said` is a customer's own words from Google.
4. **How it goes**, along a tape measure in their colour: `steps.items[]` (three): `{title, text, said}`.
   `said` is one short sentence of a real
   Google review that gave five stars. It sits small under the step: the step is what people read, the review
   only backs it up.
5. **The tool belt**, the thing to play with: a leather roll with a real tool per service and a marker arrow
   ("Try it out", gone after the first tap) above the tools. The first tool is up from the start. What it is for
   stands **below** the leather (the owner tried a bubble above the tools and took it back): the name, up to three
   concrete jobs (`asks`, else `points`) and "Free estimate", which opens the form with that job ticked. A tap
   scrolls down just far enough to see it. `belt: {title, hint}` ("Paul brings the tools."). `tool` is
   one of `hammer`, `saw`, `drill`, `level`, `wrench`, `brush`, `shears`, `screwdriver`; left out,
   `lib/handy-photos.ts` picks it from the title. Five to eight services. The tools are shared, in
   `/f/handyman-kit/belt-*.webp`.
6. **About**, **reviews**, **area**, **FAQ**, then the closing picture `band: {title, text, photo}` right above
   the **form**. `photo` only when they have a really good, bright one that is on the page nowhere else; left
   out, the shared one is used (`/f/handyman-kit/band*.webp`: a blank list, a pencil and tools on a bench).
   `text` is one short line, no prices.

The gallery page needs `gallery.photos` and `gallery.more` (`[]` when there are no others).

The picked photos reach the owner in the lead's notes ("Like your photos: Steps with a roof").

## Rules

- Only the business's own photos. A handyman's Google listing usually has them; take the originals.
- One photo, one place: the hero, the wall, about, the closing picture. The small
  service thumbnails may repeat the wall.
- `colors.cta` is the loud colour; black or white on it, and whether it can be text on white, is worked
  out in `lib/handy-photos.ts`.
- Their real logo as it is, also a line drawing: dark on the white header, lines a little thicker if they
  fade. Never redrawn into something else, never in a square or a circle. The name in capitals beside it, one
  picture, `logoWide: true`.
- No prices, years or licences that nobody published.
