# Demo templates

One folder per template (`detailing`, `pressure-washing`, `cleaning`, `landscaping`, `contractor`, `remodel`, ...), each with its
`template.html` and a README listing its data. Stored sites render from them at request time (`lib/detailing-page.ts`).

## The preview's offer (every template)

Every stored site is a preview for the business that replied, and carries the same offer for its owner
(`lib/offer.ts`):

- The banner: "Preview website made for <Business> by MoreBookedNow" (to morebookednow.com/about) and a green
  **Make it live →** button (no price on it; the price is on the offer page) (to `/<slug>/live`, the offer page).
- The locked pages' "See what's included" and the chat's "Get it running on my site" open the same offer page.
- The estimate form on a preview answers the owner: "This is how your customers' requests will reach you,
  straight to your phone."
- Taps on Make it live, Start now and Ask me a question go into the site's visit log (`cta:make-live`,
  `cta:start-now`, `cta:ask`), with the scrolls and estimate taps.

A whole site (`pages: true`) stays one page while it is a preview: the menu, the footer and every "see all" link open
the locked box ("unlocks when your site goes live", to the offer page), and its other addresses send visitors back to the
home page. The pages are still built and checked when the site is stored. Once it is bought, set `live: true` in its data
and republish: every page opens (`lib/detailing-page.ts`, `isLocked` / `renderVisit`).

On the home page the gallery and the reviews come right after the
hero, inside the first phone screens. On phones the chat bubble is smaller and tucked into the corner.

After payment (`/welcome`): the site goes live within 48 hours on `<slug without dashes>.morebookednow.com` (add it to
`own-domains.json` and the Vercel project's domains, as for domingotreeservice). The form asks whether they have a domain
and where it is registered (GoDaddy, Namecheap, Squarespace, Wix, other, don't know), then shows that registrar's one
step (delegate or shared access, inviting `DELEGATE_EMAIL`, else `OWNER_EMAIL`; never a password) and emails it to them.

Vercel variables: `STRIPE_PAYMENT_LINK` (optional: replaces the $99/month Payment Link written in `lib/offer.ts`; the slug goes with it as
`client_reference_id`; its "after payment" URL should be `https://demo.morebookednow.com/welcome?session_id={CHECKOUT_SESSION_ID}`; the welcome page knows the site from the Start now tap in the same browser, and the session id ties the answers to the payment), and the lead
email ones (`RESEND_API_KEY`, `LEADS_FROM`, `OWNER_EMAIL`) for the question and new-customer forms.
