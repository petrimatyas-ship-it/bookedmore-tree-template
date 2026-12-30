# Trees template

For tree services: the roofing page with trees in it. A real treeline over the
lower edge of the hero photo, a big oak by a house that can be tapped, a cut
trunk after their work, a treeline into the dark panel. Narrow tall letters
(Barlow Condensed), deep green and the yellow-green of work shirts.

Top to bottom: a slim storm strip; the dark green header; the hero (phones: photo,
treeline, headline, both buttons on the first screen; laptops: words left,
photo right to the edge); the quote box in three taps; insured, rating, years;
services as rows that open; the dark panel; their photos; the cut trunk; the
tree to tap; four steps with drawings; about; reviews; why; band; FAQ; map; footer.

## Data

The **roofing** data (`demo-templates/roofing/README.md`), without `look`, plus:

- `images.hero` / `images.heroMobile`: one of their climbers up in a tree, always their own photo. The bottom of it goes under the treeline: nothing important there
- `colors.accD` deep green, `colors.hi` a yellow-green (from their logo or shirts), `colors.acc` their green
- `images.heroLogo`: their mark cut off its background, without the lettering (the name stands next to it). `images.footLogo { file }`: the same with its dark parts white. With it the header is their dark green too, so make it always; without it the header stays white
- `claim`: what they are called for most, not insurance: a tree on a roof (`pick: "storm"`) when they do storm work and have a photo of it, else trees right next to a house
- `materials { h2, intro, alt, layers[4] { n, title, text, service } }`: the oak, always in this order: 1 dead limb, 2 branch over the roof, 3 the whole tree, 4 old stump. `service` is what "Get a price" picks in the quote box. Leave the section out when they do not do one of the four
- `cut { a, b, text }` (optional): the two short lines and one sentence beside the cut trunk, with their number
- `steps.items[].art`: `call`, `look`, `climb`, `clean`
- `gallery.more`: a list, empty when there is nothing more

The oak, the trunk and the treeline are made pictures (`public/tree-kit/`), the
same for everyone. Never put a made picture in their gallery, services or hero.
