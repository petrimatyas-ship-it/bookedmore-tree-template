# Lawn care template

For companies whose main work is the lawn: weekly mowing, fertilizing, weed
control, aeration, overseeding. A landscaper who mostly builds (patios, walls,
planting) stays on `landscaping`.

Dark green-black and their logo's bright colour, wide Archivo headings. Top to
bottom: a slim strip; a dark header; their striped lawn edge to edge, a normal
photo with a straight lower edge and no drawn grass on it (on a laptop the text lies on the photo, on a
phone it comes under it); the quote box in three taps, which asks how big the
yard is; three facts; services as cards; what the lawn gets each season;
their photos; the lawn cut open; four steps; reviews; about; why them; a photo
band; FAQ; map and hours.

It is made from the **roofing** template and reads the **landscaping** data with
roofing's extra fields (`demo-templates/roofing/README.md`: `colors.hi`, `alert`,
`hero.cta`, `hero.trust`, `creds`, `quote.ask`, `quote.zip`, `services.rows`,
the logo rules, `headerDark`, `steps.items[].art`). It has no `look`, no `claim`.
Its own:

- `images.hero`: a wide lawn with stripes, 1600px or more, the good part on the right: the text covers the left. `images.heroMobile`: stripes running towards the viewer are best; its bottom edge is straight
- `hero.badge { label, score, text, href }`: their Google rating on the hero photo, so the photo reads as a hero on a phone: a small white pill with the Google logo, five stars and `label` ("5 stars", or "4.9 stars"), no number of reviews (`score` and `text`, "5.0" and "from 9 Google reviews", are read out to screen readers), linked to their reviews. The owner chose this over a bigger badge, plain stars and a line under the buttons. Only for 4.8 and up; leave it out below that. With it, `hero.trust` says other things than the rating
- `quote.sizes[{ title, text }]`: four yard sizes (Small "A town lot" to Acreage); the answer goes into the request
- `season { h2, intro, tabs[{ key, title, when, open, photo { file, alt, position }, items[{ title, text }], cta }] }`: a dark section after the services with a tab per season: Spring, Summer, Fall, each with one of their photos, three or four things the lawn gets then, and a button ("Get a free estimate for spring"). No winter tab unless they plow snow. `open` is the months (numbers with a space between) in which that tab is the open one: winter opens spring, so the page sells what comes next. Only the jobs they do, and right for their region: cool-season grass (the north) is aerated and fed in early fall and spring, warm-season grass (Bermuda, zoysia, St. Augustine, the south) in late spring and summer. (The owner turned down a month chart, first from January, then from today: it looked empty in winter)
- `materials { h2, intro, alt, layers[{ n, title, text, service, page, link }] }`: what is under a lawn, on a real-looking photo of the ground cut open. The photo is the template's own and the same for every lawn company (`/f/lawn-kit/`: no house, tools or brand in it), so there is nothing to prepare. Always four layers in this order: 1 grass, 2 thatch, 3 roots, 4 soil. A layer links to the service that helps it only when they offer that service; otherwise leave out `service`, `page` and `link`, and don't name the service in its text
- `steps.pics: true` with `steps.items[].photo { file, alt }` on all four: the steps with their own photos (truck, a yard, someone mowing, the finished lawn), the number on the picture. The owner prefers this to the drawings; without four fitting photos of their own, `steps.items[].art`: `call`, `yard`, `mow`, `lawn`
- services: the pressure-washing page's cards when `services.rows` is left out (photo on top, icon on its edge, `points`: 1 to 3 short facts of theirs, two links; swiped one at a time on phones). Every service needs a photo; for one without, a made picture as in the build rules. Rows that open with `services.rows: true`

**Try not to show a photo twice on the home page.** The owner notices; when they really have no more, a repeat is fine. Before filling anything, list the photos that are really different (two crops of one photo are one photo) and give each one spot, best ones first: hero, hero on phones, the services, the seasons, the gallery, the last step, about. Look for more first: every page of their Google photos (follow the pagination), Facebook posts, stills of their YouTube videos, their yard sign (it is right for the "Call or text" step). What is still missing is made: someone writing an estimate, a mower close up, a summer lawn; never a made picture in the gallery or as one of their jobs. `gallery.photos` with `gallery.four: true` are the four of the home page, the rest go in `gallery.more` (the gallery page shows all); a photo marked `wideOnly` or `phoneOnly` shows on that screen only, for the one that is the other screen's hero. `images.about2` and `why.photo` can be left out, and with `season` the home page has no photo band.
