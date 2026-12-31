# remodel: remodelers, general contractors, home builders

For companies that do kitchens, bathrooms, additions and whole houses. Grown from `handyman-photos`, so it reads **that
data** (`demo-templates/handyman-photos/README.md`; no `belt`) with what is below. An architect's sheet: white paper, one
sturdy typeface (Archivo), square corners, their photos large.

## The home page, top to bottom

1. **Hero**: a finished room of theirs, whole and bright, the words on a white sheet over its lower edge. `images.hero`
   (about 1600 x 1050, what matters on the right half: the sheet covers the lower left), `images.heroMobile` (about
   1:1). `h1a` and `h1b` are one line each, up to about 12 letters ("The home" / "you pictured.").
2. **Before and after**, optional: `reveal { h2, intro?, before, after, alt, ratio }` (`ratio` as a number, "1.33"). Only
   a pair of the **same spot from the same place**. A drag shows the one under the other, so a pair that does not line
   up looks fake: leave it out, the steps can show a job growing instead.
3. **The rooms** `plan { h2, intro, items[], whole? }`: names to tap ("Kitchen", "Bath"), each with a large photo of theirs,
   what they do there and a button that ticks that service in the form. `items[] { key, title, label?, text, service, photo,
   alt, position? }`: `key` is any short word, `service` a `services.items[].value`, `label` a shorter name for the button.
   Only rooms with a real photo; fewer than three and the section stays away. The first one is open from the start: their
   best room. `whole { title, text, service, photo, alt }` comes last, for whole-house jobs.
   **No drawings, no animations**: a drawn plan of a house stood here and the owner took it out (31 December 2026).
4. **Their jobs** `jobs`, **services** in groups, as on the handyman page.
5. **How it goes** `steps { h2a, h2b, intro?, items[] }`: up to five, `{ title, text, said?, photo?, alt?, caption?,
   position? }`. Photos of one job growing (framed, closed in) are worth more here than finished ones. The words must
   match the photo: never "finished" beside a wall in house wrap.
6. About, reviews, area, FAQ, closing picture (`band.photo` is needed: the shared one is a handyman's bench), form.

## Rules

- Builders mix 3D drawings and stock kitchens in with their own jobs, also on their Google listing. A drawing is never
  shown as a job, and never as the "after" of a real "before".
- How long a job takes, licences and prices only when they publish them.
- `colors.navy` is the dark of the rooms section and the headings; `colors.cta` the buttons and the chosen room.

First data: A-1 Construction Services (Durant, OK), built locally to make the page; not published.
