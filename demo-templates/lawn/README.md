# Lawn care template

For companies whose main work is the lawn: weekly mowing, fertilizing, weed
control, aeration, overseeding. A landscaper who mostly builds (patios, walls,
planting) stays on `landscaping`.

Dark green-black and their logo's bright colour, wide Archivo headings. Top to
bottom: a slim strip; a dark header; their striped lawn edge to edge with real
grass growing over its lower edge (on a laptop the text lies on the photo, on a
phone it comes under it); the quote box in three taps, which asks how big the
yard is; three facts; services as cards; what the lawn gets each season;
their photos; the lawn cut open; four steps; reviews; about; why them; a photo
band; FAQ; map and hours.

It is made from the **roofing** template and reads the **landscaping** data with
roofing's extra fields (`demo-templates/roofing/README.md`: `colors.hi`, `alert`,
`hero.cta`, `hero.trust`, `creds`, `quote.ask`, `quote.zip`, `services.rows`,
the logo rules, `headerDark`, `steps.items[].art`). It has no `look`, no `claim`.
Its own:

- `images.hero`: a wide lawn with stripes, 1600px or more, the good part on the right: the text covers the left. `images.heroMobile`: stripes running towards the viewer are best; the grass covers its bottom edge
- `quote.sizes[{ title, text }]`: four yard sizes (Small "A town lot" to Acreage); the answer goes into the request
- `season { h2, intro, tabs[{ key, title, when, open, photo { file, alt, position }, items[{ title, text }], cta }] }`: a dark section after the services with a tab per season: Spring, Summer, Fall, each with one of their photos, three or four things the lawn gets then, and a button ("Get a free estimate for spring"). No winter tab unless they plow snow. `open` is the months (numbers with a space between) in which that tab is the open one: winter opens spring, so the page sells what comes next. Only the jobs they do, and right for their region: cool-season grass (the north) is aerated and fed in early fall and spring, warm-season grass (Bermuda, zoysia, St. Augustine, the south) in late spring and summer. (The owner turned down a month chart, first from January, then from today: it looked empty in winter)
- `materials` as on roofing, but the drawing is a lawn cut open: 1 grass, 2 thatch, 3 roots, 4 soil. Each layer links to the service that helps it, only services they offer
- `steps.pics: true` with `steps.items[].photo { file, alt }` on all four: the steps with their own photos (truck, a yard, someone mowing, the finished lawn), the number on the picture. The owner prefers this to the drawings; without four fitting photos of their own, `steps.items[].art`: `call`, `yard`, `mow`, `lawn`
- services: the pressure-washing page's cards when `services.rows` is left out (photo on top, icon on its edge, `points`: 1 to 3 short facts of theirs, two links; swiped one at a time on phones). Every service needs a photo; for one without, a made picture as in the build rules. Rows that open with `services.rows: true`
