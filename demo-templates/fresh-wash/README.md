# Fresh wash: pressure washing, bright

Blue sky, white, straight corners (the owner: "less roundy"), and real soap foam under the two dark parts. The owner picked this direction on
30 December 2026 out of three. Reads the photo page's data (`demo-templates/handyman-photos/README.md`), so
`jobs`, `services`, `steps`, `reviews`, `area`, `faq` and `quote` are the same. `515-surface-co-new` is the example.

From top to bottom:

1. **The hero**: words on empty sky, a wall half washed under them (white where it is clean, green where it is
   not), and the two buttons and the stars on the lower end of the photo, never on white under it. No foam, no haze. The shared picture is used unless `images.hero` and `images.heroMobile` are given; give them only for a really good bright
   photo of theirs with calm sky or wall at the top. `hero.h1a` and `hero.h1b` are two short lines (`h1b` up to 15
   letters, so it stays on one line on a phone). `hero.lead` is one plain sentence with what they wash
   ("We wash houses, concrete, gutters and decks."), never the price.
2. **Services** as their photos. A photo opens what it is: `text`, `points`, `said` (a customer's words about that
   service), "Get a price". `short` is the name on the photo (one or two words). Each needs a `photo` and
   `photoAlt`. "Something else?" comes by itself.
3. **Their work** (`jobs`): photos that are not on the services already, four or five is plenty.
4. **Three steps** as a before and after (the owner: "for pressure washing that is the best"): the same house dirty,
   half washed and clean, one step under each, so the words fit the picture: tell us, we wash, like new. Short: a title and one line.
5. **The pressure gauge**: tap a surface, the needle turns. It fills itself from the services
   (`lib/fresh-look.ts`), low to high, and stays away with fewer than three. `pressure: {title, intro, items:
   [{value, short, level: "Low"|"Medium"|"High", title, text}]}` changes it, `pressure: {off: true}` takes it out.
   Only what they really do: no claim about a method their site or photos contradict.
6. About, reviews, area, questions, then **the closing picture** (shared, or `band.photo`) and the form.

`colors.cta` is their colour for the buttons; `colors.navy` stays a deep blue unless theirs is one. The logo stands
free, never in a square. Shared pictures are in `/f/wash-kit/`: `hero2`, `hero2-m`, `foam`, `gauge`, `ba-1` to `ba-3`,
`stripe-m`. They are made pictures: never in their gallery.
