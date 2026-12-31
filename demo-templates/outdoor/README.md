# outdoor: fences, decks, concrete

Grown from `handyman-photos`, so it reads **that data** (`demo-templates/handyman-photos/README.md`; no `belt`) with what is below.
Steps with photos (`steps.items[]`, up to five: `photo`, `alt`, `caption`, `said`) and the optional before and after slider
(`reveal`) are the ones of `demo-templates/remodel/README.md`; so are the rules for photos. `band.photo` is needed.

1. **Hero**: one of their jobs, whole. On phones the photo stands on top and the words under it, so the fence or the
   driveway has to be in the middle of `images.heroMobile` (about 9:8, 900 wide); `images.hero` about 1600 x 1100 with the
   job on the right. `h1a` and `h1b` one line each, up to about 13 letters ("A fence that" / "stays put.").
2. **The styles** `picker { h2, intro, items[] }`: names to tap ("Privacy", "Aluminum", "Pavers", "Composite"), each with a
   large photo of theirs, one line about it and a button. `items[] { key, title, label?, text, service, photo, alt,
   position? }`: only styles they really build, each with **their own photo** of it; without one it is left out, and fewer
   than three take the section away. What was picked goes into the lead's notes. No drawings (the owner took them out).
3. Their jobs, services, steps, about, reviews, area, FAQ, form.

First data: Brothers Fences (Jackson, GA) and JR Concrete (Brookhaven, GA), built locally to make the page; not published.
