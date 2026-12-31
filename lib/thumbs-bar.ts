/**
 * The thumbs strip at the foot of a preview: "Like the site?" with a thumbs
 * up and a thumbs down, put into every rendered preview (lib/detailing-page.ts)
 * and never into a site on its own domain. Thin and light, not a box over the
 * page (the owner's word, 16 December 2026: "it shouldn't be like a black box,
 * too strong"), sticky once shown. It stays hidden until they have been on the
 * page half a minute or scrolled past the middle, then stays. A thumbs up says
 * "Great, we'll be in touch." and goes; a thumbs down asks "What would you
 * change?" with a box they can leave empty. Each goes to /api/demo/track as a
 * visit event (cta:like, cta:dislike, cta:change with the words), which tells
 * Replymint, and is remembered in the browser so the strip asks once.
 */
export function thumbsBar(slug: string): string {
  const s = JSON.stringify(slug);
  return `<div class="mbn-th" id="mbn-th" hidden role="region" aria-label="Like the site?">
<span class="mbn-th-q">Like the site?</span>
<span class="mbn-th-b"><button type="button" data-th="up" aria-label="Thumbs up">&#128077;</button><button type="button" data-th="down" aria-label="Thumbs down">&#128078;</button></span>
<form class="mbn-th-f" hidden><input maxlength="300" placeholder="What would you change?" aria-label="What would you change?" autocomplete="off"><button type="submit">Send</button></form>
</div>
<style>
.mbn-th{position:fixed;left:14px;right:88px;bottom:14px;z-index:44;display:flex;align-items:center;gap:10px;padding:8px 10px 8px 14px;max-width:440px;background:rgba(255,255,255,.9);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border:1px solid rgba(15,23,42,.12);border-radius:16px;box-shadow:0 8px 28px rgba(15,23,42,.14);font:600 15px/1.2 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#0f172a;opacity:0;transform:translateY(8px);transition:opacity .25s,transform .25s}
.mbn-th.on{opacity:1;transform:none}
.mbn-th[hidden]{display:none}
.mbn-th-q{flex:1;min-width:0}
.mbn-th-q[hidden]{display:none}
.mbn-th-b{display:flex;gap:6px}
.mbn-th-b[hidden]{display:none}
.mbn-th-b button{width:40px;height:40px;border-radius:50%;border:1px solid rgba(15,23,42,.12);background:#fff;font-size:20px;line-height:1;cursor:pointer;display:grid;place-items:center;padding:0}
.mbn-th-b button:active{transform:scale(.94)}
.mbn-th-f{display:flex;gap:6px;flex:1;min-width:0}
.mbn-th-f[hidden]{display:none}
.mbn-th-f input{flex:1;min-width:0;height:38px;border:1px solid rgba(15,23,42,.15);border-radius:10px;padding:0 10px;font:500 15px system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#0f172a;background:#fff}
.mbn-th-f button{height:38px;padding:0 14px;border:0;border-radius:10px;background:#0f172a;color:#fff;font:600 14px system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;cursor:pointer}
@media(min-width:900px){.mbn-th{left:auto;right:114px;bottom:22px;width:400px}}
@media(prefers-reduced-motion:reduce){.mbn-th{transition:none}}
</style>
<script>
(function(){var slug=${s},key='mbn-thumbs:'+slug,el=document.getElementById('mbn-th');if(!el)return;
try{if(localStorage.getItem(key))return}catch(e){}
var visit=(window.__mbnVisit=window.__mbnVisit||Math.random().toString(36).slice(2,12));
function send(ev,text){var body=JSON.stringify({slug:slug,event:ev,page:location.pathname,visit:visit,text:text});
  try{if(!(navigator.sendBeacon&&navigator.sendBeacon('/api/demo/track',new Blob([body],{type:'application/json'}))))
    fetch('/api/demo/track',{method:'POST',headers:{'Content-Type':'application/json'},body:body,keepalive:true})}catch(e){}}
var shown=false;
function show(){if(shown)return;shown=true;
  var mb=document.querySelector('.mbar');if(mb&&innerWidth<900&&getComputedStyle(mb).display!=='none')el.style.bottom=(mb.offsetHeight+10)+'px';
  el.hidden=false;requestAnimationFrame(function(){el.classList.add('on')})}
setTimeout(show,30000);
function onScroll(){var d=document.documentElement,h=d.scrollHeight-innerHeight;if(h>0&&scrollY/h>=.5)show()}
addEventListener('scroll',onScroll,{passive:true});
var q=el.querySelector('.mbn-th-q'),b=el.querySelector('.mbn-th-b'),f=el.querySelector('.mbn-th-f');
function done(msg,ms){q.hidden=false;q.textContent=msg;b.hidden=true;f.hidden=true;try{localStorage.setItem(key,'1')}catch(e){}
  setTimeout(function(){el.classList.remove('on');setTimeout(function(){el.hidden=true},300)},ms)}
b.addEventListener('click',function(e){var t=e.target.closest('button');if(!t)return;
  if(t.getAttribute('data-th')==='up'){send('cta:like');done("Great, we'll be in touch.",4000)}
  else{send('cta:dislike');q.hidden=true;b.hidden=true;f.hidden=false;try{f.querySelector('input').focus()}catch(e){}}});
f.addEventListener('submit',function(e){e.preventDefault();var v=f.querySelector('input').value.trim();if(v)send('cta:change',v);done('Thanks.',2500)});
})();
</script>`;
}
