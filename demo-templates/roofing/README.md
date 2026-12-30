# Roofing template

A roofer's page in their own two colours: a dark one for the hero, the claim
section and the footer, and one bright one for the roofline and the buttons.
Slab headings (Zilla Slab), plain text (Public Sans), left aligned.

Top to bottom: a slim storm strip; a white header that stays; the hero (on a
laptop their photo is cut to the shape of a house and stands on the quote box,
on a phone the photo comes first, edge to edge, and the text rises under it as
a roof, with both buttons side by side so they fit the first screen); the quote box in three taps (what the roof needs, the ZIP, who to
call); their licenses and certificates; services
as rows that open; "Hail or wind damage? We handle the claim"; their photos;
four steps with line drawings; about; Google reviews; why them, as a list
beside a photo; a photo band; FAQ; map, towns and hours; a footer with the
license number in the bottom bar.

## The looks

The same page and data with three faces, so roofers do not all get the same
site. `look` in the data picks one; leave it out and a new site gets the next
in turn when it is saved (`lib/roof-looks.ts`), and keeps it from then on.

- `peak`: as described above. Zilla Slab, 8px corners, the photo as a house
- `slope`: a roof with two gables over the hero, tall condensed capitals (Barlow Condensed), hard corners, a slanted dark claim panel, rows without boxes. The claim comes before the services
- `frame` (not handed out in turn, only by name): a light hero, the photo in a round frame on a block of the bright colour, Bricolage Grotesque, pill buttons, the claim in a round panel. Their photos come before the services

Never give two roofers in the same town the same look. A new look is one more
name in `ROOF_LOOKS` and `ROOF_TURN`, one more block of CSS at the end of the template and its
font link: no new data, no new markup.

## Data

It reads the **landscaping** data (`demo-templates/landscaping/README.md`), so
a roofer on that template can switch: drop `style`, keep the rest, and add:

- `colors.accD`: the dark colour (white text sits on it). `colors.hi`: the bright one, dark enough text on it to read (their logo's gold, orange, yellow)
- the logo: never their picture with its own box of colour round it. Cut the artwork off its flat background (transparent), trim it, and set it wide: mark on the left, their own lettering on the right (`images.heroLogo` + `logoWide: true`, about 4:1, 240px high). `headerDark: true` always (the owner does not want a white header on every site): the header turns their dark colour, so the logo needs a light version: keep the shape, turn its dark parts white, keep a light accent. Leave the header white only when the logo cannot be read any other way. Without lettering of their own, the trimmed mark alone and `name` + `tagline` beside it. Look on their own site for the full logo first, and compare it with their sign or truck in the photos: a profile picture is often cropped (half a window, a missing edge); redraw what is missing to match. `icons` get the trimmed mark, filling the square
- `alert { text, cta? }` (optional): the storm strip, one line at 360px (up to about 36 characters); only what they really offer (24/7 tarping, emergency repairs)
- `images.hero`: a finished roof against the sky, landscape, the house in the middle and the whole roof in the upper half: the top corners are trimmed by the gable on a laptop (only sky there), the bottom middle by the roof peak on a phone (lawn, driveway or wall there, never the roof or a person). `position` moves it. `images.heroMobile { file, alt, width, height, position? }` is another photo for phones: use it when the hero is a close-up. On a phone the whole house must fit, with lawn or driveway at the bottom for the roofline to cover; a house that runs out of the frame looks cut off
- `hero.cta` ("Get a free inspection"), used on every quote button; `hero.trust[{ icon, text }]` (up to three short facts: certified, rating, family-owned)
- `quote.ask` (the box's question), `quote.zip` (an example ZIP), `quote.top.photos` (what photos to add)
- `services.rows: true`
- `claim { h2, text, items[{ title, text }], cta, pick?, finance?, photo? { file, alt, width, height, caption? } }` (optional): only for roofers who say they help with insurance claims; `pick` is the service it chooses in the quote box; `finance` one line, only when they offer financing
- `materials { h2, intro?, alt, layers[{ n, title, text, service, page, link }] }` (optional): a roof cut open that can be tapped: the part comes closer and a bubble says what it is. Four `layers`, always in this order: 1 ridge cap, 2 shingles, 3 underlayment, 4 deck. Name the shingle brand on 2 when they name it. `text` is one or two plain sentences a homeowner understands; `link` is the words of the link and `service` the service page it opens; on a preview it is locked and the message names `page`, that service's title
- `steps.items[].art`: `call`, `inspect`, `claim`, `plan` (scheduling) or `roof`, the drawing on that step
- `creds[{ icon or file, title, text, href?, link? }]` (up to three or four): their licenses and certificates, under the quote box and on the about page. Look for them on every roofer: the maker's own contractor list (GAF, Owens Corning, CertainTeed), the state's license or registration number, BBB accreditation, insurance. Only what a source confirms, linked to that source when there is a page. Use the state's own word (Oklahoma and Texas do not license roofers; Oklahoma registers them). `file` is their own badge picture, never a logo taken from elsewhere. The strongest one also goes in `hero.trust`
- `license` (optional): "Oklahoma roofing registration #80006953", in the footer's bottom bar

`stats` is not shown (the three facts under the headline do that job). No
coupons, no blog, no trades they don't do.
