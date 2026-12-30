# Handyman template

For handymen and home repair: many small jobs, one person, and usually few good photos, so the page
does not lean on photos. Its idea is the to-do list. Made from the painting page's brush look
(`demo-templates/painting/`), with its own font, form and drawings.

- **The hero's note.** The quote form is a sheet from a notepad (ruled paper, a strip of tape in the
  site's colour). Its first step is the jobs with boxes to tick, several at once; the button then says
  "Get a price for 2 jobs", and the ZIP step repeats them. The note at the end of the page is the same
  form and keeps the same ticks. In the services, "Add it to my list" ticks that job.
- **The headline** ends in a tick drawn by hand: write `hero.h1a` / `hero.h1b` so that fits
  ("Your to-do list," / "done.").
- **Three steps** are pencil drawings with the site's own colour in them, from the shared kit
  `/f/handyman-kit/` (`lib/handy-look.ts`; `step-n` the pencil, `step-n-a` where the colour goes). The
  title's second line is on the blade of a tape measure: keep `steps.h2b` to 12 letters.
- **Two breaks** in the one light background: the strip is a tape blade with its marks, the reviews
  are cut out with saw teeth.
- **Stars** are filled as far as the score goes, and the rating is on the hero only from 4.7 up.

Data: the same as `pressure-washing`, plus `services.panel { file, alt, caption }` (the photo beside the
rows on a wide screen), `items[].photo` where they have one, `quote.ask`, `quote.zip` (an example),
three `steps.items` each with a `more`, `colors.heroAccent` (the tick on the photo: a light version of
their colour). The hero photo is one of their own, a person at work before a torn-up room.
