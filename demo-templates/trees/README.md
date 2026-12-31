# Trees template

For tree services: the roofing page with trees in it. A real treeline over the
lower edge of the hero photo, a big oak by a house that can be tapped, a cut
trunk after their work, a treeline into the dark panel. Narrow tall letters
(Barlow Condensed), deep green and the yellow-green of work shirts.

Top to bottom: a slim storm strip; the dark green header; the hero (phones: their
photo all over, the words low on it, the second line on a real snapped board, stars, both
buttons on the first screen; laptops: words left, photo right to the edge); the quote
box in three taps; services as cards with a big photo, one short line and "Get a
price", one row to swipe on phones; the dark panel; their photos; the cut trunk; the
tree to tap; four steps with drawings; about; reviews; why; band; FAQ; map; footer.
No block with insured, rating and years (the owner took it out): that is in the hero.

## Data

The **roofing** data (`demo-templates/roofing/README.md`), without `look`, plus:

- `hero.kicker` "Licensed & insured · York, PA"; `hero.h1` + `hero.mark`: the headline in two short lines, `mark` is the one on the board (up to about 14 letters, it does not wrap); `hero.stars { rating, count }` only at 4.8 or more. No `hero.trust`, no `creds`
- `images.hero` (laptops) and `images.heroMobile` (phones, about 1000 x 1530): one of their climbers up in a tree, always their own photo. On phones the person or the crane belongs in the top third; the words cover everything below
- `services.items[].short`: one line of up to about 24 letters on the card, so every card is the same height; `photo` is shown square, `position` moves it. `text` stays for the inner pages. `pic` is the tree icon, on the card and (`quote.services[].pic`) in the quote box: `removal`, `pruning`, `topping`, `stump`, `cleanup`, `mulch`, `garden` (landscaping), `fence`, `clearing` (lots), `storm`, `bucket` (crane or bucket truck work), `logs` (firewood). Never the thin line icons there: the owner found them poor
- `colors.accD` deep green, `colors.hi` a yellow-green (from their logo or shirts), `colors.acc` their green
- `images.heroLogo`: their mark cut off its background, without the lettering (the name stands next to it). `images.footLogo { file }`: the same with its dark parts white. With it the header is their dark green too, so make it always; without it the header stays white
- `claim`: what they are called for most, not insurance: a tree on a roof (`pick: "storm"`) when they do storm work and have a photo of it, else trees right next to a house
- `materials { h2, intro, alt, layers[4] { n, title, text, service } }`: the oak, always in this order: 1 dead limb, 2 branch over the roof, 3 the whole tree, 4 old stump. `service` is what "Get a price" picks in the quote box. Leave the section out when they do not do one of the four
- `cut { a, b, text }` (optional): the two short lines and one sentence beside the cut trunk, with their number
- `steps.items[].art`: `call`, `look`, `climb`, `clean`
- `gallery.more`: a list, empty when there is nothing more

`hero.lead` says what they do in one line and does not repeat the headline.

The oak, the trunk, the board, the icons and the treeline are made pictures (`public/tree-kit/`), the
same for everyone. Never put a made picture in their gallery, services or hero.
