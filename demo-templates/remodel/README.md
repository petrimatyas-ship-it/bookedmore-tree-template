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
3. **The floor plan** `plan { h2, intro, items[], whole? }`: one drawn house, the same for everyone. Tap a room: it fills
   with their photo, and below it stands what they do there, with a button that ticks that service in the form.
   `items[] { key, title, label?, text, service, photo, alt, position? }`, `key` one of `kitchen`, `bath`, `bedroom`,
   `living`, `basement`, `garage`, `addition`, `patio`, `rooms` (the front rooms: floors, drywall, trim, an office).
   **Only what they really do**: a room that is not named is drawn faint and cannot be tapped; without `addition` and
   `patio` the drawing starts at the back wall. The first item is open from the start: their best room. Fewer than three:
   the section stays away. `label` is a shorter name for the drawing (up to about 12 letters). `service` is a
   `services.items[].value`. `whole { title, text, service, photo, alt }` is the button under the plan for whole-house
   jobs. The drawing is SVG in `lib/remodel-look.ts`, nothing to load.
4. **Their jobs** `jobs`, **services** in groups, as on the handyman page.
5. **How it goes** `steps { h2a, h2b, intro?, items[] }`: up to five, `{ title, text, said?, photo?, alt?, caption?,
   position? }`. Photos of one job growing (framed, closed in) are worth more here than finished ones. The words must
   match the photo: never "finished" beside a wall in house wrap.
6. About, reviews, area, FAQ, closing picture (`band.photo` is needed: the shared one is a handyman's bench), form.

## Rules

- Builders mix 3D drawings and stock kitchens in with their own jobs, also on their Google listing. A drawing is never
  shown as a job, and never as the "after" of a real "before".
- How long a job takes, licences and prices only when they publish them.
- `colors.navy` is the dark of the plan section and the headings; `colors.cta` the buttons and the chosen room.

First data: A-1 Construction Services (Durant, OK), built locally to make the page; not published.
