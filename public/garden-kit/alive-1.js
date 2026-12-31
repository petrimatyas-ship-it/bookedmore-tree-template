/* The garden comes alive (demo-templates/garden/README.md): one shader over garden.webp. The wind moves the plants, the
   waterfall falls, the pond ripples, the fire burns, the sprinkler sprays, clouds pass over the lawn. It never starts over,
   so there is no loop to see. Runs only while the picture is in view, 30 times a second at most; without WebGL, or for
   people who asked for less motion, the still picture stays. */
(() => {
  const img = document.querySelector('#yard .yz img'); if (!img) return;
  const c = document.createElement('canvas'), gl = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' }); if (!gl) return;
  const VS = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
  const FS = `precision highp float;varying vec2 v;uniform sampler2D A,B,M;uniform float t;
const vec2 S=vec2(1012.,1435.);
float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return n(p)*.55+n(p*2.1+7.)*.3+n(p*4.3+3.)*.15;}
vec4 G(vec2 p){return texture2D(A,p/S);}
vec3 offS(vec2 p){return texture2D(B,(p-vec2(554.,924.))/vec2(330.,400.)).rgb;}
vec3 offF(vec2 p){return texture2D(B,(p-vec2(414.,294.)+vec2(0.,260.))/vec2(330.,400.)).rgb;}
float box(vec2 p,vec2 a,vec2 b,float e){vec2 q=smoothstep(a,a+e,p)*(1.-smoothstep(b-e,b,p));return q.x*q.y;}
void main(){vec2 p=v*S;vec4 m=texture2D(M,v);
 // wind: gusts cross the garden from the left
 float gust=.55+.75*n(vec2(p.x*.0035-t*.55,t*.13));
 float w=sin(t*1.9+p.x*.021+p.y*.013)*.55+sin(t*3.3+p.x*.05-p.y*.03)*.27+(n(p*.045+vec2(t*1.4,-t*.8))-.5)*.9;
 vec2 d=vec2(w,.35*sin(t*2.6+p.x*.06))*m.r*8.5*gust;
 // pond: rings from under the fall, a light chop
 vec2 q=p-vec2(208.,752.);q.y*=2.1;float r=length(q);
 d+=m.b*(normalize(q+.01)*sin(r*.2-t*5.)*2.1*exp(-r*.006)+vec2(n(p*.09+t*.9)-.5,n(p*.09-t*.8)-.5)*3.);
 vec4 k=G(p+d);
 k.rgb+=m.b*(1.-m.g)*k.a*vec3(.8,.92,1.)*smoothstep(.74,.95,n(vec2(p.x*.07+sin(t)*.6,p.y*.3-t*.9))*.6+.4*n(p*.2+t*.7))*.35;
 // the fall
 if(m.g>.01){float f1=fract(t*1.35),f2=fract(t*1.35+.5);vec2 o=vec2((n(vec2(p.x*.2,p.y*.05-t*3.))-.5)*3.,0.);
  vec4 a=G(p+o-vec2(0.,(f1-.5)*30.)),b=G(p+o-vec2(0.,(f2-.5)*30.));vec4 u=mix(a,b,abs(f1*2.-1.));
  u.rgb*=.86+.5*n(vec2(p.x*.32,p.y*.06-t*7.));k=mix(k,u,m.g);}
 // the sprinkler: the drops fly out from its head, sweeping a little
 float s=box(p,vec2(556.,926.),vec2(880.,1140.),16.);
 if(s>.01){vec2 e=vec2(731.,1126.),g=p-e;float an=atan(g.x,-g.y)+sin(t*.7)*.1*smoothstep(0.,60.,length(g)),l=length(g);vec2 dir=vec2(sin(an),-cos(an));
  float f1=fract(t*1.1),f2=fract(t*1.1+.5);vec2 a=e+dir*l*(1.-(f1-.5)*.42),b=e+dir*l*(1.-(f2-.5)*.42);
  vec3 da=max(G(a).rgb-offS(a),0.)*box(a,vec2(556.,926.),vec2(882.,1144.),8.),db=max(G(b).rgb-offS(b),0.)*box(b,vec2(556.,926.),vec2(882.,1144.),8.);
  vec3 z=mix(da,db,abs(f1*2.-1.))*(.75+1.2*n(vec2(an*26.,l*.085-t*9.)));
  float dr=smoothstep(.83,.97,n(vec2(an*46.,l*.13-t*11.)))*smoothstep(.62,.35,abs(an))*smoothstep(12.,60.,l)*(1.-smoothstep(120.,185.,l));
  float head=smoothstep(1118.,1126.,p.y);
  k.rgb=mix(k.rgb,mix(offS(p),k.rgb,max(head,m.r))+(z*1.08+vec3(.85,.95,1.)*dr*.36)*(1.-head),s);}
 // the fire: tongues that rise and tear, and its glow on the stones
 float fl=.8+.4*n(vec2(t*5.,1.))+.15*n(vec2(t*13.,5.));vec2 c0=vec2(514.,362.);
 float bx=box(p,vec2(418.,298.),vec2(610.,382.),12.);
 if(bx>.01){float hh=clamp((366.-p.y)/52.,0.,1.4);
  vec2 o=vec2((fbm(vec2(p.x*.05,p.y*.045+t*2.6))-.5)*26.*hh+sin(t*4.+p.y*.1)*2.*hh,(fbm(vec2(p.x*.07+9.,p.y*.03+t*2.2))-.42)*34.*hh);
  vec2 y=p+o;y.y=366.-(366.-y.y)*(1.08-.22*sin(t*3.1+p.x*.08)*hh);
  float in2=box(y,vec2(420.,300.),vec2(608.,384.),6.);vec3 fd=max(G(y).rgb-offF(y),0.)*in2;
  float hot=smoothstep(.12,.5,fd.r);
  vec3 still=mix(k.rgb,offF(p),smoothstep(74.,58.,length((p-vec2(514.,344.))*vec2(1.,1.35))));
  k.rgb=mix(k.rgb,still+fd*(1.05+.35*fl)+vec3(1.,.42,.08)*hot*.12,bx);}
 float gd=length((p-c0)*vec2(1.,1.5));k.rgb*=1.+vec3(.5,.24,.06)*(fl-.95)*exp(-gd*gd/16000.)*1.3;
 // sparks
 for(int i=0;i<5;i++){float fi=float(i),ph=fract(t*(.28+.05*fi)+fi*.37),sd=floor(t*(.28+.05*fi)+fi*.37);vec2 sp=vec2(514.+(h(vec2(fi,sd))-.5)*46.+sin(ph*9.+fi)*9.*ph,346.-ph*(85.+40.*h(vec2(sd,fi))));k.rgb+=vec3(1.,.55,.15)*smoothstep(2.6,.4,length(p-sp))*(1.-ph)*k.a;}
 // the string of bulbs, the path lights
 float lum=dot(k.rgb,vec3(.3,.6,.1));
 k.rgb*=1.+box(p,vec2(330.,174.),vec2(690.,214.),6.)*smoothstep(.45,.8,lum)*(n(vec2(floor(p.x/24.)*3.7,t*1.6))-.35)*.9;
 // clouds
 k.rgb*=.93+.16*smoothstep(.25,.75,fbm(p*.0022+vec2(-t*.045,t*.012)));
 gl_FragColor=vec4(min(k.rgb,vec3(k.a)),k.a);}`;
  const sh = (y, s) => { const o = gl.createShader(y); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return; gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const T = gl.getUniformLocation(pr, 't'), load = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });
  const tex = (k, n, i, pm) => { gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, pm); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i); for (const [p, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, p, v); gl.uniform1i(gl.getUniformLocation(pr, n), k); };
  Promise.all([load(img.currentSrc || img.src), load('/garden-kit/alive-off.webp'), load('/garden-kit/alive-map.webp')]).then(([g, o, m]) => {
    tex(0, 'A', g, true); tex(1, 'B', o, false); tex(2, 'M', m, false);
    let on = false, last = 0, t = 3, id = 0, q = 1, slow = 0, n0 = 0;
    const size = () => { const w = Math.min(1012, Math.round(img.clientWidth * Math.min(devicePixelRatio || 1, 2) * 1.15 * q)), hh = Math.round(w * 1435 / 1012); if (w && c.width !== w) { c.width = w; c.height = hh; gl.viewport(0, 0, w, hh); } };
    const draw = () => { gl.uniform1f(T, t); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    const go = n => { id = requestAnimationFrame(go); if (n - last < 31) return; const gap = n - last; t = (t + Math.min(.1, gap / 1000)) % 3600; last = n; draw(); /* a slow phone gets fewer pixels, not fewer frames */ if (gap < 400) { n0++; if (gap > 58) slow++; } if (n0 >= 40) { if (slow > 24 && q > .45) { q *= .72; size(); } n0 = slow = 0; } };
    size(); draw(); if (gl.getError()) return; c.className = 'yl-live'; c.setAttribute('aria-hidden', 'true'); img.after(c); img.style.visibility = 'hidden';
    new IntersectionObserver(e => { const v = e[e.length - 1].isIntersecting; if (v === on) return; on = v; cancelAnimationFrame(id); if (on) { size(); last = performance.now(); go(last + 40); } }).observe(c);
    addEventListener('resize', size); c.addEventListener('webglcontextlost', () => { cancelAnimationFrame(id); c.remove(); img.style.visibility = ''; });
    window.__alive = x => { cancelAnimationFrame(id); t = x; draw(); };
  }).catch(() => {});
})();
