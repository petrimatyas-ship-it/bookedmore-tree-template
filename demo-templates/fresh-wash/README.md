# Fresh wash: pressure washing, bright

Blue sky, white, straight corners (the owner: "less roundy"), and real soap foam under the two dark parts. Every new
pressure washing company gets this page (since 30 December 2026). `515-surface-co-new` is the example: copy its data
(`GET /api/sites?slug=515-surface-co-new&data=1`) and replace every value. The fields are those of the photo page
(`demo-templates/handyman-photos/README.md`) and `pressure-washing`, with what is below.

**Photos decide this page.** Look at every photo on their website, Google (`gather.mts`) and Facebook before you place
one, and use each once. Real photos of theirs everywhere below the hero; the owner does not want made pictures where a customer would
take them for their work.

From top to bottom:

1. **The hero**: words on calm sky, a normal photo of a clean house **they** washed, the two buttons and the stars on the
   lower end of it. Never the shared picture when they have anything usable (the owner: "use a normal image of theirs, cuz
   stock photo kills their trust the fastest").
   - Pick a bright daytime photo of a whole clean house or wall with some blue sky over it, also from their website. Not an
     evening or dark one (the owner called that one horrible), no before and after.
   - `node scripts/site-kit/sky-hero.mjs <photo> $W/site <top> <bottom>` carries the photo's own sky on upwards for phones
     and leaves it as it is for laptops, where it stands sharp beside the words (no fading into blue), and writes `hero-own-m.webp` (`images.heroMobile`, `position: "50% 100%"`) and `hero-half.webp`
     (`images.hero`). `top` just above the roof, `bottom` a little into the lawn. Look at both before you use them.
   - Only with no such photo at all: leave both out, the page shows a made picture of a wall being washed, and say so in
     the warnings.
   - `hero.h1a` and `hero.h1b` are two short lines, `h1b` up to 15 letters. `hero.lead` is one plain sentence with what
     they wash ("We wash houses, concrete, gutters and decks."), never the price.
2. **Services** as cards (the owner: the ones on Caban's page): `photo` (about 800 x 500, `photoAlt`, `position`) on top
   with the `icon` on its edge, `title`, `text` in one sentence, up to three `points`, "Get a free estimate" and "Learn
   more". One row to swipe on phones, three across on a laptop. Without a photo of theirs only the icon stands there.
   `short` is the name in the form. A blue "Something else?" fills the row when it would end one short.
3. **Their work** (`gallery`), the same as on the other sites: `h2a` "Proud of", `h2b` "our work.", `intro`, and
   `photos[{file, caption, alt, width, height, position}]`, the first one big: five or nine come out even. Clean results,
   none that is in the steps, the about part or on a service already.
   **After it comes the break**, by itself: water from a pressure washer nozzle over deep blue, "If it is dirty, we wash it."
   and the phone number. `strip {a, b}` changes the words, two short plain lines.
4. **Three steps**, best as a before and after with **their own real photos** (`steps.items[].photo`, `label`:
   "Before", "Washing", "After", `alt`, `position`): the same place dirty and clean, and them at work between.
   **Their best pair always goes here** (the owner: "use the best before after always"), cropped to where the dirt is
   worst, both photos to the same part.
   Look for a pair on their website, Google and Facebook first (file names often say before and after). **Never
   a made picture here**: the owner took one out ("dont use ai pics"). All three have a photo or none does; without
   photos the steps are big numbers with a line under each. Check that a photo called "after" is the clean one, and
   that no "before" lands in the gallery or on a service.
5. **The pressure gauge**: tap a surface, the needle turns. It fills itself from the services
   (`lib/fresh-look.ts`), low to high, and stays away with fewer than three. `pressure: {title, intro, items:
   [{value, short, level: "Low"|"Medium"|"High", title, text}]}` changes it, `pressure: {off: true}` takes it out.
   Only what they really do: no claim about a method their site or photos contradict.
6. About: when they have a second real before and after, `intro.pair {before, after, beforeAlt, afterAlt}` puts it
   there (another one than in the steps) in place of `images.about`, with `intro.review` under it. Two photos from the same spot are laid exactly over
   each other first (match the house, not the grass; same crop, 900 x 818) and get `same: true`: one picture to drag
   from dirty to clean. Without `same` they stand side by side (the owner: "before after if there is,
   that would be quite good for pressure washing"). Another pair than the one in the steps. Then reviews,
   **what stands behind them**, area, questions, then **the closing picture** (shared, or `band.photo`) and the form.

**What stands behind them** (`papers {title, items[{icon | file + alt + width + height, title, text, href?, link?}]}`): never
leave it out without looking, the owner asked for it twice. Look on their website, flyer, Google posts, Facebook and in the
news for: licence and state registration number, insurance, BBB, chamber of commerce, PWNA or UAMCC membership,
manufacturer certificates, awards, an article in the local newspaper. A real logo or certificate as `file`; otherwise an
`icon` (`shield` licence and insurance, `news` press, `pin` local, `spark` award). Only what they say or show themselves, or
what you can link to. The Google rating joins by itself.

`colors.cta` is their colour for the buttons; `colors.navy` stays a deep blue unless theirs is one. The logo stands
free, never in a square. Shared pictures are in `/f/wash-kit/`: `foam`, `gauge`,
`stripe-m`. They are made pictures: never in their gallery.

Tried and taken out by the owner, so do not bring back: the washing film made in Blender, made pictures in the
steps, soap bubbles and round corners, numbers washed into concrete, a before and after on the hero,
a surface cleaner rolling over concrete.
