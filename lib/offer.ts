/**
 * The offer a prospect sees on their preview site: "How it works →" in the banner, the page behind it
 * (what we cover, what it costs, who we are, what happens next, a call to book; the owner's
 * words of 13 December 2026), and the $99 offer.
 *
 *   /<slug>/live    the offer, one phone screen: what they get, the price, Start now
 *                   (Stripe) and Ask me a question (a short form that emails the owner)
 *   /welcome        Stripe's success page: three questions that start the work
 *   who we are      morebookednow.com/about (ABOUT_URL), for "from where?" and "company information"
 *
 * One price only, and no phone-call option anywhere: the owner cannot take calls.
 * The Stripe Payment Link is the Vercel variable STRIPE_PAYMENT_LINK (one link for
 * every site); the site's slug goes with it as client_reference_id, so the payment
 * says who paid. Without the variable, Start now opens the question form instead.
 *
 * Every tap is recorded like the site's own (app/api/demo/track): cta:start-now and
 * cta:ask on the offer page, into the same visit as the site page the prospect came
 * from when the link carries it (?v=<visit>).
 */

export const PRICE = "$99";
/** The list price and setup fee, shown crossed out on the offer page: what the site would cost, not what they pay. */
export const WAS_PRICE = "$149";
export const SETUP_FEE = "$249";
/** The monthly price over a year, for the buyout block. */
export const YEAR = "$1,188";
export const REFUND_LINE = "Not happy in the first 30 days? Full refund, no questions asked.";
/** Who we are: MoreBookedNow's own about page (the preview banner and the offer link to it). */
export const ABOUT_URL = "https://morebookednow.com/about";
/** What they get, short: a bold lead and the line after it. Kept in line with the Stripe product description. */
export const INCLUDED: readonly (readonly [string, string])[] = [
  ["This site, on your own domain.", "A new one, or the one you already have."],
  ["Quote requests straight to you.", "Every form your customers send lands in your inbox, with their name, number and the job."],
  ["A 24/7 assistant on your site.", "It answers your customers' questions day and night and takes their details."],
  ["Found on Google.", "Set up for local search and connected to your Google Business Profile."],
  ["Changes and fixes whenever you need them.", "Hosting included. Tell us what to change and we do it."]
];

export const LIVE_LINE = "Live within 48 hours. Already have a domain? We move it over with one quick step from you.";

/** Where a paying site goes live first, within 48 hours: domingotreeservice.morebookednow.com. */
export const liveHost = (slug: string) => `${slug.replace(/[^a-z0-9]/g, "")}.morebookednow.com`;

/**
 * The address the owner invites to their domain (DELEGATE_EMAIL, else the owner inbox). Each
 * registrar's own way of letting someone else manage a domain, so nobody hands over a password.
 */
export const delegateEmail = () => (process.env.DELEGATE_EMAIL || process.env.OWNER_EMAIL || "hello@morebookednow.com").trim();

export const REGISTRARS = [
  ["godaddy", "GoDaddy"],
  ["namecheap", "Namecheap"],
  ["squarespace", "Squarespace"],
  ["wix", "Wix"],
  ["other", "Somewhere else"],
  ["unknown", "I don't know"]
] as const;
export type Registrar = (typeof REGISTRARS)[number][0];

/** The one quick step for a registrar, as plain lines (the page and the email both use them). */
export function domainGuide(registrar: string, email: string): { title: string; steps: string[]; note: string } {
  const never = "We never need your password, and you can remove our access any time.";
  switch (registrar) {
    case "godaddy":
      return { title: "GoDaddy: Delegate Access", steps: [
        "Sign in to GoDaddy and open your name at the top right, then Account Settings.",
        "Choose Delegate Access, then Invite to Access.",
        `Enter the name MoreBookedNow and the email ${email}.`,
        "Pick Products & Domains as the access level and send the invite."
      ], note: never };
    case "namecheap":
      return { title: "Namecheap: Share Access", steps: [
        "Sign in to Namecheap and open Domain List.",
        "Click Manage next to your domain, then the Sharing & Transfer tab.",
        `Under Share Access, enter ${email} and allow it to manage the domain's DNS.`,
        "Save. We get an invitation and accept it."
      ], note: never };
    case "squarespace":
      return { title: "Squarespace: add a contributor", steps: [
        "Sign in to Squarespace and open Domains.",
        "Click your domain, then Permissions (or Settings, then Permissions & Ownership).",
        `Invite ${email} as a contributor with permission to manage the domain.`
      ], note: never };
    case "wix":
      return { title: "Wix: invite a collaborator", steps: [
        "Sign in to Wix and open your site's dashboard.",
        "Go to Settings, then Roles & Permissions, then Invite People.",
        `Enter ${email} and choose a role that can manage domains (Admin), then send.`
      ], note: never };
    default:
      return { title: "We will find it for you", steps: [
        "Not sure where your domain is? That's fine: tell us the domain above and we look it up.",
        `We then send you the one step for that company: an invite to ${email}.`
      ], note: never };
  }
}

/**
 * MoreBookedNow's $99/month Payment Link (Stripe, live mode): recurring monthly, phone number
 * collected, after payment to /welcome?session_id={CHECKOUT_SESSION_ID}. Public by design;
 * STRIPE_PAYMENT_LINK on Vercel replaces it.
 */
export const DEFAULT_PAYMENT_LINK = "https://buy.stripe.com/7sY9AM63x5Pa7bDaj0cMM03";

/** Stripe's Payment Link with the site's slug, or null when none is set. */
export function paymentLink(slug: string): string | null {
  const raw = (process.env.STRIPE_PAYMENT_LINK || DEFAULT_PAYMENT_LINK).trim();
  if (!/^https:\/\/(buy|checkout)\.stripe\.com\//.test(raw)) return null;
  const url = new URL(raw);
  url.searchParams.set("client_reference_id", slug);
  return url.toString();
}

/** Text that goes into the page, escaped. Stored site names are already HTML-escaped; pass them as they are. */
export const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const STYLE = `
:root{--ink:#0f1f33;--soft:#4a5a6e;--muted:#6b7a8c;--line:#e2e8f0;--bg:#f5f7fa;--go:#16a34a;--go-d:#12803a;--blue:#1d4ed8}
*{box-sizing:border-box;margin:0;padding:0}
body{font:400 1rem/1.55 Inter,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:var(--ink);background:var(--bg);-webkit-text-size-adjust:100%}
a{color:inherit}
.wrap{max-width:560px;margin:0 auto;padding:18px 18px 40px}
.top{display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:.86rem;color:var(--muted);margin-bottom:16px}
.top a{color:var(--muted);text-decoration:none}
.top b{color:var(--ink)}
.card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:24px 20px;box-shadow:0 18px 40px -28px rgba(15,31,51,.45)}
h1{font-size:1.65rem;line-height:1.15;letter-spacing:-.02em}
.for{color:var(--muted);margin-top:6px;font-size:.95rem}
ul.ok{list-style:none;margin:20px 0;display:grid;gap:12px}
ul.ok li{display:flex;gap:10px;align-items:flex-start}
ul.ok li::before{content:"";flex:none;width:22px;height:22px;margin-top:1px;border-radius:50%;background:var(--go) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' fill='none' stroke='white' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M2.5 7.5l3 3 6-7'/%3E%3C/svg%3E") center/14px no-repeat}
.price{border-top:1px solid var(--line);padding-top:18px;margin-top:4px}
.price .now{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}
.price .now s{font-size:1.35rem;font-weight:700;color:var(--muted);text-decoration:line-through;text-decoration-color:#dc2626;text-decoration-thickness:2px}
.price .now b{font-size:2rem;letter-spacing:-.02em}
.price b small{font-size:1rem;font-weight:600;color:var(--muted)}
.price p{color:var(--soft);font-size:.95rem;margin-top:6px}
.price p s{color:var(--muted);text-decoration:line-through;text-decoration-color:#dc2626;text-decoration-thickness:1.5px}
.price p b{color:#14532d}
.fine{margin-top:14px;display:grid;gap:6px;font-size:.92rem;color:var(--soft)}
.fine p::before{content:"· ";color:var(--muted)}
.btns{display:grid;gap:10px;margin-top:22px}
.btn{display:flex;align-items:center;justify-content:center;min-height:54px;padding:12px 18px;border-radius:12px;border:2px solid transparent;font-family:inherit;font-size:1.05rem;font-weight:700;line-height:1.2;text-decoration:none;cursor:pointer;background:none}
.btn.go{background:var(--go);color:#fff}
.btn.go:hover{background:var(--go-d)}
.btn.q{border-color:var(--line);color:var(--ink);background:#fff}
form{display:grid;gap:12px;margin-top:18px}
form[hidden]{display:none}
label{display:grid;gap:6px;font-weight:600;font-size:.92rem}
input,textarea{font:inherit;width:100%;border:1.5px solid var(--line);border-radius:10px;padding:12px 13px;background:#fff;min-height:48px}
textarea{min-height:96px;resize:vertical}
input:focus,textarea:focus{outline:none;border-color:var(--blue)}
.radio{display:flex;gap:10px}
.radio label{display:flex;align-items:center;gap:8px;flex:1;border:1.5px solid var(--line);border-radius:10px;padding:12px;font-weight:600;cursor:pointer}
.radio input{width:auto;min-height:0}
.hp{position:absolute;left:-5000px}
.done{display:none;margin-top:16px;padding:14px;border-radius:10px;background:#ecfdf3;border:1px solid #b7e4c7;color:#14532d}
.done.err{background:#fef2f2;border-color:#fecaca;color:#7f1d1d}
h2.get{margin:20px 0 0;font-size:1.05rem}
ul.ok li b{display:block;color:var(--ink)}
ul.ok li{color:var(--soft);font-size:.95rem;line-height:1.45}
.promise{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.promise span{display:inline-flex;align-items:center;gap:6px;background:#ecfdf3;border:1px solid #b7e4c7;color:#14532d;font-weight:700;font-size:.9rem;padding:7px 12px;border-radius:999px}
.promise i{font-style:normal}
.dom{margin-top:10px;font-size:.88rem;color:var(--muted)}
.qa{margin-top:26px;padding-top:20px;border-top:1px solid var(--line)}
.qa h2{margin:0;font-size:1.05rem}
.qa>p{color:var(--soft);font-size:.93rem;margin-top:2px}
.msgs{margin-top:12px;display:flex;flex-direction:column;gap:8px;max-height:320px;overflow-y:auto;background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:12px}
.m{max-width:88%;padding:9px 12px;border-radius:12px;font-size:.93rem;line-height:1.45;white-space:pre-wrap}
.m.bot{background:#fff;border:1px solid var(--line);align-self:flex-start}
.m.me{background:var(--blue);color:#fff;align-self:flex-end}
.m.wait{color:var(--muted)}
.sugg{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.sugg button{border:1px solid var(--line);background:#fff;border-radius:999px;padding:7px 11px;font:600 .82rem/1.2 inherit;font-family:inherit;color:var(--blue);cursor:pointer}
form.chat{display:flex;gap:8px;margin-top:10px}
form.chat input{flex:1}
form.chat .btn{min-height:48px;width:56px;padding:0}
.write{margin-top:12px;font-size:.92rem;color:var(--soft)}
.lnk{border:0;background:none;padding:0;font:inherit;font-weight:700;color:var(--blue);text-decoration:underline;cursor:pointer}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.own{margin-top:22px;padding-top:16px;border-top:1px solid var(--line);font-size:.92rem;color:var(--soft)}
.own a{color:var(--blue);font-weight:700}
.buy.solo{margin-top:0;padding-top:0;border-top:0}
.buy.solo h1{color:var(--ink);margin-bottom:2px}
.buy.solo .for{margin-bottom:14px}
.buy{margin-top:26px;padding-top:20px;border-top:1px solid var(--line);font-size:.93rem;color:var(--soft)}
.buy h2{margin:0 0 8px;font-size:1.02rem;color:var(--ink)}
.buy p+p{margin-top:8px}
.buy form{margin-top:14px;gap:10px}
.buy .btn{min-height:48px;font-size:.98rem}
.buy .amt{display:flex;align-items:center;gap:8px;flex-wrap:wrap;color:var(--ink)}
.buy .cur{display:flex;align-items:center;border:1.5px solid var(--line);border-radius:10px;background:#fff;padding-left:12px;width:150px}
.buy .cur:focus-within{border-color:var(--blue)}
.buy .cur b{color:var(--muted)}
.buy .cur input{border:0;min-height:46px;padding:10px 10px 10px 4px;font-weight:700;width:100%}
.buy .cur input:focus{outline:none}
.foot{margin-top:18px;text-align:center;font-size:.85rem;color:var(--muted)}
.foot a{color:var(--muted)}
h2{font-size:1.1rem;margin-top:22px}
.card p+p{margin-top:10px}
`;

function page(title: string, body: string, script = "", extraStyle = ""): string {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="robots" content="noindex, nofollow"><title>${title}</title><style>${STYLE}${extraStyle}</style></head><body>${body}${script ? `<script>${script}</script>` : ""}</body></html>`;
}

/** Posts a short form to /api/owner-message and says how it went. */
const FORM_SCRIPT = `
function ownerForm(f,kind,extra,after){f.addEventListener('submit',async function(e){e.preventDefault();
  var d={kind:kind};[].forEach.call(f.elements,function(x){if(x.name&&(x.type!=='radio'||x.checked))d[x.name]=x.value});Object.assign(d,extra||{});
  var ok=f.parentNode.querySelector('.done'),b=f.querySelector('[type=submit]');b.disabled=true;
  try{var r=await fetch('/api/owner-message',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});if(!r.ok)throw 0;
    ok.className='done';ok.textContent=f.dataset.thanks;ok.style.display='block';f.hidden=true;if(after)after(d)}
  catch(_){ok.className='done err';ok.textContent='Sorry, that did not go through. Please try again in a minute.';ok.style.display='block';b.disabled=false}})}
`;

/** The visit log, as the site pages keep it: one event, attached to the visit the prospect came from. */
const TRACK_SCRIPT = (slug: string) => `
var SLUG=${JSON.stringify(slug)},VISIT=(new URLSearchParams(location.search).get('v')||'').replace(/[^a-z0-9]/g,'').slice(0,16);
function track(ev,val){var fresh=!VISIT;if(fresh)VISIT=Math.random().toString(36).slice(2,12);
  function one(e,v){var body=JSON.stringify({slug:SLUG,event:e,page:location.pathname,visit:VISIT,value:v});try{if(!(navigator.sendBeacon&&navigator.sendBeacon('/api/demo/track',new Blob([body],{type:'application/json'}))))fetch('/api/demo/track',{method:'POST',headers:{'Content-Type':'application/json'},body:body,keepalive:true})}catch(_){}}
  if(fresh)one('view');one(ev,val)}
`;

/** A few previews to show what we build, by trade: never the visitor's own. */
export const EXAMPLES: readonly (readonly [string, string])[] = [
  ["sublime-construction", "Roofing"],
  ["coreas-landscaping-services", "Landscaping"],
  ["caban-wash-restore", "Pressure washing"],
  ["ch-bross-painting", "Painting"]
];

/** The How it works page's own look: a quiet, editorial page, not a card in a box (the owner's word, 13 December 2026: "make it look professional"). */
const HOW_STYLE = `
.how{background:#fff;color:var(--ink)}
.how .wrap{max-width:760px;padding:0 24px 72px}
.how .bar{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:18px 0;border-bottom:1px solid var(--line);font-size:.86rem;color:var(--muted)}
.how .bar .mark{font-weight:700;letter-spacing:.14em;text-transform:uppercase;font-size:.78rem;color:var(--ink);text-decoration:none}
.how .bar a.back{color:var(--muted);text-decoration:none}
.how .hero{padding:56px 0 40px}
.how .eyebrow{font-size:.78rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.how h1{font-size:2.6rem;line-height:1.08;letter-spacing:-.03em;font-weight:700;margin-top:12px}
.how .lead{margin-top:22px;font-size:1.22rem;line-height:1.6;color:var(--soft);max-width:600px}
.how .lead b{color:var(--ink);font-weight:600}
.how .steps{border-top:1px solid var(--line)}
.how .step{display:grid;grid-template-columns:72px 1fr;gap:12px 24px;padding:34px 0;border-bottom:1px solid var(--line)}
.how .step .n{font-size:.82rem;font-weight:700;letter-spacing:.12em;color:var(--muted);padding-top:6px;font-variant-numeric:tabular-nums}
.how .step h2{font-size:1.32rem;letter-spacing:-.015em;font-weight:650;margin:0 0 10px}
.how .step p{font-size:1.06rem;line-height:1.7;color:var(--soft);max-width:580px}
.how .step p+p{margin-top:10px}
.how a.in{color:var(--ink);font-weight:600;text-decoration:underline;text-underline-offset:3px;text-decoration-color:#b9c3d0}
.how a.in:hover{text-decoration-color:var(--ink)}
.how .tag{display:inline-flex;align-items:baseline;gap:10px;margin:6px 0 14px}
.how .tag .was{font-size:1.2rem;color:var(--muted);text-decoration:line-through;text-decoration-thickness:1.5px}
.how .tag .amt{font-size:1.9rem;font-weight:700;letter-spacing:-.03em;line-height:1}
.how .tag .per{font-size:1rem;color:var(--muted)}
.how .ex{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:6px}
.how .ex a{display:block;padding:18px 18px 16px;border:1px solid var(--line);border-radius:14px;text-decoration:none;background:#fff;transition:border-color .15s}
.how .ex a:hover{border-color:#9aa8ba}
.how .ex a b{display:block;font-weight:650;font-size:1rem}
.how .ex a span{display:block;margin-top:6px;color:var(--muted);font-size:.9rem}
.how .cta{margin-top:40px;padding:34px 32px;border-radius:18px;background:var(--ink);color:#fff;display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap}
.how .cta h2{font-size:1.5rem;letter-spacing:-.02em;font-weight:650;margin:0}
.how .cta p{margin-top:6px;color:#b9c3d0;font-size:1rem}
.how .cta .btns{display:flex;gap:10px;margin:0;flex-wrap:wrap}
.how .btn{min-height:50px;padding:12px 22px;border-radius:12px;font-size:1rem;font-weight:650;border:1.5px solid transparent}
.how .btn.go{background:#fff;color:var(--ink)}
.how .btn.go:hover{background:#eef2f7}
.how .btn.q{border-color:rgba(255,255,255,.35);color:#fff;background:transparent}
.how .btn.q:hover{border-color:#fff}
.how .call{margin-top:48px;padding-top:40px;border-top:1px solid var(--line)}
.how .call h2{font-size:1.5rem;letter-spacing:-.02em;font-weight:650}
.how .call>p{margin-top:8px;font-size:1.06rem;color:var(--soft)}
.how .daysel{display:flex;gap:8px;margin-top:22px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}
.how .daysel button{flex:none;border:1.5px solid var(--line);background:#fff;border-radius:12px;padding:10px 14px;font:600 .92rem/1.25 inherit;font-family:inherit;color:var(--ink);cursor:pointer;text-align:left;min-width:92px}
.how .daysel button small{display:block;color:var(--muted);font-weight:500;font-size:.8rem}
.how .daysel button[aria-pressed=true]{border-color:var(--ink);background:var(--ink);color:#fff}
.how .daysel button[aria-pressed=true] small{color:#b9c3d0}
.how .slots{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:14px}
.how .slots button{border:1.5px solid var(--line);background:#fff;border-radius:12px;padding:12px 4px;font:600 1rem/1 inherit;font-family:inherit;color:var(--ink);cursor:pointer;min-height:48px;white-space:nowrap}
.how .slots button:hover{border-color:#9aa8ba}
.how .slots button[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:#fff}
.how .slots button:disabled{color:#b9c3d0;text-decoration:line-through;cursor:default;background:#f8fafc;border-color:#eef2f7}
.how .tz{font-size:.88rem;color:var(--muted);margin-top:12px}
.how #callf{margin-top:20px;max-width:460px}
.how #callf .btn{background:var(--ink);color:#fff}
.how label{font-size:.9rem}
.how input,.how textarea{border-radius:12px}
.how .qa{margin-top:48px;padding-top:40px;border-top:1px solid var(--line)}
.how .qa h2{font-size:1.5rem;letter-spacing:-.02em;font-weight:650}
.how .qa>p{font-size:1.06rem}
.how .qa .btn.go{background:var(--ink);color:#fff}
.how .sugg button{color:var(--ink);border-color:var(--line)}
.how .m.me{background:var(--ink)}
.how .msgs{background:#f8fafc}
.how .foot{margin-top:56px;padding-top:22px;border-top:1px solid var(--line);text-align:left;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
.how .foot a{text-decoration:none}
.how #askf .btn{background:var(--ink);color:#fff}
@media (max-width:640px){
  .how .wrap{padding:0 20px 56px}
  .how .hero{padding:40px 0 30px}
  .how h1{font-size:2.1rem}
  .how .lead{font-size:1.12rem}
  .how .step{grid-template-columns:1fr;gap:6px;padding:28px 0}
  .how .ex{grid-template-columns:1fr}
  .how .cta{padding:26px 22px}
  .how .cta .btns{width:100%}
  .how .cta .btn{flex:1;justify-content:center}
}
`;

/** The booking part of the How it works page and of /book: day buttons, free times, the form. Needs `track` and `SLUG`. */
const callScript = (slotsJson: string) => `
/* booking: the owner's evening, shown in their own time; one day at a time */
var SLOTS=${slotsJson},daysel=document.getElementById('daysel'),slotsEl=document.getElementById('slots'),cf=document.getElementById('callf'),picked='';
var zone='';try{zone=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(_){}
var dayFmt=new Intl.DateTimeFormat(undefined,{weekday:'long',month:'long',day:'numeric'}),wdFmt=new Intl.DateTimeFormat(undefined,{weekday:'short'}),mdFmt=new Intl.DateTimeFormat(undefined,{month:'short',day:'numeric'}),timeFmt=new Intl.DateTimeFormat(undefined,{hour:'numeric',minute:'2-digit'});
var groups={},order=[];SLOTS.forEach(function(s){var d=new Date(s[0]),k=dayFmt.format(d);if(!groups[k]){groups[k]=[];order.push(k)}groups[k].push(s)});
function showDay(k){[].forEach.call(daysel.children,function(x){x.setAttribute('aria-pressed',x.dataset.k===k?'true':'false')});slotsEl.innerHTML='';picked='';cf.hidden=true;
  groups[k].forEach(function(s){var bt=document.createElement('button');bt.type='button';bt.textContent=timeFmt.format(new Date(s[0]));bt.dataset.at=s[0];if(s[1]){bt.disabled=true;bt.title='Taken'}
    bt.addEventListener('click',function(){picked=s[0];[].forEach.call(slotsEl.children,function(x){x.setAttribute('aria-pressed',x===bt?'true':'false')});cf.hidden=false;track('cta:call-time');setTimeout(function(){var i=cf.querySelector('input[name=phone]');try{cf.scrollIntoView({block:'center',behavior:'smooth'})}catch(_){}i.focus()},150)});
    slotsEl.appendChild(bt)})}
order.forEach(function(k,i){var d=new Date(groups[k][0][0]),b=document.createElement('button');b.type='button';b.dataset.k=k;b.innerHTML=wdFmt.format(d)+'<small>'+mdFmt.format(d)+'</small>';b.addEventListener('click',function(){showDay(k)});daysel.appendChild(b)});
if(order.length)showDay(order[0]);else slotsEl.innerHTML='<p>No times free this week. Send me a message below and we will find one.</p>';
try{document.getElementById('tz').textContent='Times are shown in your time zone'+(zone?' ('+zone.replace(/_/g,' ')+')':'')+'.'}catch(_){}
cf.addEventListener('submit',async function(e){e.preventDefault();if(!picked)return;var b=cf.querySelector('[type=submit]'),ok=cf.parentNode.querySelector('.done');b.disabled=true;
  var d={kind:'call',slug:SLUG,at:picked,zone:zone};[].forEach.call(cf.elements,function(x){if(x.name)d[x.name]=x.value});
  try{var r=await fetch('/api/owner-message',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});
    if(r.status===409){ok.className='done err';ok.textContent='Sorry, that time was just taken. Please pick another.';ok.style.display='block';var t=slotsEl.querySelector('[data-at="'+picked+'"]');if(t){t.disabled=true;t.setAttribute('aria-pressed','false')}picked='';b.disabled=false;return}
    if(!r.ok)throw 0;track('cta:call-booked');
    ok.className='done';ok.textContent='Booked for '+dayFmt.format(new Date(d.at))+', '+timeFmt.format(new Date(d.at))+'. We will call you on '+d.phone+' from (469) 966-6609.';ok.style.display='block';cf.hidden=true;daysel.hidden=true;slotsEl.hidden=true}
  catch(_){ok.className='done err';ok.textContent='Sorry, that did not go through. Please try again in a minute.';ok.style.display='block';b.disabled=false}});
`;

export function offerPage(slug: string, businessHtml: string, calls: { slots: string[]; taken: Set<string> } = { slots: [], taken: new Set() }): string {
  const pay = paymentLink(slug);
  const examples = EXAMPLES.filter(([s]) => s !== slug).slice(0, 3);
  const slotsJson = JSON.stringify(calls.slots.map((t) => [t, calls.taken.has(t)]));
  const body = `<div class="how"><div class="wrap">
<div class="bar"><a class="mark" href="https://morebookednow.com" target="_blank" rel="noopener">MoreBookedNow</a><a class="back" href="/${slug}">&larr; Back to your preview</a></div>
<main>
  <section class="hero">
    <p class="eyebrow">How it works</p>
    <h1>A website for ${businessHtml}, built the way you want it.</h1>
    <p class="lead">What you&#39;re looking at is a preview. The real site is built the way you want it, with your photos, your services, your words, so it only gets better from here.</p>
  </section>

  <div class="steps">
    <section class="step">
      <div class="n">01</div>
      <div><h2>What we cover</h2>
      <p>We build the site for you. We do the hosting, the 24/7 booking assistant, every change you want and any update in the future. We handle all of it, so you don&#39;t have to worry about it. You focus on your job.</p></div>
    </section>
    <section class="step">
      <div class="n">02</div>
      <div><h2>What it costs</h2>
      <div class="tag"><span class="amt">${PRICE}</span><span class="was">${WAS_PRICE}</span><span class="per">a month</span></div>
      <p>$0 to start, cancel any month. If you&#39;d rather own the site outright, <a class="in" href="/${slug}/own">there&#39;s an option for that too</a>.</p></div>
    </section>
    <section class="step">
      <div class="n">03</div>
      <div><h2>Who we are</h2>
      <p>We&#39;re <a class="in" href="https://morebookednow.com" target="_blank" rel="noopener">MoreBookedNow</a>, a small team from Europe, working with US local businesses. Want to talk first? <a class="in" href="#call" id="tocall">Book a time</a> and we&#39;ll call you.</p></div>
    </section>
    <section class="step">
      <div class="n">04</div>
      <div><h2>What happens next</h2>
      <p>You send us the details and any photos you want on it. If you have a domain, we put the site on it, that&#39;s better for visibility. If you don&#39;t, we get one for you, nothing for you to do.</p></div>
    </section>
${examples.length ? `    <section class="step">
      <div class="n">05</div>
      <div><h2>A few we&#39;ve built</h2>
      <div class="ex">${examples.map(([s, trade]) => `<a href="/${s}" target="_blank" rel="noopener"><b>${esc(trade)}</b><span>View the site &rarr;</span></a>`).join("")}</div></div>
    </section>
` : ""}  </div>

  <section class="cta">
    <div><h2>Ready when you are.</h2><p>Live on your domain within days.</p></div>
    <div class="btns">
      ${pay ? `<a class="btn go" id="start" href="${esc(pay)}">Put it live</a>` : `<button type="button" class="btn go" id="start">Put it live</button>`}
      <a class="btn q" href="#call" id="tocall2">Book a call</a>
    </div>
  </section>

  <section class="call" id="call">
    <h2>Book a call</h2>
    <p>Pick a time that suits you. We&#39;ll call you then.</p>
    <div class="daysel" id="daysel" role="tablist" aria-label="Day"></div>
    <div class="slots" id="slots"></div>
    <p class="tz" id="tz"></p>
    <form id="callf" hidden data-thanks="">
      <label>Your name<input name="name" autocomplete="name" maxlength="120"></label>
      <label>Your phone<input name="phone" type="tel" autocomplete="tel" required maxlength="40"></label>
      <label>Your email, for a reminder<input name="email" type="email" autocomplete="email" maxlength="200"></label>
      <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button type="submit" class="btn">Book this time</button>
    </form>
    <div class="done" role="status"></div>
  </section>

  <section class="qa" aria-labelledby="qa-h">
    <h2 id="qa-h">Questions?</h2>
    <p>Ask here and get an answer right away.</p>
    <div class="msgs" id="msgs" role="log" aria-live="polite"><div class="m bot">Hi! Ask me anything about going live: what&#39;s included, the domain, or how changes work.</div></div>
    <div class="sugg" id="sugg"><button type="button">What&#39;s included?</button><button type="button">I already have a domain</button><button type="button">How do changes work?</button></div>
    <form class="chat" id="chat"><label class="sr" for="chatin">Your question</label><input id="chatin" maxlength="500" autocomplete="off" placeholder="Type your question"><button type="submit" class="btn go" aria-label="Send">&rarr;</button></form>
    <p class="write">Rather write to me? <button type="button" class="lnk" id="ask">Send me a message</button></p>
  </section>
  <form id="askf" hidden data-thanks="Thanks! Your message is on its way. You will get an answer by email, usually the same day.">
    <label>Your name<input name="name" autocomplete="name" maxlength="120"></label>
    <label>Your email<input name="email" type="email" autocomplete="email" required maxlength="200"></label>
    <label>Your message<textarea name="question" required maxlength="3000"${pay ? "" : ' placeholder="Tell me you want to start, or ask anything."'}></textarea></label>
    <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
    <button type="submit" class="btn">Send</button>
  </form>
  <div class="done" role="status"></div>
</main>
<p class="foot"><a href="https://morebookednow.com" target="_blank" rel="noopener">morebookednow.com</a><a href="${ABOUT_URL}">Who we are</a></p>
</div></div>`;
  const script = `${TRACK_SCRIPT(slug)}${FORM_SCRIPT}
var f=document.getElementById('askf');ownerForm(f,'question',{slug:SLUG});
function openAsk(){f.hidden=false;var i=f.querySelector('input[name=email]');try{f.scrollIntoView({block:'start',behavior:'smooth'})}catch(_){}setTimeout(function(){i.focus()},250)}
document.getElementById('ask').addEventListener('click',function(){track('cta:ask');openAsk()});
var ol=document.querySelector('a.in[href$="/own"]');if(ol)ol.addEventListener('click',function(){track('cta:own');ol.href='/'+SLUG+'/own?v='+VISIT});
['tocall','tocall2'].forEach(function(id){var a=document.getElementById(id);if(a)a.addEventListener('click',function(){track('cta:book-call')})});
${callScript(slotsJson)}/* questions: answered by the offer assistant (/api/offer-chat) */
var log=[],busy=false,msgs=document.getElementById('msgs'),ci=document.getElementById('chatin'),asked=false;
function say(t,c){var d=document.createElement('div');d.className='m '+c;d.textContent=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d}
async function ask(q){q=(q||'').trim();if(!q||busy)return;busy=true;if(!asked){asked=true;track('cta:offer-chat')}
  say(q,'me');log.push({role:'user',content:q});ci.value='';var w=say('…','bot wait');
  try{var r=await fetch('/api/offer-chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({slug:SLUG,messages:log.slice(-12)})});
    var d=await r.json().catch(function(){return{}});w.remove();
    if(r.ok&&d.reply){say(d.reply,'bot');log.push({role:'assistant',content:d.reply})}else say('Sorry, I cannot answer right now. Tap "Send me a message" below and I will reply by email.','bot')}
  catch(_){w.remove();say('Sorry, I cannot answer right now. Tap "Send me a message" below and I will reply by email.','bot')}
  busy=false}
document.getElementById('chat').addEventListener('submit',function(e){e.preventDefault();ask(ci.value)});
document.querySelectorAll('#sugg button').forEach(function(b){b.addEventListener('click',function(){ask(b.textContent)})});
var s=document.getElementById('start');s.addEventListener('click',function(e){track('cta:start-now');
  try{localStorage.setItem('mbn-start',JSON.stringify({slug:SLUG,at:Date.now()}))}catch(_){}
  if(s.tagName==='BUTTON'){openAsk()}});`;
  return page(`How it works | ${businessHtml}`, body, script, HOW_STYLE);
}

/** /<slug>/own: buying the site outright, name your price. Linked from the offer page; no payment here. */
/**
 * demo.morebookednow.com/book: the same call booking as a preview's How it
 * works page, for anyone coming from morebookednow.com, with their business
 * asked for since there is no preview behind it.
 */
export function bookPage(calls: { slots: string[]; taken: Set<string> }): string {
  const slotsJson = JSON.stringify(calls.slots.map((t) => [t, calls.taken.has(t)]));
  const body = `<div class="how"><div class="wrap">
<div class="bar"><a class="mark" href="https://morebookednow.com">MoreBookedNow</a><a class="back" href="https://morebookednow.com">&larr; Back to morebookednow.com</a></div>
<main>
  <section class="call" id="call" style="margin-top:0;border-top:0">
    <h2>Book a call</h2>
    <p>Pick a time that suits you. We&#39;ll call you then.</p>
    <div class="daysel" id="daysel" role="tablist" aria-label="Day"></div>
    <div class="slots" id="slots"></div>
    <p class="tz" id="tz"></p>
    <form id="callf" hidden data-thanks="">
      <label>Your name<input name="name" autocomplete="name" maxlength="120"></label>
      <label>Your business<input name="business" autocomplete="organization" maxlength="120"></label>
      <label>Your phone<input name="phone" type="tel" autocomplete="tel" required maxlength="40"></label>
      <label>Your email, for a reminder<input name="email" type="email" autocomplete="email" maxlength="200"></label>
      <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button type="submit" class="btn">Book this time</button>
    </form>
    <div class="done" role="status"></div>
  </section>
</main>
<p class="foot"><a href="https://morebookednow.com">morebookednow.com</a></p>
</div></div>`;
  const script = `var SLUG="";function track(){}
${callScript(slotsJson)}`;
  return page("Book a call | MoreBookedNow", body, script, HOW_STYLE);
}

export function ownPage(slug: string, businessHtml: string): string {
  const body = `<div class="wrap">
<div class="top"><a href="/${slug}/live">&larr; Back to the offer</a><span>MoreBookedNow</span></div>
<main class="card">
  <section class="buy solo">
    <h1>Want to own it instead?</h1>
    <p class="for">For <b>${businessHtml}</b></p>
    <p>On the monthly plan this site is ${PRICE} a month, ${YEAR} a year, with hosting, changes and fixes included.</p>
    <p>If you&#39;d rather buy it outright, tell me what it&#39;s worth to you. Buying it out means the site is yours; hosting and later changes aren&#39;t included.</p>
    <form id="buyf" data-thanks="Offer sent.">
      <label class="amt">I&#39;d pay <span class="cur"><b>$</b><input name="amount" type="text" inputmode="numeric" pattern="[0-9]{1,7}" required maxlength="7" autocomplete="off" aria-label="Amount in dollars"></span> once</label>
      <label>Your email<input name="email" type="email" autocomplete="email" required maxlength="200"></label>
      <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button type="submit" class="btn q">Send my offer &rarr;</button>
    </form>
    <div class="done" role="status"></div>
  </section>
</main>
<p class="foot"><a href="${ABOUT_URL}">Who we are</a></p>
</div>`;
  const script = `${TRACK_SCRIPT(slug)}${FORM_SCRIPT}
var bf=document.getElementById('buyf'),amt=bf.querySelector('[name=amount]');
amt.addEventListener('input',function(){var v=amt.value.replace(/[^0-9]/g,'');if(v!==amt.value)amt.value=v});
ownerForm(bf,'buyout',{slug:SLUG},function(d){track('cta:buyout',parseInt(d.amount,10))});
`;
  return page(`Own it | ${businessHtml}`, body, script);
}

export function welcomePage(): string {
  const email = delegateEmail();
  const guides = Object.fromEntries(REGISTRARS.map(([k]) => [k, domainGuide(k, email)]));
  const body = `<div class="wrap">
<div class="top"><b>MoreBookedNow</b><a href="${ABOUT_URL}">Who we are</a></div>
<main class="card">
  <h1>Thank you, you&#39;re in</h1>
  <p class="for" id="for">A few quick questions and we start on your site. It goes live within 48 hours<span id="host"></span>.</p>
  <form id="wf">
    <fieldset style="border:0;display:grid;gap:8px"><legend style="font-weight:600;font-size:.92rem;margin-bottom:6px">Do you have a domain?</legend>
      <div class="radio"><label><input type="radio" name="hasDomain" value="yes" required> Yes</label><label><input type="radio" name="hasDomain" value="no"> No, get me one</label></div></fieldset>
    <div id="dom" hidden style="display:grid;gap:12px">
      <label>Which one?<input name="domain" placeholder="yourbusiness.com" maxlength="200" autocapitalize="off"></label>
      <label>Where is it registered?<select name="registrar">${REGISTRARS.map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join("")}</select></label>
    </div>
    <label>Anything you&#39;d like changed?<textarea name="changes" maxlength="3000" placeholder="Photos, words, services, prices, anything"></textarea></label>
    <label>Best phone number for texts<input name="phone" type="tel" autocomplete="tel" required maxlength="40"></label>
    <label>Your email<input name="email" type="email" autocomplete="email" required maxlength="200"></label>
    <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
    <button type="submit" class="btn go">Send</button>
  </form>
  <div class="done" role="status"></div>
  <div id="guide" hidden></div>
</main>
</div>`;
  const script = `${FORM_SCRIPT}
var GUIDES=${JSON.stringify(guides).replace(/</g, "\\u003c")};
var q=new URLSearchParams(location.search),slug=(q.get('slug')||'').toLowerCase().replace(/[^a-z0-9-]/g,'');
try{var st=JSON.parse(localStorage.getItem('mbn-start')||'null');if(!slug&&st&&st.slug)slug=String(st.slug).replace(/[^a-z0-9-]/g,'')}catch(_){}
var host=slug?slug.replace(/[^a-z0-9]/g,'')+'.morebookednow.com':'';
if(host)document.getElementById('host').textContent=' at '+host;
var f=document.getElementById('wf'),dom=document.getElementById('dom');
f.addEventListener('change',function(){var y=f.querySelector('[name=hasDomain]:checked');dom.hidden=!(y&&y.value==='yes');dom.style.display=dom.hidden?'none':'grid'});dom.style.display='none';
f.dataset.thanks='Got it. Your site will be live within 48 hours'+(host?' at '+host:'')+'. We will be in touch as soon as it is.';
ownerForm(f,'new-customer',{slug:slug,session:(q.get('session_id')||'').slice(0,200)},function(d){
  if(d.hasDomain!=='yes')return;
  var g=GUIDES[d.registrar]||GUIDES.unknown,box=document.getElementById('guide');box.textContent='';
  var h=document.createElement('h2');h.textContent='One quick step for your domain: '+g.title;box.appendChild(h);
  var ol=document.createElement('ol');ol.style.cssText='margin:10px 0 0 20px;display:grid;gap:8px';
  g.steps.forEach(function(s){var li=document.createElement('li');li.textContent=s;ol.appendChild(li)});box.appendChild(ol);
  var n=document.createElement('p');n.style.cssText='margin-top:12px;font-weight:600';n.textContent=g.note;box.appendChild(n);
  var p=document.createElement('p');p.style.cssText='margin-top:12px;color:var(--muted);font-size:.9rem';p.textContent='We have emailed you these steps too. Once you send the invite, we move the site over to '+(d.domain||'your domain')+'.';box.appendChild(p);
  box.hidden=false});`;
  return page("Thank you | MoreBookedNow", body, script);
}
