# Fresh wash: pressure washing, bright

Blue sky, white, straight corners (the owner: "less roundy"), and real soap foam under the two dark parts. The owner picked this direction on
30 December 2026 out of three. Reads the photo page's data (`demo-templates/handyman-photos/README.md`), so
`jobs`, `services`, `steps`, `reviews`, `area`, `faq` and `quote` are the same. `515-surface-co-new` is the example.

From top to bottom:

1. **The hero**: words on empty sky, a wall half washed under them (white where it is clean, green where it is
   not), and the two buttons and the stars on the lower end of the photo, never on white under it. No foam, no haze.
   **Their own photo first**, a normal one of a clean house they washed: `images.heroMobile` (upright, calm sky at the
   top for the words, lawn or ground in the lowest quarter where the buttons lie) and `images.hero` (at least 1900 wide,
   the house on the right, sky or a plain blue it runs into on the left; give it as `/f/<slug>/<file>`, because `/w1080/`
   makes it soft on a laptop). Ask Google for the full size (`=s0` at the end of the photo's address). Not a before and
   after here: the owner asked "why didnt u use a normal pic for hero?"; that one belongs in the about part. `hero.pair`
   (as `intro.pair`) puts one on the hero only when asked. The made picture is only for companies with nothing good:
   the man on it is not them, and the owner asked "is that a real picture of him?". The shared picture is used unless `images.hero` and `images.heroMobile` are given; give them only for a really good bright
   photo of theirs with calm sky or wall at the top. `hero.h1a` and `hero.h1b` are two short lines (`h1b` up to 15
   letters, so it stays on one line on a phone). `hero.lead` is one plain sentence with what they wash
   ("We wash houses, concrete, gutters and decks."), never the price.
2. **Services** as their photos. A photo opens what it is: `text`, `points`, `said` (a customer's words about that
   service), "Get a price". `short` is the name on the photo (one or two words). Each needs a `photo` and
   `photoAlt`. "Something else?" comes by itself.
3. **Their work** (`jobs`): photos that are not on the services already, four or five is plenty.
4. **Three steps**, best as a before and after with **their own real photos** (`steps.items[].photo`, `label`:
   "Before", "Washing", "After", `alt`, `position`): the same place dirty and clean, and them at work between.
   Look for a pair on their website, Google and Facebook first (file names often say before and after). **Never
   a made picture here**: the owner took one out ("dont use ai pics"). All three have a photo or none does; without
   photos the steps are big numbers with a line under each. Check that a photo called "after" is the clean one, and
   that no "before" lands in the gallery or on a service.
5. **The washing film** (`public/cleaning-film`, the owner's own, made in Blender): one house cleaned with eight methods,
   labels to tap, a list and pop-ups. It plays only the parts that fit their services (`lib/fresh-look.ts`: `roof`, `walls`,
   `glass`, `path`, `drive`, `oil`, `rust`, `fence`), and its "Get a price" ticks that service. `film: {services: ["walls",
   "drive"]}` sets the parts by hand, `film: {off: true}` takes it out; with fewer than two parts it stays away. A part can
   show dirt behind it that they do not clean (green walls behind a roof), so leave a part out when that would promise
   something wrong. Never cut or change the video files: the labels follow the picture. The line that the film is made
   on a computer stays.
   Without the film, **the pressure gauge**: tap a surface, the needle turns. It fills itself from the services
   (`lib/fresh-look.ts`), low to high, and stays away with fewer than three. `pressure: {title, intro, items:
   [{value, short, level: "Low"|"Medium"|"High", title, text}]}` changes it, `pressure: {off: true}` takes it out.
   Only what they really do: no claim about a method their site or photos contradict.
6. About: when they have a second real before and after, `intro.pair {before, after, beforeAlt, afterAlt}` puts it
   there (another one than in the hero and the steps) in place of `images.about`, with `intro.review` under it. Two photos from the same spot are laid exactly over
   each other first (match the house, not the grass; same crop, 900 x 818) and get `same: true`: one picture to drag
   from dirty to clean. Without `same` they stand side by side (the owner: "before after if there is,
   that would be quite good for pressure washing"). Another pair than the one in the steps. Then reviews, area, questions, then **the closing picture** (shared, or `band.photo`) and the form.

`colors.cta` is their colour for the buttons; `colors.navy` stays a deep blue unless theirs is one. The logo stands
free, never in a square. Shared pictures are in `/f/wash-kit/`: `hero2`, `hero2-m`, `foam`, `gauge`,
`stripe-m`. They are made pictures: never in their gallery.
