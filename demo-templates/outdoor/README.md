# outdoor: fences, decks, concrete

Grown from `handyman-photos`, so it reads **that data** (`demo-templates/handyman-photos/README.md`; no `belt`) with what is below.
Steps with photos (`steps.items[]`, up to five: `photo`, `alt`, `caption`, `said`) and the optional before and after slider
(`reveal`) are the ones of `demo-templates/remodel/README.md`; so are the rules for photos. `band.photo` is needed.

1. **Hero**: one of their jobs, whole. On phones the photo stands on top and the words under it, so the fence or the
   driveway has to be in the middle of `images.heroMobile` (about 9:8, 900 wide); `images.hero` about 1600 x 1100 with the
   job on the right. `h1a` and `h1b` one line each, up to about 13 letters ("A fence that" / "stays put.").
2. **The picker** `picker { kind, h2, intro, items[], heights? }`: a drawn house with the thing they build in front of it.
   `kind` and the styles (`items[].key`) that are drawn (`lib/outdoor-look.ts`):
   - `fence`: `privacy`, `vinyl`, `picket`, `ranch` (four boards), `crossbuck`, `aluminum`, `chainlink`. Three heights with a
     person and a dog beside them; `heights: [4, 6]` changes them (feet, the highest is on from the start), one height takes
     the buttons away.
   - `concrete`: `broom`, `smooth`, `aggregate`, `stamped`, `pavers`, `stained`
   - `deck`: `wood`, `stained`, `composite`, `covered`, `screened`
   `items[] { key, title, label?, text, service, photo, alt, position? }`: **only styles they really build**, each with their
   own photo of it when there is one. Fewer than three: the picker stays away. What is picked ("Aluminum, 4 ft") goes into
   the lead's notes. A company that does two kinds gets the one it does most; the other is in the services.
3. Their jobs, services, steps, about, reviews, area, FAQ, form.

First data: Brothers Fences (Jackson, GA) and JR Concrete (Brookhaven, GA), built locally to make the page; not published.
