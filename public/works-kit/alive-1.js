/* The scenes move (demo-templates/works/README.md): one shader over public/<kit>-kit/scene.webp, one small piece per trade.
   Leaves in the wind, fires that burn, water that runs through the pipes, a washing machine that turns. It never starts
   over, so there is no loop to see. Runs only while the picture is in view, 30 times a second at most; without WebGL, or
   for people who asked for less motion, the still picture stays. */
(() => {
  const K = document.currentScript && document.currentScript.dataset.kit, img = document.querySelector('#yard .ysc'); if (!img || !K) return;
  const Z = { remodel: [1024, 1230], fence: [1009, 1395], concrete: [1002, 897], junk: [1020, 1215], plumb: [1024, 1437], electric: [1024, 1437] }[K], LINE = K === 'plumb' || K === 'electric'; if (!Z) return;
  const c = document.createElement('canvas'), gl = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' }); if (!gl) return;
  const VS = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
  const PRE = { /* before the picture is read: d moves it */
    remodel: `d+=spin(p,vec2(563.,964.),12.5)+spin(p,vec2(600.,964.),12.5);`,
    fence: '', concrete: '', junk: '', plumb: '', electric: '' }[K];
  const POST = {
    remodel: `k.rgb+=vec3(1.,.5,.16)*(fl-.9)*.34*exp(-dot((p-vec2(412.,700.))*vec2(1.,1.3),(p-vec2(412.,700.))*vec2(1.,1.3))/14000.)*k.a;
 k.rgb*=1.+.05*(sin(t*.9)*.5+.5)*smoothstep(.72,.95,lum);
 /* the television is on */
 {float b=box(p,vec2(93.,884.),vec2(150.,966.),3.)*smoothstep(.42,.2,lum);vec3 s=mix(vec3(.16,.34,.62),vec3(.55,.38,.3),n(vec2(floor(t*.7),3.)))*(.6+.5*n(p*.05+vec2(t*.6,floor(t*.7)*9.)));k.rgb=mix(k.rgb,s,b*.75);}
 /* the shower runs */
 {float b=box(p,vec2(898.,306.),vec2(944.,470.),7.);float f=smoothstep(.8,.97,n(vec2(p.x*.75,p.y*.055-t*6.5)))*.42;k.rgb+=vec3(.95,1.,1.)*f*b*k.a*(1.-.45*(p.y-306.)/164.);}
 /* the candles on the mantel, the bulbs */
 k.rgb+=vec3(1.,.72,.35)*.16*(n(vec2(t*4.,2.))-.3)*exp(-dot(p-vec2(460.,612.),p-vec2(460.,612.))/420.)*k.a;`,
    fence: `k.rgb=fire(k.rgb,p,vec2(688.,480.),.86);
 k.rgb+=vec3(1.,.5,.14)*(fl-.6)*.3*exp(-dot((p-vec2(688.,486.))*vec2(1.,1.6),(p-vec2(688.,486.))*vec2(1.,1.6))/5200.)*k.a;
 /* the bulbs under the pergola */
 k.rgb*=1.+box(p,vec2(430.,836.),vec2(812.,868.),5.)*smoothstep(.55,.85,lum)*(n(vec2(floor(p.x/20.)*3.7,t*1.5))-.3)*.9;
 /* smoke from the chimney */
 {vec2 q=p-vec2(284.,494.);float h1=clamp(-q.y/230.,0.,1.);q.x-=h1*70.+sin(t*.5+h1*4.)*14.*h1;float w1=9.+h1*46.;float s=step(q.y,0.)*exp(-q.x*q.x/(w1*w1))*fbm(vec2(p.x*.028,p.y*.022+t*.55))*(1.-h1)*smoothstep(0.,.05,h1);k.rgb+=vec3(.86,.88,.9)*s*.62*k.a;}
 k.rgb*=sky;`,
    concrete: `k.rgb+=vec3(1.,.5,.14)*(fl-.9)*.6*exp(-dot((p-vec2(162.,478.))*vec2(1.,1.5),(p-vec2(162.,478.))*vec2(1.,1.5))/6500.)*k.a;
 /* the sun comes over the new driveway */
 k.rgb*=sky;`,
    junk: `k.rgb*=sky;`,
    electric: `{float P=texture2D(M,v).b,L=texture2D(M,v).g*765.,f=fract(L/210.-t*.75);f=smoothstep(.62,.95,f)*smoothstep(1.,.96,f);k.rgb=mix(k.rgb,vec3(1.,.97,.72),f*P*.95);
  float g1=0.;for(int i=0;i<8;i++){float an=float(i)*.785;vec2 o=vec2(cos(an),sin(an))*5.;vec4 z=texture2D(M,(p+o)/S);float e=fract(z.g*765./210.-t*.75);g1+=z.b*smoothstep(.62,.95,e)*smoothstep(1.,.96,e);}k.rgb+=vec3(1.,.72,.2)*g1*.085*k.a;}
 k.rgb+=vec3(.15,1.,.45)*(.5+.5*sin(t*2.2))*.75*exp(-dot(p-vec2(992.,876.),p-vec2(992.,876.))/70.)*k.a;
 k.rgb*=1.+.09*(.5+.5*sin(t*1.1))*smoothstep(.76,.97,lum);`,
    plumb: `{float P=texture2D(M,v).b,L=texture2D(M,v).g*765.,mx=max(k.r,max(k.g,k.b)),mn=min(k.r,min(k.g,k.b));float wh=smoothstep(.45,.3,(mx-mn)/max(mx,.01));
  float a1=fract(L/170.-t*.5),a2=fract(L/150.+t*.62);float f=mix(smoothstep(.55,.9,a1)*smoothstep(1.,.93,a1),smoothstep(.4,.08,a2)*smoothstep(0.,.05,a2),wh);
  k.rgb=mix(k.rgb,mix(k.rgb*1.55+vec3(.1,.13,.13),vec3(.36,.66,.86),wh),f*P*mix(.9,.7,wh));}
 /* the shower, the drip under the drain field pipe, the light on the charger */
 {float b=box(p,vec2(868.,452.),vec2(916.,650.),7.);k.rgb+=vec3(.95,1.,1.)*smoothstep(.8,.97,n(vec2(p.x*.75,p.y*.055-t*6.5)))*.42*b*k.a;}
 {float b=box(p,vec2(765.,1318.),vec2(972.,1346.),4.);k.rgb+=vec3(.45,.75,.95)*smoothstep(.84,.97,n(vec2(p.x*.55,p.y*.12-t*3.)))*.55*b;}
 k.rgb+=vec3(.15,1.,.45)*(.5+.5*sin(t*2.2))*.75*exp(-dot(p-vec2(992.,876.),p-vec2(992.,876.))/70.)*k.a;
 k.rgb*=1.+.05*sin(t*1.1)*smoothstep(.8,.98,lum);` }[K];
  const FS = `precision highp float;varying vec2 v;uniform sampler2D A,B,M;uniform float t;
const vec2 S=vec2(${Z[0]}.,${Z[1]}.);
float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return n(p)*.55+n(p*2.1+7.)*.3+n(p*4.3+3.)*.15;}
vec4 G(vec2 p){return texture2D(A,p/S);}
float box(vec2 p,vec2 a,vec2 b,float e){vec2 q=smoothstep(a,a+e,p)*(1.-smoothstep(b-e,b,p));return q.x*q.y;}
vec2 spin(vec2 p,vec2 c,float r){vec2 q=p-c;float a=t*2.2,s=sin(a),o=cos(a);return (mat2(o,s,-s,o)*q-q)*(1.-smoothstep(r-2.,r,length(q)));}
vec3 fire(vec3 k,vec2 p,vec2 c,float z){vec2 q=(p-c)/z;if(abs(q.x)>48.||q.y>12.||q.y<-58.)return k;float u=clamp(-q.y/40.,0.,1.);
 q+=vec2((fbm(vec2(p.x*.07,p.y*.05+t*2.4))-.5)*20.*u,(fbm(vec2(p.x*.09+9.,p.y*.04+t*2.1))-.45)*28.*u);q.y*=1.-.12*sin(t*3.1)*u;
 vec4 e=texture2D(B,(q+vec2(50.,50.))/vec2(100.,62.));e*=step(abs(q.x),49.)*step(-49.,q.y)*step(q.y,11.);return k*(1.-e.a)+e.rgb*(.95+.25*n(vec2(t*6.,3.)));}
void main(){vec2 p=v*S;vec4 m=texture2D(M,v);${LINE ? 'm.g=0.;' : ''}
 float gust=.55+.75*n(vec2(p.x*.0035-t*.55,t*.13));
 float w=sin(t*1.9+p.x*.021+p.y*.013)*.55+sin(t*3.3+p.x*.05-p.y*.03)*.27+(n(p*.045+vec2(t*1.4,-t*.8))-.5)*.9;
 vec2 d=vec2(w,.35*sin(t*2.6+p.x*.06))*m.r*8.*gust;
 float fl=.8+.4*n(vec2(t*5.,1.))+.15*n(vec2(t*13.,5.));
 /* a fire that is in the picture: its tongues rise */
 d+=m.g*vec2((fbm(vec2(p.x*.07,p.y*.05+t*2.4))-.5)*17.,(fbm(vec2(p.x*.09+9.,p.y*.04+t*2.1))-.45)*24.);
 ${PRE}
 vec4 k=G(p+d);k.rgb*=1.+m.g*(fl-.85)*.55;
 float lum=dot(k.rgb,vec3(.3,.6,.1)),sky=.93+.15*smoothstep(.25,.75,fbm(p*.0023+vec2(-t*.05,t*.012)));
 ${POST}
 gl_FragColor=vec4(min(k.rgb,vec3(k.a)),k.a);}`;
  const sh = (y, s) => { const o = gl.createShader(y); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
  let pr; try { pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); } catch (e) { window.__aliveError = String(e); return; } if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return; gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const T = gl.getUniformLocation(pr, 't'), load = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });
  const tex = (k, n, i, pm, f) => { gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, pm); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i); for (const [p, v] of [[gl.TEXTURE_MIN_FILTER, f], [gl.TEXTURE_MAG_FILTER, f], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, p, v); gl.uniform1i(gl.getUniformLocation(pr, n), k); };
  Promise.all([load(img.currentSrc || img.src), load('/works-kit/map-' + K + (LINE ? '.png' : '.webp')), K === 'fence' ? load('/works-kit/flame.webp') : null]).then(([g, m, f]) => {
    tex(0, 'A', g, true, gl.LINEAR); tex(1, 'M', m, false, LINE ? gl.NEAREST : gl.LINEAR); if (f) tex(2, 'B', f, true, gl.LINEAR);
    let on = false, last = 0, t = 3, id = 0, q = 1, slow = 0, n0 = 0;
    const size = () => { const w = Math.min(Z[0], Math.round(img.clientWidth * Math.min(devicePixelRatio || 1, 2) * 1.15 * q)), hh = Math.round(w * Z[1] / Z[0]); if (w && c.width !== w) { c.width = w; c.height = hh; gl.viewport(0, 0, w, hh); } };
    const draw = () => { gl.uniform1f(T, t); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    const go = n => { id = requestAnimationFrame(go); if (n - last < 31) return; const gap = n - last; t = (t + Math.min(.1, gap / 1000)) % 3600; last = n; draw(); /* a slow phone gets fewer pixels, not fewer frames */ if (gap < 400) { n0++; if (gap > 58) slow++; } if (n0 >= 40) { if (slow > 24 && q > .45) { q *= .72; size(); } n0 = slow = 0; } };
    size(); draw(); if (gl.getError()) return; c.className = 'yl-live'; c.setAttribute('aria-hidden', 'true'); img.after(c); img.style.visibility = 'hidden';
    new IntersectionObserver(e => { const v = e[e.length - 1].isIntersecting; if (v === on) return; on = v; cancelAnimationFrame(id); if (on) { size(); last = performance.now(); go(last + 40); } }).observe(c);
    addEventListener('resize', size); c.addEventListener('webglcontextlost', () => { cancelAnimationFrame(id); c.remove(); img.style.visibility = ''; });
    window.__alive = x => { cancelAnimationFrame(id); t = x; draw(); };
  }).catch(() => {});
})();
