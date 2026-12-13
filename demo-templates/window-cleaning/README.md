# Window cleaning template

The pressure-washing page, section for section, in the look of the big
window cleaning brands (Shack Shine, Window Genie): white, sky blue and deep
navy, Montserrat headings, pill buttons, round icons, centred section
headings, 14–16px corners, a lighter and bluer wash on the photo hero. It is
a copy of `demo-templates/pressure-washing/template.html` with that skin
and the trade's words, so it reads **the same data as `pressure-washing`**
and every site-kit script works unchanged.

Differences from the pressure-washing page:

- Colours: `--blue` is sky blue (#00a6e6) and the main button is navy
  (#013b60) instead of red; the hero's button is sky blue, the band's
  white. `colors { blue, blueD, sky, cta, ctaD, navy?, navyD? }` still
  override them, so a brand with its own colours keeps them.
- Under the quick quote card, a strip of their wide (landscape) gallery
  photos that runs round by itself, on phones too (`gallery.wide`, three or
  more, computed in `scripts/site-pages.mjs`); it pauses under a finger or
  the mouse, and a tap opens the photo big.
- How it works is the brands' numbered list: a big sky-blue number, the
  step beside it, a line between steps, a quote button under them.
- Reviews are speech bubbles: stars and the Google mark, the words, a tail,
  the name in capitals under it.
- The words: "Get a free quote", "What needs cleaning?", "Send a photo of
  your windows", "Happy with the shine?", and the locked pages' lines
  (`quote.ask`, `quote.textHint`, `quote.placeholder`, `reviews.ask` still
  override).

Stored sites use it with `template: "window-cleaning"` (`POST /api/sites`,
rendered by `lib/detailing-page.ts`). `images.hero`: their best wide photo
of a house, a storefront or the crew at work; `images.heroMobile` for an
upright one on phones. Their own photos only, never stock. Icons for the
cards: `window`, `house`, `drop`, `gutter`, `target`, plus the rest of the
sprite.
