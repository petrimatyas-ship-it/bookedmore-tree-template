/* Cleaning film: a 31 second film of a house being cleaned, with labels to tap, a list of services and pop-ups.
   Put <div class="cleaning-film" data-services="roof,walls,drive"></div> on the page. See READ-ME-FIRST.txt. */
(()=>{
/* the services. All texts here can be changed; keep each id. */
const SERVICES=[
 {
  "id": "roof",
  "name": "Roof soft wash",
  "short": "Soap and gentle water. Never a strong jet.",
  "best": "Shingle and tile roofs",
  "how": "Soap goes on with very little pressure. It loosens the growth, then a light rinse takes it away. A strong jet would knock off the grit that protects the shingles.",
  "signs": "Black streaks or moss on the shingles.",
  "notFor": "Loose or broken shingles. Those need a repair first."
 },
 {
  "id": "walls",
  "name": "House soft wash",
  "short": "Foam loosens the green growth, then rinses off.",
  "best": "Siding, stucco and painted brick",
  "how": "Foam clings to the wall and loosens the green growth. A gentle rinse takes both off, without pushing water in behind the siding.",
  "signs": "The shady side of the house looks green.",
  "notFor": "Walls with open cracks or gaps. Seal those first."
 },
 {
  "id": "glass",
  "name": "Pure water windows",
  "short": "Filtered water and a soft brush, so no spots.",
  "best": "Windows, upstairs too",
  "how": "Filtered water runs through a soft brush on a long pole. It has no minerals in it, so the glass dries without spots.",
  "signs": "Spots and streaks are still there after it rains.",
  "notFor": "Paint drops and stickers. Those need a scraper first."
 },
 {
  "id": "path",
  "name": "Pressure washing",
  "short": "A strong, narrow jet for hard surfaces.",
  "best": "Stone, brick and concrete",
  "how": "A strong, narrow jet strips dirt and moss off hard stone.",
  "signs": "The path looks dark, or it is slippery when wet.",
  "notFor": "Roofs, siding and soft wood. It can damage all three."
 },
 {
  "id": "drive",
  "name": "Surface cleaner",
  "short": "Jets spin under a cover for an even finish.",
  "best": "Driveways, patios and parking lots",
  "how": "Jets spin under a round cover, so a big area comes up evenly, with no zigzag lines.",
  "signs": "A big driveway or patio has turned grey.",
  "notFor": "Steps and tight corners. We do those with a hand jet."
 },
 {
  "id": "oil",
  "name": "Hot water degreasing",
  "short": "Heat breaks up oil that cold water leaves behind.",
  "best": "Garage floors and parking spots",
  "how": "Heat loosens oil and grease so the water can carry it off. Old stains may fade a lot but not vanish.",
  "signs": "Dark drips where the car is parked.",
  "notFor": "Vinyl siding. Too much heat can warp it."
 },
 {
  "id": "rust",
  "name": "Rust removal",
  "short": "A special cleaner, because pressure alone usually fails.",
  "best": "Orange stains on concrete",
  "how": "A cleaner made for rust breaks the stain down, then we rinse it off. Pressure alone usually leaves the orange behind.",
  "signs": "Orange marks left by a metal chair or a sprinkler.",
  "notFor": "Natural stone, until we have tested a small spot."
 },
 {
  "id": "fence",
  "name": "Wood cleaning",
  "short": "A wide, soft spray that will not tear the wood.",
  "best": "Fences and decks",
  "how": "A wide spray at low pressure lifts off the grey layer without tearing the wood.",
  "signs": "The fence or deck looks old and grey.",
  "notFor": "Rotten boards. Those need replacing, not washing."
 }
];
/* labels on the film: name, small text, part, first and last frame, label position, service it opens, then the spot it points at every 3 frames */
const TAGS=[["Black streaks","on the roof",0,8,50,800,150,"roof",[766,342,766,342,767,342,767,341,767,341,768,340,768,340,768,339,769,339,769,338,769,338,769,338,770,337,770,337,770,336]],
["Green growth","on the walls",0,12,50,660,900,"walls",[644,640,644,641,644,641,643,642,643,642,643,643,643,643,643,643,643,644,642,644,642,645,642,645,642,646,642,646]],
["Rust stain","",0,16,50,190,610,"rust",[286,762,285,763,283,764,282,765,280,765,279,766,277,767,276,768,274,769,273,770,271,771,270,771,268,772]],
["Oil stain","",0,20,50,330,940,"oil",[423,826,422,827,421,828,420,829,418,831,417,832,416,833,414,835,413,836,412,837,410,839]],
["Gentle soap spray","so the shingles stay put",1,64,128,330,840,"roof",[493,242,512,294,534,357,558,427,584,504,614,581,645,654,675,720,700,777,719,824,732,862,752,883,782,888,807,868,818,830,815,797,799,764,779,721,757,669,731,609,701,545,669,479,639,414]],
["Black streaks","a growth that feeds on the roof",1,64,112,800,140,"roof",[859,545,858,545,857,545,855,545,854,545,853,545,852,545,850,545,849,545,848,545,847,545,845,545,844,545,843,545,842,545,841,545,839,545]],
["Soap foam","loosens the green growth",2,140,204,560,900,"walls",[514,398,512,321,509,260,507,217,530,191,571,190,605,223,614,260,614,312,612,379,607,459,602,547,600,634,599,712,598,775,597,822,607,851,639,862,672,832,685,799,683,760,678,706,674,638]],
["Soap bottle","mixes soap into the water",2,144,180,830,150,"walls",[655,305,652,255,656,220,688,202,729,217,755,249,760,287,760,339,757,404,751,481,747,561,745,639,743,706]],
["Soft brush","fed with filtered water",3,216,280,270,915,"glass",[501,525,499,648,498,754,496,832,513,877,573,879,613,834,613,777,612,690,610,578,609,457,608,347,606,263,615,210,666,186,712,226,716,278,715,360,715,467,714,586,713,697,712,783,715,840]],
["Clean glass","dries without spots",3,248,280,210,290,"glass",[463,434,460,433,458,433,456,432,454,432,452,431,449,431,447,430,445,430,442,429,440,429,437,428]],
["Strong narrow jet","for stone and concrete",4,292,356,560,90,"path",[826,363,797,386,763,412,724,443,681,477,634,513,584,548,536,581,493,611,458,638,419,652,372,655,347,637,348,607,366,583,401,564,444,540,493,512,545,482,598,452,651,423,701,398,746,376]],
["Clean stone","",4,302,356,800,930,"path",[773,789,775,792,776,796,778,800,780,804,782,808,783,812,785,816,787,821,788,825,790,829,792,834,794,838,795,843,797,847,799,852,801,856,802,861,804,866]],
["Surface cleaner","jets spin under this cover",5,370,432,420,90,"drive",[902,794,880,776,859,760,837,744,817,728,799,711,783,695,768,679,751,665,733,652,716,640,700,627,686,614,672,602,659,590,646,578,634,567,622,555,612,544,600,534,588,525,575,516]],
["One clean stripe","no zigzag marks",5,382,432,210,860,"drive",[350,610,351,613,351,616,352,618,353,621,353,624,354,627,354,630,355,633,355,636,356,639,356,642,357,645,357,648,358,651,358,654,359,657,359,661]],
["Hot water","breaks up the grease",6,444,508,440,900,"oil",[548,598,509,565,484,545,489,524,538,503,572,505,600,523,643,551,696,588,749,627,791,660,831,674,888,645,891,613,853,589,801,558,745,523,699,494,668,473,656,458,688,437,728,433,752,447]],
["Oil stain","",6,442,466,830,870,"oil",[648,639,648,640,648,641,648,641,648,642,648,643,648,644,648,644,648,645]],
["Rust remover","a cleaner made for rust",7,520,584,430,150,"rust",[600,597,559,561,530,536,513,520,540,497,590,488,614,497,644,518,687,548,737,588,787,630,830,666,869,685,933,667,949,629,917,606,867,576,811,540,758,506,716,479,686,462,679,448,712,430]],
["Rust stain","water alone leaves it behind",7,518,544,560,900,"rust",[713,559,713,560,712,560,712,561,711,561,710,562,710,562,709,563,709,563,708,564]],
["Wide, soft spray","so the wood does not tear",8,596,660,720,905,"fence",[634,679,628,740,625,781,645,801,674,782,683,749,680,703,678,637,674,556,669,468,662,384,654,315,649,266,660,234,690,227,710,256,707,297,702,357,698,434,694,521,688,607,680,681,672,737]],
["Clean wood","",8,604,660,210,130,"fence",[551,448,545,449,539,449,534,450,528,450,522,450,516,451,510,451,505,452,499,452,493,453,487,454,481,454,474,455,468,455,462,456,456,456,450,457,443,457,437,458]],
["Roof soft wash","",9,672,747,480,110,"roof",[601,363,601,362,601,362,600,361,600,361,600,360,600,360,599,359,599,359,599,358,599,358,598,357,598,357,598,356,597,356,597,355,597,355,596,354,596,354,596,353,595,353,595,352,595,351,595,351,594,350,594,350]],
["House soft wash","",9,672,747,370,420,"walls",[601,585,601,586,600,586,600,586,600,586,599,587,599,587,599,587,598,587,598,588,598,588,597,588,597,589,597,589,596,589,596,589,596,590,595,590,595,590,594,590,594,591,594,591,593,591,593,592,592,592,592,592]],
["Window cleaning","",9,672,747,870,215,"glass",[903,562,904,563,904,563,905,563,906,563,907,563,907,564,908,564,909,564,910,564,911,565,911,565,912,565,913,565,914,565,914,566,915,566,916,566,917,566,918,567,919,567,919,567,920,567,921,568,922,568,923,568]],
["Pressure washing","",9,672,747,840,925,"path",[894,751,894,752,895,753,896,754,897,755,897,756,898,757,899,758,900,759,901,760,901,761,902,762,903,763,904,764,905,765,905,766,906,767,907,768,908,769,909,770,910,771,910,772,911,773,912,775,913,776,914,777]],
["Surface cleaning","",9,672,747,330,820,"drive",[504,890,502,892,501,894,500,896,499,898,498,899,497,901,495,903,494,905,493,907,492,909,490,911,489,913,488,915,486,917,485,918,484,921,482,923,481,925,480,927,478,929,477,931,475,933,474,935,472,937,471,940]],
["Wood cleaning","",9,672,747,120,470,"fence",[78,634,76,634,74,635,72,635,70,635,68,636,66,636,64,636,62,637,60,637,58,637,56,638,54,638,52,638,50,639,48,639,46,640,44,640,41,640,39,641,37,641,35,641,33,642,31,642,29,642,26,643]]];
const CROP=[340, 330, 350, 250, 340, 300, 300, 330, 250, 340],FIRST=[0,52,128,204,280,356,432,508,584,660,748],FPS=24,IDS=SERVICES.map(s=>s.id);
const HERE=(document.currentScript?.src||'').replace(/[^/]*$/,'');
const low=t=>t.charAt(0).toLowerCase()+t.slice(1);
function init(root){
if(root.cleaningFilm)return root.cleaningFilm;
const ASK=root.dataset.askLabel||'Ask about this',calm=matchMedia('(prefers-reduced-motion:reduce)').matches,BASE=root.dataset.base??HERE,asked=(root.dataset.services||'').split(',').map(x=>x.trim()).filter(x=>IDS.includes(x)),on=asked.length?IDS.filter(x=>asked.includes(x)):IDS.slice(),has=k=>on.includes(k);
/* parts to play: 0 is the dirty house (only when the company cleans all the big surfaces), 1 to 8 the services, 9 the clean house */
const parts=[...(['roof','walls','path','drive','fence'].every(has)?[0]:[]),...on.map(k=>IDS.indexOf(k)+1),9],start=i=>parts[i]?FIRST[parts[i]]+(i&&parts[i]==parts[i-1]+1?5:10):0;
const labels=TAGS.filter(t=>parts.includes(t[2])&&has(t[7])),one=on.length==1;
root.innerHTML=`<div class="cf-show"><div class="cf-film"><video muted playsinline aria-label="Film of a house being cleaned: ${on.map(k=>low(SERVICES[IDS.indexOf(k)].name)).join(', ')}" poster="${BASE}${parts[0]?on[0]:'start'}.webp"></video><canvas></canvas><img class="cf-end" src="${BASE}end.webp" alt="The same house, completely clean"><div class="cf-tags"><svg>${labels.map(()=>'<g><line/><circle r="6"/></g>').join('')}</svg>${labels.map((t,i)=>`<button type="button" data-i="${i}"><b>${t[0]}</b>${t[1]}</button>`).join('')}</div></div>
<div class="cf-side"><div class="cf-list"${one?' hidden':''}>${on.map((k,i)=>`<button type="button" data-k="${k}"><i>${i+1}</i>${SERVICES[IDS.indexOf(k)].name}</button>`).join('')}</div><div class="cf-cap"><b></b><p></p></div><div class="cf-two"><button type="button" class="cf-btn cf-line cf-play">Pause</button><button type="button" class="cf-btn cf-ask">${ASK}</button></div></div></div>
<dialog class="cf-pop"><img src="${BASE}${on[0]}.webp" alt=""><button type="button" class="cf-x" aria-label="Close">&times;</button><div><h3></h3><p></p><dl><div><dt>Signs you need it</dt><dd></dd></div><div><dt>Not right for</dt><dd></dd></div></dl><div class="cf-two"><button type="button" class="cf-btn cf-line cf-keep">Close</button><button type="button" class="cf-btn cf-ask2">${ASK}</button></div></div></dialog>`;
const $=q=>root.querySelector(q),film=$('.cf-film'),vid=$('video'),cover=$('canvas'),list=$('.cf-list'),tags=$('.cf-tags'),pop=$('.cf-pop'),playB=$('.cf-play'),pins=[...tags.querySelectorAll('g')],pills=[...tags.querySelectorAll('button')],rows=[...list.children];
vid.muted=true;let got=null,at=0,step=-1,seen=false,userPaused=false,gone=false,info=null,resume=false;
const done=()=>film.classList.contains('cf-done'),frame=()=>(vid.currentTime||0)*FPS,service=i=>SERVICES[parts[i]-1];
const caption=i=>{const p=parts[i],s=service(i);if(!p)return['One dirty house',['Black streaks','green walls',...(has('oil')?['oil']:[]),...(has('rust')?['rust']:[])].join(', ')+' and a grey fence.'];if(p==9)return['All clean',one?'Tap the label or play it again.':`${on.length} methods, one house. Tap any label or play it again.`];return[s.name,one?s.how:`${s.short} Best for: ${low(s.best)}.`]};
const draw=()=>{const f=frame(),i=done()?parts.length-1:Math.max(at,parts.reduce((k,p,j)=>f>=FIRST[p]+(j?5:0)&&j<=at+1?j:k,0));at=i;const row=rows.find(b=>b.dataset.k==service(i)?.id);
if(row)row.style.setProperty('--p',Math.max(0,Math.min(1,(f-FIRST[parts[i]]-5)/76)));if(i==step)return;step=i;const c=caption(i);$('.cf-cap b').textContent=c[0];$('.cf-cap p').textContent=c[1];$('.cf-ask').textContent=row?ASK:'Book a wash';rows.forEach(b=>b.setAttribute('aria-current',b==row));
const b=row||rows[i?rows.length-1:0];if(list.scrollWidth>list.clientWidth)list.scrollTo({left:b.offsetLeft-list.offsetLeft-(list.clientWidth-b.offsetWidth)/2,behavior:calm?'auto':'smooth'})};
const place=()=>{const d=done(),f=d?746:frame(),W=film.clientWidth,H=film.clientHeight,crop=!d&&vid.videoWidth==750,w=crop?900:1280,k=Math.max(W/w,H/720),used=[];
labels.forEach((g,i)=>{let show=(d||vid.readyState>1)&&f>=g[3]&&f<=g[4]&&(d||g[2]==parts[at]||g[2]==parts[at+1]);
if(show){const dx=(crop?CROP[g[2]]:0)*k-(W-w*k)*(d&&W<=560?.895:.5),dy=(H-720*k)/2,q=Math.max(0,(f-g[3])/3),n=g[8].length/2-1,a=Math.min(n,Math.floor(q)),b=Math.min(n,a+1),v=j=>g[8][2*a+j]+(g[8][2*b+j]-g[8][2*a+j])*Math.min(1,q-a),x=v(0)*1.28*k-dx,y=v(1)*.72*k+dy;
if(x<6||x>W-6||y<6||y>H-6)show=false;else{const p=pills[i],pw=p.offsetWidth,ph=p.offsetHeight,l=Math.max(8,Math.min(W-8-pw,g[5]*1.28*k-dx-pw/2)),o=Math.max(8,Math.min(H-8-ph,g[6]*.72*k+dy-ph/2));
if(used.some(u=>l<u[0]+u[2]+6&&l+pw+6>u[0]&&o<u[1]+u[3]+6&&o+ph+6>u[1]))show=false;else{used.push([l,o,pw,ph]);p.style.transform=`translate(${l}px,${o}px)`;const[ln,ci]=pins[i].children;ci.setAttribute('cx',x);ci.setAttribute('cy',y);ln.setAttribute('x1',x);ln.setAttribute('y1',y);ln.setAttribute('x2',Math.max(l+14,Math.min(l+pw-14,x)));ln.setAttribute('y2',o+ph/2)}}}
pins[i].classList.toggle('cf-on',show);pills[i].classList.toggle('cf-on',show)})};
const label=()=>{playB.textContent=done()?'Play again':vid.paused?'Play':'Pause'};
/* fetched whole, so jumping works on every server */
const load=()=>got??=fetch(BASE+(root.clientWidth<=560?'house-wash-phone.mp4':'house-wash.mp4')).then(r=>{if(!r.ok)throw Error(r.status);return r.blob()}).then(b=>new Promise((y,n)=>{vid.onloadeddata=y;vid.onerror=n;vid.src=URL.createObjectURL(new Blob([b],{type:'video/mp4'}));vid.load()}));
/* go to a part. The last picture is kept on top and faded out, so skipped services are never seen. */
const jump=i=>{if(vid.readyState>1&&!done()){cover.width=vid.videoWidth;cover.height=vid.videoHeight;cover.getContext('2d').drawImage(vid,0,0);cover.classList.add('cf-on');vid.addEventListener('seeked',()=>requestAnimationFrame(()=>cover.classList.remove('cf-on')),{once:true})}
film.classList.remove('cf-done');at=i;step=-1;vid.currentTime=start(i)/FPS+.01;draw();place()};
const finish=()=>{film.classList.add('cf-done');vid.pause();draw();label();place()};
const play=async i=>{try{await load();if(gone)return;if(i!=null)jump(i);await vid.play()}catch(e){if(e.name!='AbortError')finish()}label()};
const tick=()=>{if(gone)return;if(!vid.paused&&!vid.seeking){const n=parts[at+1];if(n&&n!=parts[at]+1&&frame()>=FIRST[parts[at]+1]-1.5)jump(at+1);draw();place()}requestAnimationFrame(tick)};
const ask=s=>{const go=root.dispatchEvent(new CustomEvent('cleaning-film:ask',{bubbles:true,cancelable:true,detail:{service:s?.id||'',name:s?.name||''}})),to=root.dataset.ask;if(go&&to){if(to[0]=='#')document.querySelector(to)?.scrollIntoView({behavior:calm?'auto':'smooth'});else location.href=to}};
vid.onended=finish;vid.onseeked=()=>{draw();place()};vid.onpause=vid.onplay=label;
list.onclick=e=>{const b=e.target.closest('button');if(b){userPaused=false;play(parts.indexOf(IDS.indexOf(b.dataset.k)+1))}};
playB.onclick=()=>{if(done()){userPaused=false;play(0)}else if(vid.paused){userPaused=false;play(vid.src?null:0)}else{userPaused=true;vid.pause()}};
$('.cf-ask').onclick=()=>{userPaused=true;vid.pause();ask(service(at))};
tags.onclick=e=>{const b=e.target.closest('button');if(!b)return;info=SERVICES[IDS.indexOf(labels[b.dataset.i][7])];resume=!vid.paused;vid.pause();$('.cf-pop h3').textContent=info.name;$('.cf-pop p').textContent=info.how;const d=pop.querySelectorAll('dd');d[0].textContent=info.signs;d[1].textContent=info.notFor;$('.cf-pop img').src=`${BASE}${info.id}.webp`;$('.cf-keep').textContent=done()?'Close':'Keep watching';pop.setAttribute('aria-label',info.name);pop.showModal();pop.scrollTop=0};
pop.onclose=()=>{if(resume)play();resume=false};pop.onclick=e=>{if(e.target==pop)pop.close()};$('.cf-x').onclick=()=>pop.close();$('.cf-keep').onclick=()=>{if(!done())resume=true;pop.close()};$('.cf-ask2').onclick=()=>{resume=false;userPaused=true;pop.close();ask(info)};
/* loads shortly before it is on screen, plays while it is on screen */
const near=new IntersectionObserver(e=>{if(e[0].isIntersecting){load().catch(()=>{});near.disconnect()}},{rootMargin:'600px'}),view=new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!seen){seen=true;play(0)}else if(v&&seen&&!userPaused&&!done()&&vid.paused&&!pop.open)play();else if(!v&&!vid.paused)vid.pause()},{threshold:.35}),size=new ResizeObserver(place);
size.observe(film);document.fonts?.ready.then(place);draw();label();if(calm)finish();else{near.observe(film);view.observe(film)}requestAnimationFrame(tick);
return root.cleaningFilm={play:()=>play(0),pause:()=>vid.pause(),destroy(){gone=true;near.disconnect();view.disconnect();size.disconnect();vid.pause();if(vid.src)URL.revokeObjectURL(vid.src);root.innerHTML='';delete root.cleaningFilm}}}
const all=()=>document.querySelectorAll('.cleaning-film').forEach(init);window.CleaningFilm={init,all,services:SERVICES};
document.readyState=='loading'?addEventListener('DOMContentLoaded',all):all();
})();
