# Handyman template: the open house

For handymen and home repair. A handyman does a bit of everything, so the page shows all of it in one
picture: a house with its front wall off. It needs no good photos of theirs. The feel is sturdy and
practical, not the painter's soft one: their own colour in one solid block, big heavy letters, eyebrows
from a label maker, plates held by screws, buttons with an edge.

- **The house** is the hero. Tapping a room brings the house closer to it and opens a card: what they do
  there, "Free estimate" and "Learn more". The headline is a question ("What needs fixing?").
- **Rooms, not a list of services.** The same rooms follow with a picture each and "Add"; a bar then
  says "Free estimate for 2 jobs".
- A tapped room zooms in as it is. No broken-then-fixed effect there: the owner tried it and took it out.
- **The form** opens as a sheet over the page wherever "Get a free estimate" is tapped, with those rooms
  ticked; the same form is at the end.
- **Three steps** are a text conversation: a photo of a crooked cabinet door, the price, the door fixed.
- **The strip** is a wall of tools; the yellow on them turns into their colour.

Everything shared is in `/f/handyman-kit/` and is made, not their work: `house` (phones), `hero-wide` and
`fence` (from 601px), `room-*`, `tools` / `hero-tools` with `-a` masks, `broken`, `fixed`, `screw-*`. Where
each room is on the pictures is in `lib/handy-look.ts`; a new house picture means measuring those again.

Data: the same as `pressure-washing`, plus

- `rooms.items`: `{ room, title, text, service, photo?, alt? }`. `room` is one of `kitchen`, `bathroom`,
  `bedroom`, `living`, `windows`, `porch`, `yard`, `driveway`; `service` is the service it belongs to
  (`services.items[].value`). Only rooms where they really do something, `text` one short line of theirs.
  `driveway` has no picture in the kit, so give it a photo of theirs or leave it out. Without `rooms`
  they are worked out from the services' names.
- **Theirs first.** Use every usable photo they have; the kit's rooms are for a handyman with none. As soon
  as one room has a `photo` of theirs, the rooms with photos are shown big and the others become rows that
  open (nothing made is shown there). `rooms.items[].label` is the tag on the photo ("Walls reframed"),
  `points` a short list in a row, `said: { text, name }` a customer's words about that job.
- **The hero is about what this one does**, in the text alone (no new pictures): `hero.lead` is one short sentence
  that names two jobs from their reviews or photos, one big and one small or one unusual ("From rotten floors to storm
  shutters, tap what you need."), never the same two for everyone and never the price. Each spot on the house
  opens a **service**: `rooms.items[].title` is "Hurricane prep" on the attic window or "Furniture assembly" in the
  bedroom, not "Bedroom", with one line about that place. Leave out rooms nothing of theirs belongs to.
- `rooms.fold: true` (**use this**): under the house come their **real services** (`services.items`: "Hurricane prep",
  "Lawn care"), never the rooms ("Kitchen", "Living room"), each a row that opens with its picture, `points`, `said`
  and "Free estimate"; the form offers the same list. The rooms are only the spots on the house. A service without a
  `photo` gets the picture of the room it belongs to, or `pic` (`/f/handyman-kit/w1080/svc-storm.webp` for storm
  shutters). `short` is its name in the row and the form. The title then reads like "What David does."
- `rooms.cards: true`: all rooms as equal cards (the kit's pictures, theirs where a room has a `photo`), no
  big photos and no rows.
- **The board**, after the work: a wooden board across the page, a hammer that drives a nail into it when it scrolls
  into view, and two short lines burned in, `cut: {a, b}` ("Big or small," / "David fixes it."; plain words, no sayings or puns), then the phone number. The pictures
  are shared (`/f/handyman-kit/hammer.webp`, `nail.webp`, `board.webp`).
- `rooms.more`: the title above the rows ("He also does").
- `gallery.off: true` when their few photos are already shown in the rooms, so none shows twice. The gallery
  page stays.
- `hero.face: { file, alt, name }` (leave it out on new sites, the owner does not want the person on the
  hero): a square crop of the owner's face from a photo of theirs, with
  `hero.kicker` under the name. Only when we know it is them.
- `steps.broken` / `steps.fixed: { file, alt }`: the same job of theirs before and after, in place of the
  cabinet door. `steps.chat: { ask, yes, more, price }` are the messages, about that job.
- `band.title` can be a customer's words in quotes, with `band.by` ("Carl L., Google review") and the stars.
- `intro.paras`: what their reviews tell about them, with names and what happened, not a list of services.
  `images.about` with `full: true` shows a wide photo whole: their truck, their crew.
- `rooms.other`: the line on the "Something else?" card.
- `band.title` short and loud ("One call. Every tool."); `steps.items`: three, a title and a line each.
- `images.about`: the owner or the crew at work. `images.hero` is not shown on the home page.
