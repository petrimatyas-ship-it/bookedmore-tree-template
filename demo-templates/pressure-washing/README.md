# Pressure washing template

A plain local-contractor page for pressure washing and soft washing
businesses: white, blue and navy, a red button for the free estimate, small
corners and tight spacing. Modelled on the kind of site owners in the trade
already like (Southern Shine Soft Washing): a photo hero under a blue wash,
a quick estimate bar, an intro with a checklist, service cards, one blue
band, three steps, their own photos, Google reviews, the service area with a
map and hours, FAQ, the estimate form and a navy footer. The menu, the footer and each
service's "Learn more" open the full site's other pages (Services,
Gallery, Reviews, Service areas, About, FAQ, and a page per service) as
locked, with what each will hold once the site goes live: the preview is
one page, the real site many. The chat bubble
answers from the site's `assistant` block, like the detailing pages.

Stored sites use it with `template: "pressure-washing"` (`POST /api/sites`,
rendered by `lib/detailing-page.ts`). Pictures sit in the same fields as the
detailing data (`images.heroLogo`, `images.hero`, `images.about`,
`gallery.photos`, `icons`), so `scripts/detailing-assets.mjs` resolves both.

Data, every value already HTML-escaped:

- `slug`, `name`, `tagline`, `seo { title, description }`, `icons`, `phone { display, tel }`, `timezone`
- optional `images.about2`: a second photo of theirs, different from `images.about`. On the home page the about photo with its review (`intro.review`) stands on its own after the gallery, before the Google reviews, and the about text follows the reviews with `images.about2` beside it (before the services); other pages keep the about section as it was
- `images.heroLogo` (their logo, header and footer), `images.hero` (behind the hero text; optional `position`; leave it out when they have no photo of their own yet, and the hero shows their colours instead), `images.heroMobile` (optional: a different photo for the hero on phones, up to 700px wide, usually an upright one; optional `position`), `images.about` (intro photo; optional: without it the about text runs full width and the home page's photo-with-a-review block is left out)
- `rating { score, count }` (optional), `hero { kicker, h1a, h1b, lead }`, `quick { title }`
- optional `reviews.source`, `reviews.sourceShort` and `reviews.sourceAt` ("guest", "from guests", "on our booking site") when the reviews are not Google's: the labels say "guest reviews", "guest review · date", "Read them on our booking site" (the link stays `links.googleReviews`; leave it out for no link)
- `intro { eyebrow, h2a, h2b, paras[], checks[], review? { text, name } }`
- `services { eyebrow, h2a, h2b, intro, items[{ value, icon, title, text, points[] }] }`; optional `items[].photo` (a file of theirs that shows that service, about 800×500) and `items[].position` put the photo across the top of the card with the icon in a badge; on phones the cards are one row to swipe; icons: `drop`, `roof`, `house`, `gutter`, `target`, `fence`, `truck`, `window`, or any other in the sprite
- `band { title, text }`, `steps { eyebrow, h2a, h2b, items[{ title, text }] }`
- `gallery` (optional) `{ eyebrow, h2a, h2b, intro, photos[{ file, caption, alt, width, height }], note }`: first photo big; 3, 5 or 9 photos fill the grid. On the home page it comes right after the hero and the quick estimate, followed by the reviews (where a prospect on a phone still is); `first` is no longer needed.
- `reviews { eyebrow, h2a, h2b, items[{ text, name, date, initial }], ask? }`: `ask` replaces "Happy with your clean?" for trades that do not clean
- `area { eyebrow, h2a, h2b, text, cities[], mapQuery, mapTitle }`; optional `area.map`: the real map of the service area that `node scripts/site-kit/area-map.mjs $W` writes (`area-map.json`, its picture `area-map.webp`), as on the landscaping page, in place of the Google map, `hours` (as `hoursFrom` in loopfinity's `lib/site-maker-model.ts` builds it)
- `faq { eyebrow, h2a, h2b, items[{ q, a }] }`
- `quote { eyebrow, h2a, h2b, intro, services[{ value, label }], serviceNames }` (values match `services.items[].value`); optional `quote.ask` (the form's "What needs cleaning?"), `quote.placeholder` (its notes hint) and `quote.textHint` (the text card's "Send a photo of what needs cleaning") for trades that do not clean
- optional `colors { blue, blueD, sky, cta, ctaD, navy?, navyD? }`: their brand colours in place of the blue and the red buttons (`navy`/`navyD` replace the dark navy of headings and the footer, for a brand that is not blue; `heroAccent` replaces the light blue of the hero's small line and highlighted words); optional `logoWide: true` for a wide logo that already says the name (the name beside it is then left out, kept for screen readers)
- optional `phone2 { display, tel }`, a second line beside the call and text cards
- on its own domain every page gets its own title, description, share picture and structured data (`lib/page-seo.ts`); `services.items[].page.seo.title` names a service the way people search for it ("Driveway pressure washing")
- optional whole site, as on the landscaping page: `pages: true` with `services.items[].page`, `gallery.more` or `gallery.groups[{ title, intro?, photos[] }]` (the gallery page), `pageHeads`, and `extraPages[{ slug, nav?, title, lead, photo, sections[{ eyebrow?, h2, paras[], points[], list[], photo?, photos[], alt? }] }]` for pages of their own (commercial work, soft wash vs pressure wash); see `scripts/site-pages.mjs`
- optional `services.rows: true` (the services page) and `services.rowsHome: true` (the home page too): the painting page's rows that open one at a time (icon, title, optional `tag`, plus button; photo, text, points and the buttons inside; on wide screens a sticky photo beside the rows follows the open one: `services.panel { file, alt, caption }`, else `images.about`), on the home and services pages in place of the swipe cards; `reviews.items[].source` ("Yelp") replaces the "Google" in one review's label; a section's `cards[]` may carry `href` (and `pick`, a quote-form value) to be a tappable tile with points and a button line; a page section's `pair { before, after }` (each `{ file, alt, width, height }`) shows two framed photos with Before/After labels
- optional `proof { eyebrow, h2a, h2b, intro?, items[{ title, text?, pair { before, after } }], more? { href, label } }`: before/after pairs on the home page after their photos (three fit a row), each a pair of framed photos with Before/After pills, with a link to the before & after page
- optional `why { eyebrow, h2a, h2b, intro?, items[{ icon, title, text }], stats[{ n, label }] }` (tiles and a dark numbers strip on the home and about pages), `badges { eyebrow, h2a, h2b, intro?, items[{ file, alt, caption, width, height }] }` (memberships, platforms, payment: only what is true of them, on the home and about pages), and `pageHeads[key].sections` / `.after` (sections with `pull { text, name }` quotes and `cards[{ icon, title, text }]` tiles, as the painting page has)
- `links { googleReviews, googleWriteReview }", `footer { about, year, copyNote }`, `chat { greeting, suggestions[{ label, q }] }`
- `assistant { trade, description, serviceAreas, services, knowledge, intake, example, priceDepends }`

Their own photos only, never stock. Many of these businesses' own sites
carry stock photos from their site builder; leave those out.

First site: East Cobb Softwash (`/east-cobb-softwash`).

Also optional, on any stored site of this template:

- `area.pages[{ slug, name, title?, lead?, photo, sections[] }]` (whole sites): a page per service area at `/<slug>/service-areas/<area>` (its sections, as `extraPages`, then the services, the quote form and contact), linked from the service areas page; for the searches people make in each place. Only facts that hold there: no "local experts in X" claims.
- `email` (optional): the business's own address. Shown in the contact block and the footer, and both estimate forms then ask for the visitor's email (optional field).
- `hours` may be left out (hours not confirmed): the hours card, the open-now badge and the footer's hours column go with it.
- `leadsTo[]`: email addresses the site's quote requests and chat leads go to, as well as the demo site's owner inbox (`OWNER_EMAIL`), through Resend (`RESEND_API_KEY`, `LEADS_FROM` on Vercel). Never shown on the page. Without it the quote form only says that this is a preview.

## Their before and after photos, washed by a tap (`wash`)

**Not on new sites by default: add it only when the owner asks for it on a site**
(29 December 2026). It needs very clear, matching pairs, which few businesses
have. The normal before/after block is `proof`.

One big photo on the home page, after the services, half dirty and half clean.
A tap washes it, a drag compares, the small pictures below change the surface,
and a bubble says how it is done, with a link to that service's page (locked on
a preview). It takes the place of `proof` on the home page.

`wash { eyebrow?, h2a, h2b, intro?, first { before, after, alt }, items[{ title, text, before, after, thumb, alt, service, page, link }], more? { href, label } }`

- Only the business's own photos, and only pairs of the same spot that line up when one is laid over the other (square, 1000px, both cropped to what the two share). A pair that does not line up looks fake: leave it out. Three to six is right; fewer than three, use `proof`
- `thumb`: 260px, left half after, right half before
- `first`: the pair that shows first, the one with the clearest change; it is also the first item
