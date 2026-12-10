// One simple page per sending domain (studio-domains.json: domain -> contact
// address), each its own name, colours, words and layout, none linking to
// another or to MoreBookedNow, so a visitor to the domain sees a small studio
// of its own (the owner's word, 10 December 2026: "I want 49 not connected").
// Writes public/st-<hash>/index.html and the hosts into own-domains.json.
// Run: node scripts/build-studio-pages.mjs
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync, rmSync, readdirSync } from "node:fs";

const domains = JSON.parse(readFileSync("studio-domains.json", "utf8"));
const h = (s, salt) => createHash("sha256").update(salt + "|" + s).digest().readUInt32BE(0);
const pick = (s, salt, list) => list[h(s, salt) % list.length];
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const NAMES = {
  "bizworksnow.com": "BizWorks Now", "businessflowteam.com": "Business Flow Team", "businesssolutionscrew.com": "Business Solutions Crew",
  "corvenlydigital.com": "Corvenly Digital", "digitalgrowthoperations.com": "Digital Growth Operations", "digitalsgrowth.com": "Digitals Growth",
  "getbizworks.com": "Get BizWorks", "growdeskpro.com": "GrowDesk Pro", "growwithdesk.com": "Grow With Desk",
  "novelbridgeworks.com": "Novel Bridge Works", "smartbusinessworkflow.com": "Smart Business Workflow", "teamgrowths.com": "Team Growths",
  "teamgrowthsystems.com": "Team Growth Systems", "yourdigitaloperations.com": "Your Digital Operations", "yoursdigitals.com": "Yours Digitals",
};
const WORD = { hq: "HQ", go: "Go", pro: "Pro", now: "Now" };
function nameOf(domain) {
  if (NAMES[domain]) return NAMES[domain];
  const base = domain.replace(/\.com$/, "");
  const m = /^(get|got|join|meet|team|try|use|with)?morebooked(.*)$/.exec(base);
  if (!m) return base;
  const cap = (w) => WORD[w] ?? w.charAt(0).toUpperCase() + w.slice(1);
  return [m[1] && cap(m[1]), "MoreBooked", m[2] && cap(m[2])].filter(Boolean).join(" ");
}

const PALETTES = [
  ["#0f3d3e", "#e8f1ee", "#c2410c"], ["#1e293b", "#f1f5f9", "#2563eb"], ["#3f2d1d", "#faf5ee", "#b45309"],
  ["#14213d", "#f6f7fb", "#e63946"], ["#1b4332", "#f0f7f2", "#40916c"], ["#2d1e3e", "#f7f3fb", "#7c3aed"],
  ["#222222", "#f5f5f4", "#0d9488"], ["#0b2545", "#eef4fb", "#f59e0b"],
];
const FONTS = [
  "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
  "Georgia, 'Times New Roman', serif",
  "'Trebuchet MS', 'Lucida Sans', Arial, sans-serif",
  "Verdana, Geneva, Tahoma, sans-serif",
];
const TAGLINES = [
  "Websites for local service businesses.", "Simple websites for the trades.", "Your work, online and easy to book.",
  "Websites that bring in the calls.", "Clean sites for busy contractors.", "Local businesses, found and booked.",
];
const INTROS = [
  "We build straightforward websites for roofers, painters, landscapers and other local trades, using the photos and reviews you already have.",
  "Most of our clients are too busy on jobs to think about a website. We put one together, keep it running, and you get back to work.",
  "A small studio helping service businesses look as good online as they do on the job.",
  "We make fast, mobile-friendly sites for local businesses, so customers can see your work and get in touch in seconds.",
  "From pressure washing to HVAC, we help local companies turn the people who find them on Google into booked jobs.",
  "We keep it simple: a clear site, your real reviews, and an easy way for customers to reach you.",
];
const SERVICES = [
  ["Website design", "A clean site built around your photos and reviews."],
  ["Mobile first", "Looks right and loads fast on every phone."],
  ["Online booking", "Customers can request a job any time of day."],
  ["Updates included", "New photos, prices or services, handled for you."],
  ["Google reviews", "Your best reviews front and center."],
  ["Hosting and domain", "Everything kept running, nothing to manage."],
];
const STEPS = [
  ["We look at your business", "We build a preview", "You decide"],
  ["Tell us what you do", "We put the site together", "It goes live"],
];
const CTAS = ["Get in touch", "Say hello", "Talk to us", "Contact us"];

function page(domain, contact) {
  const name = nameOf(domain);
  const [ink, paper, accent] = pick(domain, "pal", PALETTES);
  const font = pick(domain, "font", FONTS);
  const layout = h(domain, "layout") % 3;
  const tagline = pick(domain, "tag", TAGLINES);
  const intro = pick(domain, "intro", INTROS);
  const start = h(domain, "svc") % SERVICES.length;
  const services = [0, 1, 2].map((k) => SERVICES[(start + k * 2) % SERVICES.length]);
  const steps = pick(domain, "steps", STEPS);
  const cta = pick(domain, "cta", CTAS);
  const [user, host] = contact.split("@");
  const year = 2026;
  const hero =
    layout === 0
      ? `<header class="hero c"><p class="brand">${esc(name)}</p><h1>${esc(tagline)}</h1><p class="lead">${esc(intro)}</p><a class="btn" href="#contact">${esc(cta)}</a></header>`
      : layout === 1
        ? `<header class="hero split"><div><p class="brand">${esc(name)}</p><h1>${esc(tagline)}</h1></div><div><p class="lead">${esc(intro)}</p><a class="btn" href="#contact">${esc(cta)}</a></div></header>`
        : `<header class="hero card"><div class="box"><p class="brand">${esc(name)}</p><h1>${esc(tagline)}</h1><p class="lead">${esc(intro)}</p><a class="btn" href="#contact">${esc(cta)}</a></div></header>`;
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(name)} | ${esc(tagline.replace(/\.$/, ""))}</title>
<meta name="description" content="${esc(intro)}">
<style>
:root{--ink:${ink};--paper:${paper};--accent:${accent}}
*{box-sizing:border-box}body{margin:0;font-family:${font};color:var(--ink);background:var(--paper);line-height:1.6}
.wrap{max-width:980px;margin:0 auto;padding:0 20px}
.hero{padding:72px 20px 56px;max-width:980px;margin:0 auto}.hero.c{text-align:center}.hero.c .lead{margin:0 auto 28px}
.hero.split{display:grid;gap:32px;grid-template-columns:1fr 1fr;align-items:end}@media(max-width:720px){.hero.split{grid-template-columns:1fr}}
.hero.card .box{background:#fff;border-radius:18px;padding:40px;box-shadow:0 10px 30px rgba(0,0,0,.06)}
.brand{font-weight:700;letter-spacing:.08em;text-transform:uppercase;font-size:13px;color:var(--accent);margin:0 0 12px}
h1{font-size:clamp(30px,5vw,48px);line-height:1.15;margin:0 0 16px}.lead{font-size:18px;max-width:560px;margin:0 0 28px;opacity:.85}
.btn{display:inline-block;background:var(--accent);color:#fff;text-decoration:none;padding:12px 22px;border-radius:999px;font-weight:600}
section{padding:40px 0}h2{font-size:24px;margin:0 0 20px}
.grid{display:grid;gap:16px;grid-template-columns:repeat(3,1fr)}@media(max-width:720px){.grid{grid-template-columns:1fr}}
.item{background:#fff;border-radius:14px;padding:20px}.item b{display:block;margin-bottom:6px}
ol{padding-left:20px;margin:0}ol li{margin:6px 0}
footer{padding:32px 0 48px;font-size:14px;opacity:.7}
</style></head>
<body>
${hero}
<main class="wrap">
<section><h2>What we do</h2><div class="grid">${services.map(([t, d]) => `<div class="item"><b>${esc(t)}</b>${esc(d)}</div>`).join("")}</div></section>
<section><h2>How it works</h2><ol>${steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol></section>
<section id="contact"><h2>${esc(cta)}</h2><p>Email us at <a id="m" href="#">${esc(user)} [at] ${esc(host)}</a> and we'll get back to you within a day.</p></section>
</main>
<footer class="wrap">&copy; ${year} ${esc(name)}</footer>
<script>(function(){var u=${JSON.stringify(user)},d=${JSON.stringify(host)},a=document.getElementById('m');a.textContent=u+'@'+d;a.href='mailto:'+u+'@'+d;})();</script>
</body></html>
`;
}

const slugOf = (domain) => "st-" + createHash("sha256").update(domain).digest("hex").slice(0, 10);
for (const dir of readdirSync("public")) if (/^st-[0-9a-f]{10}$/.test(dir)) rmSync(`public/${dir}`, { recursive: true });
const own = JSON.parse(readFileSync("own-domains.json", "utf8"));
for (const k of Object.keys(own)) if (/^st-[0-9a-f]{10}$/.test(own[k])) delete own[k];
for (const [domain, contact] of Object.entries(domains)) {
  const slug = slugOf(domain);
  mkdirSync(`public/${slug}`, { recursive: true });
  writeFileSync(`public/${slug}/index.html`, page(domain, contact));
  own[domain] = slug;
  own["www." + domain] = slug;
}
writeFileSync("own-domains.json", JSON.stringify(own, null, 2) + "\n");
console.log(`${Object.keys(domains).length} pages written`);
