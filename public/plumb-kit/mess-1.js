/* The water runs (demo-templates/works/README.md): one shader over the two pictures of a mess, mess-<key>.webp (running)
   and mess-<key>-off.webp (the valve is shut). What is different between the two is the water, and only that is carried
   along: pipes, tiles and bottles stand still. mess-<key>-map.webp says how: red falls, green lies on the floor, blue
   sprays (burst) or boils up (the others). Runs only while it is in view, 30 times a second at most.
   messWater(container, key) starts or changes the picture, messStop(true) shuts the valve, messStop(false) opens it.
   Without WebGL, or for people who asked for less motion, the two still pictures fade (class "off"). */
(() => {
  const P = '/plumb-kit/mess-', calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  // where the water comes from (in thousandths of the picture's width), and where it still drips after
  const SRC = { burst: [620, 440, 520, 540, 1180], toilet: [540, 492, 510, 300, 900], heater: [512, 925, 512, 90, 1010], drain: [672, 500, 672, 190, 500], septic: [335, 1040, 330, 90, 1150] };
  let box = null, cv = null, gl = null, pr = null, U = {}, key = '', job = 0, ready = false, shut = false, on = false, id = 0, last = 0, t = 3, u = 1, z = 9, q = 1, n0 = 0, slow = 0, R = 1.5, io = null, dead = calm;
  const VS = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
  const FS = `precision highp float;varying vec2 v;uniform sampler2D A,B,M;uniform float t,u,z,k,R;uniform vec2 c;uniform vec3 e;
float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec2 T(vec2 p){return vec2(p.x,p.y/R)/1000.;}
vec3 on(vec2 p){return texture2D(A,T(p)).rgb;}
vec3 off(vec2 p){return texture2D(B,T(p)).rgb;}
vec3 mp(vec2 p){return texture2D(M,T(p)).rgb;}
/* the water at p: what the running picture adds, only where the map says there is water */
/* falling: only its bright and dark streaks, not what stands behind it */
vec3 hp(vec2 p){vec3 g=on(p)-(on(p+vec2(13.,0.))+on(p-vec2(13.,0.))+on(p+vec2(6.,19.))+on(p-vec2(6.,19.)))*.25;return mix(vec3(dot(g,vec3(.33))),g,.3);}
vec3 wf(vec2 p){return hp(p)*min(1.,mp(p).r*1.8);}
vec3 wb(vec2 p){vec3 g=on(p)-off(p);return max(mix(vec3(dot(g,vec3(.33))),g,.25),-.03)*min(1.,mp(p).b*1.6);}
void main(){vec2 p=v*vec2(1000.,1000.*R);vec3 m=mp(p),B0=off(p),A0=on(p);m.g*=1.-m.b;
 float die=1.-u;
 /* what is not water: the running picture, then the other one */
 vec3 o=mix(B0,A0,smoothstep(0.,.75,u)*(1.-min(1.,m.g+m.b)));if(m.r>.004)o-=hp(p)*min(1.,m.r*1.8)*.8*smoothstep(0.,.75,u)*(1.-max(m.g,m.b));
 vec3 s=vec3(0.);
 /* sheets that fall */
 if(m.r>.004){float ph=n(vec2(p.x*.02,3.)),f1=fract(t*2.7+ph),f2=fract(t*2.7+ph+.5);vec2 j=vec2((n(vec2(p.x*.03,p.y*.012-t*2.6))-.5)*7.,0.);
  vec3 a=wf(p+j-vec2(0.,(f1-.5)*92.)),b=wf(p+j-vec2(0.,(f2-.5)*92.));vec3 g=mix(a,b,abs(f1*2.-1.));
  float st=n(vec2(p.x*.11,p.y*.016-t*8.5)),fi=n(vec2(p.x*.33,p.y*.03-t*13.));
  g*=1.05+1.1*st;g+=vec3(.9,.95,1.)*(smoothstep(.58,.95,st*.6+fi*.45)*.2-.02)*min(1.,m.r*1.6)*(.3+1.6*dot(abs(a)+abs(b),vec3(.6)));
  s+=g*smoothstep(0.,.3,u*1.35-n(vec2(p.x*.035,p.y*.006-t*1.4)));}
 /* water on the floor: the light runs over it */
 if(m.g>.004){vec2 dr=normalize((p-e.xz)*vec2(1.,1.8)+.01);float fl=k>4.5?7.:24.;float f1=fract(t*.9),f2=fract(t*.9+.5);
  vec2 j=vec2(n(p*.022+vec2(t*1.3,-t))-.5,n(p*.022+vec2(9.-t,t*1.2))-.5)*(k>4.5?3.:9.);
  vec3 a=on(p+j-dr*(f1-.5)*fl),b=on(p+j-dr*(f2-.5)*fl),g=mix(a,b,abs(f1*2.-1.));
  float r=length((p-e.xz)*vec2(1.,1.8)),l=smoothstep(.66,.93,n(vec2(p.x*.03+sin(t*1.2),p.y*.075-t*1.8))*.6+n(p*vec2(.07,.16)+vec2(t*1.7,-t*2.3))*.5);
  g+=vec3(.92,.97,1.)*l*(max(dot(hp(p+j*1.6),vec3(.33)),0.)*2.4+.022*smoothstep(.1,.4,dot(g,vec3(.33))));g*=1.+.09*sin(r*.075-t*8.)*exp(-r*.0035);
  s+=(g-B0)*m.g*smoothstep(0.,.8,u);}
 if(m.b>.004||k<.5){
  if(k<.5){ /* a pipe that sprays: out from the crack, less far as the pressure goes */
   vec2 d=p-c;float sc=mix(.12,1.,u*u);d.y-=die*dot(d,d)*.0042;vec2 y=d/sc;float r=length(y);vec2 dir=y/max(r,1.);float an=atan(dir.y,-dir.x);
   float f1=fract(t*3.1),f2=fract(t*3.1+.5),L=.46;vec2 wob=vec2(-dir.y,dir.x)*(n(vec2(r*.02-t*7.,an*5.))-.5)*9.*smoothstep(20.,200.,r);
   vec3 a=wb(c+(y+wob)*(1.-(f1-.5)*L)),b=wb(c+(y+wob)*(1.-(f2-.5)*L)),g=mix(a,b,abs(f1*2.-1.));
   float ma=mp(c+y).b*(1.-smoothstep(.45,1.,die*length(p-c)/250.)),jet=n(vec2(an*34.,r*.02-t*13.)),fi=n(vec2(an*95.,r*.045-t*19.));
   g*=.5+1.15*jet;g+=vec3(.93,.97,1.)*smoothstep(.55,.95,jet*.55+fi*.5)*.2*ma*smoothstep(520.,60.,r);
   /* single drops, each on its own way */
   for(int i=0;i<3;i++){float fi2=float(i);vec2 ce=vec2(an*(17.+fi2*9.),r*.0058-t*(3.1+fi2*.9)+fi2*.37);vec2 ic=floor(ce),fc=fract(ce)-.5;float hh=h(ic+fi2*7.);
    vec2 of=vec2(h(ic+3.)-.5,h(ic+5.)-.5)*.6;vec2 dl=(fc-of)*vec2(r/(17.+fi2*9.),172.);float le=5.+16.*(hh-.6);
    g+=vec3(.95,.98,1.)*step(.68,hh)*smoothstep(1.9,.4,abs(dl.x))*smoothstep(le,le*.2,abs(dl.y))*(.16+.3*h(ic+9.))*ma*smoothstep(60.,190.,r);}
   s+=g*smoothstep(0.,.12,u)*(1.-smoothstep(.45,1.,die*length(p-c)/250.));
  }else{ /* water that comes up: it swells, turns and boils */
   vec2 d=(p-c)*vec2(1.,1.9);float r=length(d);vec2 dir=d/max(r,1.);float f1=fract(t*.8),f2=fract(t*.8+.5);
   vec2 j=vec2(n(p*.017+vec2(t*.9,-t*1.1))-.5,n(p*.017+vec2(5.-t,t*.8))-.5)*20.;vec2 sw=vec2(-dir.y,dir.x*.55)*7.*sin(t*.7)*smoothstep(0.,60.,r);
   vec3 a=on(p+j+sw-dir*vec2(1.,.55)*(f1-.5)*30.),b=on(p+j+sw-dir*vec2(1.,.55)*(f2-.5)*30.),g=mix(a,b,abs(f1*2.-1.));
   float hv=n(p*.03+vec2(0.,t*1.6))*.6+n(p*.075-vec2(t*1.3,0.))*.4;g*=.86+.3*hv;
   /* bubbles that open and go */
   for(int i=0;i<9;i++){float fi=float(i),sp=.5+.12*fi,ph=fract(t*sp+fi*.37),sd=floor(t*sp+fi*.37);vec2 bp=c+vec2(h(vec2(fi,sd))-.5,(h(vec2(sd,fi+4.))-.5)*.42)*e.y;float br=(5.+17.*h(vec2(sd+2.,fi)))*sqrt(ph),dd=length((p-bp)*vec2(1.,1.5));
    float lt=smoothstep(-.4,1.,dot(normalize(p-bp+.01),vec2(-.5,-.86)));float ring=smoothstep(4.,.4,abs(dd-br))*(1.-ph)*smoothstep(0.,.15,ph);g+=vec3(1.,.97,.9)*ring*lt*.2;g*=1.-.12*smoothstep(br+3.,br*.4,dd)*(1.-ph)*(1.-lt*.7);}
   g+=vec3(.95,.97,1.)*smoothstep(.7,.95,hv)*.13;
   s+=(g-B0)*m.b*smoothstep(0.,.8,u);}
 }
 o+=s;
 /* the last drips */
 if(z<7.&&(k<.5||abs(k-2.)<.5)){for(int i=0;i<2;i++){float fi=float(i),T0=.85+fi*.5+z*.12,tt=fract(z/T0)*T0;vec2 dp=vec2(c.x+fi*17.-4.,c.y+14.+900.*tt*tt);float g=smoothstep(3.6,1.,length((p-dp)*vec2(1.,.4)))*step(dp.y,c.y+e.y)*smoothstep(.35,.9,z)*smoothstep(7.,3.5,z);o=mix(o,vec3(.78,.86,.9),g*.6);}}
 gl_FragColor=vec4(clamp(o,0.,1.),1.);}`;
  const K = { burst: 0, toilet: 1, heater: 2, drain: 4, septic: 5 };
  const load = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = s; });
  const make = () => {
    cv = document.createElement('canvas'); gl = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' }); if (!gl) return false;
    const sh = (y, s) => { const o = gl.createShader(y); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
    pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return false; gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    for (const n of ['t', 'u', 'z', 'k', 'R', 'c', 'e', 'A', 'B', 'M']) U[n] = gl.getUniformLocation(pr, n);
    ['A', 'B', 'M'].forEach((n, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [p, w] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, p, w); gl.uniform1i(U[n], i); });
    cv.setAttribute('aria-hidden', 'true'); cv.className = 'ms-gl'; cv.addEventListener('webglcontextlost', () => { dead = true; stop(); cv.remove(); still(); });
    io = 'IntersectionObserver' in window ? new IntersectionObserver(e => { on = e[e.length - 1].isIntersecting; on ? go() : stop(); }) : null; if (!io) on = true;
    addEventListener('resize', size); return true;
  };
  const still = () => { if (box) box.classList.toggle('off', shut); };
  const size = () => { if (!cv || !box || !ready) return; const w = Math.min(900, Math.round((cv.clientWidth || box.clientWidth) * Math.min(devicePixelRatio || 1, 2) * q)), g = Math.round(w * R); if (w && (cv.width !== w || cv.height !== g)) { cv.width = w; cv.height = g; gl.viewport(0, 0, w, g); draw(); } };
  const draw = () => { gl.uniform1f(U.t, t); gl.uniform1f(U.u, u); gl.uniform1f(U.z, shut ? z : 9); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const stop = () => { cancelAnimationFrame(id); id = 0; };
  const step = d => { t = (t + d) % 3600; const g = shut ? 0 : 1; if (u !== g) { const v = d / 1.2; u = g ? Math.min(1, u + v * 1.5) : Math.max(0, u - v); } if (shut) z += d; };
  const tick = now => { id = requestAnimationFrame(tick); if (now - last < 31) return; const gap = now - last; last = now; step(Math.min(.1, gap / 1000)); draw();
    if (shut && u === 0 && z > 7.2) return stop();
    /* a slow phone gets fewer pixels, not fewer frames */
    if (gap < 400) { n0++; if (gap > 58) slow++; } if (n0 >= 40) { if (slow > 24 && q > .45) { q *= .72; size(); } n0 = slow = 0; } };
  const go = () => { if (id || !ready || !on || dead) return; if (shut && u === 0 && z > 7.2) return; last = performance.now(); id = requestAnimationFrame(tick); };
  window.messWater = (el, k) => {
    if (!(k in K) || !el) return; const same = box === el; box = el; key = k; shut = false; u = 1; z = 9; still();
    const a = el.querySelector('.ms-on'), b = el.querySelector('.ms-off'); if (a && !a.src.includes('mess-' + k + '.')) a.src = P + k + '.webp'; if (b && !b.src.includes('mess-' + k + '-')) b.src = P + k + '-off.webp';
    if (dead) return; if (!cv) { try { if (!make()) { dead = true; return; } } catch (e) { dead = true; window.__messError = String(e); return; } }
    const my = ++job; stop(); ready = false; if (!same || !cv.isConnected) cv.style.visibility = 'hidden'; else cv.style.visibility = 'hidden';
    Promise.all([load(P + k + '.webp'), load(P + k + '-off.webp'), load(P + k + '-map.webp')]).then(im => { if (my !== job || dead) return;
      im.forEach((i, n) => { gl.activeTexture(gl.TEXTURE0 + n); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, i); });
      R = im[0].naturalHeight / im[0].naturalWidth; const s = SRC[k]; gl.uniform1f(U.k, K[k]); gl.uniform1f(U.R, R); gl.uniform2f(U.c, s[0], s[1]); gl.uniform3f(U.e, s[2], s[3], s[4]);
      if (gl.getError()) { dead = true; cv.remove(); return; }
      const ref = a || el, cs = getComputedStyle(ref); if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
      cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;opacity:1;object-fit:' + (cs.objectFit || 'fill') + ';object-position:' + (cs.objectPosition || '50% 50%');
      const at = a && b ? (a.compareDocumentPosition(b) & 4 ? b : a) : a || b; if (at) { if (at.nextSibling !== cv) at.after(cv); } else el.prepend(cv); ready = true; size(); draw(); if (io) { io.disconnect(); io.observe(cv); } else go(); }).catch(() => {});
  };
  window.messStop = s => { shut = !!s; if (shut) z = 0; still(); if (!dead && ready) go(); };
  /* for the tests: one still moment */
  window.__mess = (x, y, w) => { stop(); on = false; if (io) io.disconnect(); t = x; u = y === undefined ? 1 : y; z = w === undefined ? 9 : w; shut = u < 1; draw(); };
})();
