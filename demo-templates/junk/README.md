# junk: junk removal, cleanouts, hauling

Grown from `handyman-photos`, so it reads **that data** (`demo-templates/handyman-photos/README.md`; no `belt`) with what is below.
Steps with photos (`steps.items[]`, up to five: `photo`, `alt`, `caption`, `said`) and the optional before and after slider
(`reveal`) are the ones of `demo-templates/remodel/README.md`; so are the rules for photos. `band.photo` is needed.

1. **Hero**: their colour across the top with two very short words (`h1a` "Junk", `h1b` "gone.", up to about 7 letters each),
   their loaded truck or trailer under it (`images.heroMobile` about 1.45:1). `colors.cta` is the whole block: their loudest
   colour, and black or white on it is worked out.
2. **The truck** `truck { service, things?, without?, yards?, h2?, intro? }`: people tap what has to go, it stacks up in the
   bed and says "About half a truck". The words are there already; `service` is the `services.items[].value` it ticks.
   - `things`: the list in order, from `sofa`, `mattress`, `fridge`, `washer`, `tv`, `boxes`, `bags`, `desk`, `table`, `yard`,
     `grill`, `hottub`, `tires`, `treadmill`. Left out: the first twelve. Twelve or six come out even.
   - `without`: what they do **not** take (many take no fridges or tires; look on their site).
   - `yards`: how much their truck holds in cubic yards, 15 when they do not say. `off: true` takes the truck out.
   What was tapped goes into the lead's notes ("2 x Sofa, Fridge. About ¼ of a truck"). It is a rough size and never a price.
3. Their jobs, services, steps, about, reviews, area, FAQ, form.

First data: Chucky Ducks (Midland, MI), built locally to make the page; not published.
