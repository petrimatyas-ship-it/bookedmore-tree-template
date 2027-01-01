/**
 * Pictures that are there before the visitor is, on every template (1 January 2027, the owner: "make it
 * that the pictures open fast, because sometimes it's not that fast"). Put into the finished page, so a template needs nothing:
 *
 * - the hero is asked for in the first lines of the page, the phone's own or the laptop's;
 * - a section's pictures load two and a half screens before it (once the hero is there), also the ones the browser leaves for later because they are
 *   hidden: in a row that opens, further along in cards that swipe;
 * - on a phone a picture shown small comes 640 wide (a quarter of the bytes); tapped big, it opens at once and turns sharp;
 * - the photos of the service rows wait until the services are near, instead of racing the hero;
 * - until a picture is there its place is a light grey, never white with the words of its description.
 *
 * With data saving on, or on 2G and 3G, the browser's own lazy loading is left alone.
 */
const SCRIPT = `<style>.qw{background-color:rgba(120,126,132,.14)!important;color:transparent!important}</style><script>/* lib/fast-pictures.ts */(function(){
var d=document,n=navigator.connection||{},slow=n.saveData||/2g|3g/.test(n.effectiveType||''),R=Math.min(window.devicePixelRatio||1,3),phone=innerWidth<=760,S=/^(\\/f\\/[a-z0-9-]+\\/)w1080\\/([a-z0-9-]+\\.(?:webp|png|jpe?g))$/;
var L=[].slice.call(d.querySelectorAll('img[loading=lazy]')).filter(function(i){return !i.complete||!i.naturalWidth}),far=innerHeight+(slow?2600:1350);
L.forEach(function(i){var m=S.exec(i.getAttribute('src')||''),b=i.getBoundingClientRect();
if(m&&!/-kit\\/$/.test(m[1])){i.classList.add('qw');var ok=function(){i.classList.remove('qw')};i.addEventListener('load',ok);i.addEventListener('error',ok)}
if(m&&phone&&!i.srcset&&i.parentNode.nodeName!=='PICTURE'&&b.width>40&&b.top>far&&b.width*R<=700)i.srcset=m[1]+'w640/'+m[2]});
function big(i){var s=i.currentSrc||'';return /\\/w640\\//.test(s)?i.src:''}
d.addEventListener('pointerdown',function(e){var b=e.target.closest&&e.target.closest('button,a'),i=b&&b.querySelector('img'),s=i&&big(i);if(s)new Image().src=s},{passive:true});
d.addEventListener('click',function(){var m=d.querySelector('#lbx img'),s=m&&m.getAttribute('src')||'';if(!/\\/w640\\//.test(s))return;var b=s.replace('/w640/','/w1080/'),x=new Image();x.onload=function(){if(m.getAttribute('src')===s)m.src=b};x.src=b});
if(slow||!('IntersectionObserver' in window))return;
var G=[],P=[];L.forEach(function(i){var g=i.closest('section,footer')||i.parentNode,k=G.indexOf(g);if(k<0){k=G.push(g)-1;P.push([])}P[k].push(i)});
var o=new IntersectionObserver(function(E){E.forEach(function(e){if(!e.isIntersecting)return;o.unobserve(e.target);P[G.indexOf(e.target)].slice(0,14).forEach(function(i){if(i.complete&&i.naturalWidth)return;if(!i.offsetWidth)i.fetchPriority='low';i.loading='eager'})})},{rootMargin:'250% 0px 250% 0px'});
var on=0,go=function(){if(!on){on=1;G.forEach(function(g){o.observe(g)})}},H=[].slice.call(d.querySelectorAll('img[fetchpriority=high]')).filter(function(i){return !i.complete&&i.offsetWidth})[0];
if(H){H.addEventListener('load',go);H.addEventListener('error',go);setTimeout(go,4000)}else go()})();</script>`;

/** The photos of the service rows, as every template asks for them while the page still loads. */
const ROWS = /rows\.forEach\(function\(r\)\{var p=r\.getAttribute\('data-photo'\);if\(p\)\{var i=new Image\(\);i\.onload=function\(\)\{ready\[p\]=true\};i\.src=p\}\}\);/g;

/** The hero, asked for in the head: `<picture>` with a phone's source first, or one image for all. */
function heroPreload(html: string): string {
  const at = html.search(/<img\b[^>]*fetchpriority="high"/);
  if (at < 0) return "";
  const img = /^<img\b[^>]*>/.exec(html.slice(at))?.[0] ?? "", src = /\ssrc="([^"]+)"/.exec(img)?.[1];
  if (!src) return "";
  const open = html.lastIndexOf("<picture", at), within = open >= 0 && html.indexOf("</picture>", open) > at ? html.slice(open, at) : "";
  const sources = [...within.matchAll(/<source\b[^>]*>/g)].map((m) => m[0]);
  const asked = [...html.matchAll(/<link[^>]+rel="preload"[^>]+as="image"[^>]*>/g)].map((m) => m[0]).join("");
  const link = (href: string, media = "") => (asked.includes(`href="${href}"`) ? "" : `<link rel="preload" as="image" href="${href}"${media ? ` media="${media}"` : ""} fetchpriority="high">`);
  if (!sources.length) return link(src);
  const media = /\smedia="([^"]+)"/.exec(sources[0])?.[1], set = /\ssrcset="([^"\s,]+)"/.exec(sources[0])?.[1];
  // anything less simple than one phone picture and one for the rest is left to the browser
  const w = media && /^\((max|min)-width:\s*(\d+)px\)$/.exec(media);
  if (sources.length !== 1 || !set || !w) return "";
  return link(set, media) + link(src, w[1] === "max" ? `(min-width:${Number(w[2]) + 0.02}px)` : `(max-width:${Number(w[2]) - 0.02}px)`);
}

export function fastPictures(html: string): string {
  if (!html.includes("</body>")) return html;
  const preload = heroPreload(html);
  if (preload) html = html.replace(/<meta name="viewport"[^>]*>/, (m) => `${m}\n${preload}`);
  html = html.replace(
    ROWS,
    (all) =>
      `(function(go){if(!rows.length||!window.IntersectionObserver)return go();var o=new IntersectionObserver(function(e){if(e.some(function(x){return x.isIntersecting})){o.disconnect();go()}},{rootMargin:'250% 0px'});o.observe(rows[0])})(function(){${all}});`
  );
  return html.replace("</body>", () => `${SCRIPT}</body>`);
}
