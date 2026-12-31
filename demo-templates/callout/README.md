# callout: plumbers, septic companies, electricians

Grown from `handyman-photos`, so it reads **that data** (`demo-templates/handyman-photos/README.md`; no `belt`) with what is below.
Steps with photos (`steps.items[]`, up to five: `photo`, `alt`, `caption`, `said`) and the optional before and after slider
(`reveal`) are the ones of `demo-templates/remodel/README.md`; so are the rules for photos. `band.photo` is needed.

1. **Hero**: their truck or one of their people at work (`images.heroMobile` about 3:2), and the phone number as the biggest
   thing on the screen. "Any hour", "24/7" and "on the way" only when they say they are open around the clock; otherwise
   words that hold for them ("Fixed today." only if they promise it).
2. **What's wrong?** `now { trades[], items?, h2?, intro? }`: a tap on a problem says what to do right now, with the phone
   number under it, and a house cut open shows where. `trades`: one or more of `plumbing`, `septic`, `electric`; the
   drawing shows the pipes, the tank and the wires of those only. `items[] { key, service }` picks the problems and the
   service each one ticks:
   - plumbing: `leak`, `toilet`, `drain`, `hotwater` · septic: `sewage`, `wetyard`, `pump` · electric: `burning`, `breaker`,
     `outage`, `outlet`
   Left out: all of their trades. Urgent ones (red dot) come first and have no "Not urgent?" link.
   **What to do stands in `lib/callout-look.ts`, never in a site's data.** It is safety advice and the same for everyone:
   only what a person can do without opening anything. Do not write new steps for one site.
3. Their jobs, services, steps, about, reviews, area, FAQ, form.

First data: Steady Flo Plumbing & Septic (Central Georgia), built locally to make the page; not published.
