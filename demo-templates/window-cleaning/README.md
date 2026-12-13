# Window cleaning template

The window cleaners' page: light and cool, white cards on a pale tint, navy
headings in Outfit, one brand colour for the buttons (sky blue unless
`colors` says otherwise), 14px corners. It is the painting page's machinery
with a different hero, so it reads **the same data as `pressure-washing`**
and every site-kit script works unchanged.

**The hero is the thing**: the words beside their photo set behind glass in
a white frame. The right part of the glass is still grimy (the same photo
blurred, dulled and smudged, so no "before" photo is needed) and a squeegee
handle sits on the line between them. Drag it, with a finger or the mouse,
and the window comes clean; on load it wipes once by itself so people see
what it does. `images.hero` is that photo: a clean, sharp, wide shot of a
house front, a storefront or a window with light in it (optional
`position`). Without it the hero is the words alone on the tint.
`images.heroMobile` is not used.

Then, as on the painting page and on one background throughout: the quick
quote card; the strip of their wide gallery photos (`gallery.wide`, three
or more); services as rows that open with the open one's photo in a panel
beside them; their work; how it works as three white cards with big
numbers; about: their photo with a customer's words over its edge and the
"stars on Google" badge; six Google reviews; a band; the service area with
the real map and hours; FAQ; the quote form; a light footer.

Stored sites use it with `template: "window-cleaning"` (`POST /api/sites`,
rendered by `lib/detailing-page.ts`).

Data: everything in `demo-templates/pressure-washing/README.md` and the
painting page's extras (`services.panel`, `items[].tag`, `intro.label`,
`steps.items[].icon`), with the words already in the trade: the buttons say
"Get a free quote", the defaults are "What needs cleaning?", "Send a photo
of your windows" and "Happy with the shine?" (`quote.ask`,
`quote.textHint`, `quote.placeholder` and `reviews.ask` still override
them). `colors.cta` is the one colour that matters: buttons, the
highlighted words, the squeegee handle, icons.

Their own photos only, never stock. Icons for the rows: `window`, `house`,
`drop`, `gutter`, `sparkle`, `squeegee`, plus the rest of the sprite.
