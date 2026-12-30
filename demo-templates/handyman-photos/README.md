# handyman-photos

For a handyman who **has** good photos of jobs: eight or more, sharp, clearly theirs. The photos are
the menu: people tap a job, see it big, and take it into the form as "like this one". A handyman
without photos gets `handyman` (the open house) instead.

Black like a work shirt, white, one loud colour of the business. The other pages (services, gallery,
about, reviews, areas, FAQ, contact) are the shared ones and take the same data as `handyman`.

## The home page, top to bottom

1. **Hero** `hero.kicker`, `h1a` + `h1b` (three words is best, with the owner's name: "Paul's on it."),
   `lead` (two lines on a phone). `images.heroMobile` (about 1.14:1) and `images.hero` (laptop, right half). `heroMobile.position` moves the crop.
   Use their best finished job in daylight, whole and sharp. The person themselves only when it is a
   photo they would be proud of, never one from behind or bent under a sink. Keep that job off the
   wall (`hidden: true`).
   The rating shows from 4.7 up.
2. **The wall** `jobs: {title, intro, first, items}`; each item `{id, title, text, service, tag, photo,
   alt, width, height}`. `service` is a `services.items[].value`: a tapped photo ticks it in the form.
   `tag` makes the filters (three or four short words; none when all are the same). `first` (8) is how
   many a phone shows before "Show all". Titles in two to four words, texts say only what the photo
   shows. `hidden: true` keeps a job off the wall but lets the story below use it.
3. **One job in two photos** `story: {before, after, title, text, job, button}` (optional; `job` is a
   job's `id`). Only a real pair of the same spot. Tapping swaps the two.
4. **Services** `services.items[]`: `{value, title, short, text, points, photo, photoAlt, position,
   said: {text, name}}`. `short` is the label in the form (two or three words). `said` is a customer's
   own words from Google.
5. **How it goes** `steps.items[]` (three): `{title, text, said}`. Each promise has a review behind it.
6. **About**, **reviews**, **area**, **FAQ**, then the closing picture `band: {title, text, photo}` (their
   widest or most atmospheric photo; without one it is plain dark) right above the **form**.

The gallery page needs `gallery.photos` and `gallery.more` (`[]` when there are no others).

The picked photos reach the owner in the lead's notes ("Like your photos: Steps with a roof").

## Rules

- Only the business's own photos. A handyman's Google listing usually has them; take the originals.
- One photo, one place on the wall, the story, the hero, about and the closing picture. The small
  service thumbnails may repeat the wall.
- `colors.cta` is the loud colour; black or white on it, and whether it can be text on white, is worked
  out in `lib/handy-photos.ts`.
- No prices, years or licences that nobody published.
