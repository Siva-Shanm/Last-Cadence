/* concept only: the Glass Conservatory, a noon that never ends */
const V={leaf:R('#174a30','#2f8a48','#9ee065'),vine:R('#102c22','#235c3a','#54a04c'),deep:R('#0b2420','#174038','#2f6a50'),pat:R('#1b403f','#3f8072','#97d8b6'),iron:R('#14252a','#2f464a','#6f918a'),glass:R('#5cbfa8','#b0f0d8','#f4fff4'),petal:R('#a3265c','#ff6c98','#ffd2d8'),linen:R('#7c7650','#d2c898','#fdf8d6'),straw:R('#96682a','#e0b04e','#fff0a4'),bark:R('#2e2420','#5a4634','#93774e'),copper:R('#7a3a2a','#cc7448','#ffc48a'),water:R('#2a8fb0','#6fdcec','#e8ffff'),hot:R('#ff4f86','#ff9ab4','#fff4ea'),sun:R('#ffc23c','#ffe98a','#fffdea'),thorn:R('#3a1838','#6d2f58','#b0628a'),skin:R('#8fa08e','#d8e4d0','#fbfff4'),steel:R('#4a7f86','#a6d8d0','#f6fffa'),wing:R('#4a3a28','#a5854e','#f0dca0')};
for(const c of[V.hot[0],V.hot[1],V.sun[0],V.sun[1],V.water[1]])EM.add(c);
const mid2=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];
/* one leaf: two halves and a bright rib. a uses pt angles: 0 down, 90 right, 180 up */
function leafAt(s,p,a,l,wd,m=V.leaf){const e=pt(p,a,l),A=pt(pt(p,a,l*.4),a+90,wd),B0=pt(pt(p,a,l*.4),a-90,wd);s.poly([p,A,e],F1(m[1]));s.poly([p,B0,e],F1(m[0]));s.line(...p,...pt(p,a,l*.8),m[2]);if(wd>3)s.line(...A,...pt(p,a,l*.75),m[2])}
function fern(s,p,a,l,wd,n,m=V.leaf,bend=0){let q0=p,g=a;for(let i=0;i<n;i++){const k=1-i/n,z=l/n;leafAt(s,q0,g+58,wd*k+1,1+k*1.6,m);leafAt(s,q0,g-58,wd*k+1,1+k*1.6,m);const e=pt(q0,g,z);s.line(...q0,...e,m[1]);q0=e;g+=bend/n}return q0}
function vine(s,pts,r0,r1,m=V.vine,lf=0,t=0){for(let i=1;i<pts.length;i++){const k=(i-1)/(pts.length-1),k2=i/(pts.length-1);s.cap(...pts[i-1],...pts[i],lerp(r0,r1,k),lerp(r0,r1,k2),m);if(lf&&i%lf===0)leafAt(s,pts[i],90+(i&1?70:-110)+Math.sin(t*2+i)*8,5+r0,1.8)}}
const curve=(a,b,c,n=8)=>Array.from({length:n+1},(_,i)=>{const k=i/n,u=1-k;return[u*u*a[0]+2*u*k*b[0]+k*k*c[0],u*u*a[1]+2*u*k*b[1]+k*k*c[1]]});
function bloom(s,p,r,m,n=6,sp=0,mid=V.sun){for(let i=0;i<n;i++){const a=i*360/n+sp;s.ell(...pt(p,a,r*.62),r*.46,r*.46,m)}s.ell(...p,r*.36,r*.36,mid)}
/* ---------- the place ---------- */
function house(kind){const s=new Spr(LW,H);let z=kind*331+17;const r=()=>(z=z*16807%2147483647)/2147483647,cx=LO+200;
 if(kind===0){const ib=R('#2c6a58','#3f8a6c','#7cc494'),rib=(x0,y0,x1,y1,bow,c,wd)=>{const P0=curve([x0,y0],[(x0+x1)/2+bow,(y0+y1)/2-Math.abs(bow)*.4],[x1,y1],26);for(let i=1;i<P0.length;i++)s.line(...P0[i-1],...P0[i],c,wd)};
  /* the dome: ribs down from the crown, hoops across */
  for(const x of[-250,-190,-138,-92,-46,0,46,92,138,190,250]){rib(cx+x*.12,-26,cx+x*1.12,150,x*.42,ib[0],1);for(let k=0;k<1;k++)rib(cx+x*.12+1,-26,cx+x*1.12+1,150,x*.42,ib[2],1)}
  for(const[y,h]of[[16,16],[44,20],[76,20],[108,16]])rib(cx-262,y+h+14,cx+262,y+h+14,0,ib[0],1),rib(cx-262,y+h,cx+262,y+h,.01,ib[1],1);
  /* a far jungle, pale with haze */
  const G=[R('#4f9a6a','#74b878','#b4dc8c'),R('#2f7a56','#4c9a60','#8cc870')];for(const[l,b0]of[[0,118],[1,132]])for(let x=-10;x<LW+10;x+=7+r()*8){const h=b0-r()*26*(Math.abs(x-cx)<70?.35:1),n=3+r()*4|0;for(let i=0;i<n;i++)leafAt(s,[x,152],180+(i-n/2)*18+r()*10,152-h,3+r()*4,G[l])}
  for(let i=0;i<46;i++)s.ell(r()*LW,122+r()*26,1.4,1.2,R('#e87f9c','#ffb0bc','#ffe6dc'))}
 else{const I=R('#0f3230','#1c4e46','#4c9478'),pier=(x,wd)=>{for(let y=0;y<154;y++)for(let i=0;i<wd;i++)s.px(x+i,y,I[i>wd*.7?2:i<wd*.4?0:1]);for(const y of[30,92,140])for(let k=0;k<4;k++)for(let i=-2;i<wd+2;i++)s.px(x+i,y+k,I[k?1:2]);for(let k=0;k<12;k++)for(let i=-(k>>1);i<wd+(k>>1);i++)s.px(x+i,142+k,I[k<2?2:0])},
  arch=(a,b,y)=>{const P0=curve([a,y+46],[(a+b)/2,y-50],[b,y+46],30);for(let i=1;i<P0.length;i++){s.line(...P0[i-1],...P0[i],I[0],4);s.line(...P0[i-1],...P0[i],I[2],1)}for(let i=3;i<P0.length-2;i+=3)s.line(...P0[i],P0[i][0],y-24,I[1])};
  arch(24,116,30);arch(404,496,30);for(const x of[16,112,398,492])pier(x,x===112||x===398?8:12);
  /* hanging baskets, curtains of vine */
  for(const[x,y]of[[70,52],[450,60]]){s.line(x,0,x,y,I[2]);s.ell(x,y+4,10,5,V.bark);for(let i=0;i<9;i++)vine(s,curve([x-8+i*2,y+5],[x-14+i*3.4,y+18],[x-12+i*3,y+18+r()*26],5),1.2,.6,V.leaf,2);bloom(s,[x-5,y+3],4,V.petal,5);bloom(s,[x+5,y+5],4,V.petal,5,30)}
  for(let i=0;i<26;i++){const x=i<13?i*9:LW-i*9+110,l=14+r()*44;vine(s,curve([x,0],[x+r()*8-4,l*.6],[x+r()*10-5,l],6),1.2,.6,V.vine,1)}
  /* giant leaves at the walls */
  for(const[x,g]of[[4,1],[LW-4,-1],[60,1],[LW-60,-1]])for(let i=0;i<5;i++)leafAt(s,[x+r()*16-8,156],180-g*(14+i*13)+r()*8,44+r()*40-(x>40&&x<LW-40?22:0),8+r()*4,i&1?V.vine:V.deep);
  for(const[x,h]of[[132,34],[386,40]]){for(let i=0;i<7;i++)fern(s,[x,155],180+(i-3)*20,h,10,7,i&1?V.vine:V.leaf,(i-3)*16)}for(let i=0;i<9;i++)bloom(s,[r()>.5?20+r()*100:400+r()*110,138+r()*12],3+r()*3,V.petal,5,i*20)}
 s.g.putImageData(s.im,0,0);return s.c}
function fronds(){const c=mk(LW,H+40),g=c.getContext('2d');g.filter='blur(3px)';g.fillStyle='#04140f';const lf=(x,y,a,l,w0)=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.45,-w0,l,0);g.quadraticCurveTo(l*.45,w0,0,0);g.fill();g.restore()};
 for(const[x,y,d]of[[-10,60,1],[LW+10,50,-1]])for(let i=0;i<7;i++)lf(x,y+i*8,d>0?-.9+i*.38:Math.PI+.9-i*.38,86-i*4,11);for(let i=0;i<6;i++){lf(-8,H+34,-1.35+i*.2,90-i*8,13);lf(LW+8,H+34,Math.PI+1.35-i*.2,90-i*8,13)}return c}
const SUN=[200,30];
function noon(){const o=GLX,T=THREE,tx=(c,f=T.NearestFilter)=>{const e=new T.CanvasTexture(c);e.minFilter=e.magFilter=f;e.generateMipmaps=false;return e};
 o.mBg.uniforms.far.value=tx(house(0));o.mBg.uniforms.mid.value=tx(house(1));o.mMain.uniforms.near.value=tx(fronds(),T.LinearFilter);
 o.mBg.fragmentShader=COMMON+`uniform sampler2D far,mid;uniform vec2 d;uniform float phase;uniform vec2 sun;
vec4 lay(sampler2D s,vec2 p){return texture2D(s,vec2((p.x+${LO}.)/${LW}.,1.-p.y/225.));}
void main(){vec2 p=floor(vec2(vUv.x*400.,(1.-vUv.y)*225.))+.5;vec2 s=p-d*.92;float y=clamp(s.y/152.,0.,1.);
 vec3 k=mix(vec3(.045,.23,.21),vec3(.15,.46,.32),smoothstep(0.,.5,y));k=mix(k,vec3(.50,.76,.40),smoothstep(.4,.86,y));k=mix(k,vec3(.86,.95,.56),smoothstep(.8,1.05,y));
 float ds=length((s-sun)*vec2(1.,1.1));k+=vec3(.95,.9,.45)*exp(-ds/46.)*.95;
 vec2 cp=vec2(s.x*.012-t*.010,s.y*.05);float cl=fbm(cp+fbm(cp*1.7)*1.2);k=mix(k,vec3(.80,.97,.72),smoothstep(.52,.8,cl)*.42*smoothstep(1.,.2,y));
 float disc=step(ds,27.);k=mix(k,mix(vec3(1.7,1.55,.85),vec3(1.95,1.9,1.4),step(ds,23.5)),disc);
 for(int i=0;i<3;i++){float a=float(i)*2.1+.4;float b=abs(fract((s.x-sun.x-(s.y-sun.y)*(.55-float(i)*.55))/74.+float(i)*.31)-.5);k+=vec3(.5,.55,.25)*smoothstep(.16,.0,b)*.10*(.7+.3*sin(t*.5+a));}
 k=floor(k*15.+bay(p))/15.;
 vec4 q=lay(far,p-d*.75);k=mix(k,mix(q.rgb*q.rgb*1.5,vec3(.62,.86,.46),.30+.2*y*y),q.a*(1.-disc*.55));
 k=mix(k,vec3(.70,.90,.52),smoothstep(105.,152.,p.y)*.38*(.5+fbm(vec2(p.x*.02-t*.04,p.y*.06))));
 q=lay(mid,p-d*.4);k=mix(k,q.rgb*q.rgb*1.3+vec3(.0,.025,.02),q.a);
 k=mix(k,k*vec3(.95,.72,.62),(phase-1.)*.3);gl_FragColor=vec4(max(k,0.),1.);}`;
 let f=F_MAIN;const r=(a,b)=>{if(!f.includes(a))throw a;f=f.split(a).join(b)};
 r('pl+=LC[i]*L[i].w*a*a;}','pl+=LC[i]*L[i].w*a*a;}pl=min(pl*.62,vec3(.95));');r('gl.rgb*gl.a*1.55','gl.rgb*gl.a*1.25');r('vec3(.17,.07,.17),vec3(.30,.12,.22)','vec3(.05,.15,.13),vec3(.13,.27,.20)');r('min(rf,vec3(1.25,.95,.7))*fr*vec3(.86,.60,.66)','min(rf,vec3(1.,1.15,.8))*fr*vec3(.46,.72,.60)');r('vec3(1.5,.85,.45)','vec3(1.1,1.1,.6)');r('vec3(1.2,.66,.42)','vec3(.75,.95,.5)');r('vec3(.98,.50,.42)','vec3(.62,.86,.55)');r('vec3(1.,.55,.32)*ray','vec3(.9,1.,.5)*ray');r('vec3(1.25,.66,.36)','vec3(1.15,1.2,.72)');r('vec3(.80,.62,.80),vec3(1.02,.86,.84)','vec3(.66,.80,.76),vec3(1.,1.02,.9)');r('vec3(.95,.48,.42)','vec3(.55,.8,.5)');r('vec3(.62,.26,.36)','vec3(.16,.40,.28)');r('vec3(.045,.016,.05)','vec3(.006,.04,.03)');
 o.mMain.fragmentShader=f;o.mBr.fragmentShader=F_BR.replace('vec3(1.,.62,.4)*.05','vec3(.9,1.,.6)*.035');for(const m of[o.mBg,o.mMain,o.mBr])m.needsUpdate=true;
 o.mBg.uniforms.sun.value.set(...SUN);o.mMain.uniforms.sun.value.set(...SUN);
 let src=render.toString();const g=(a,b)=>{if(!src.includes(a))throw a;src=src.split(a).join(b)};g("(196+D[0]","("+SUN[0]+"+D[0]");g("(106+D[1]","("+SUN[1]+"+D[1]");g("'#ff8a4a':'#ffd08a'","'#c8e86a':'#fff6b0'");g("light(B.x-10,100,70+b.phase*14,'#ff7a35',.5+b.phase*.22+B.glow*.5)","light(N.x-4,150,86,'#ffe98a',.35+N.lamp*.7)");g("if(B.gl[i])light","if(0)light");
 g('const fs=title?[]','if(!title)drawBack(now);const fs=title?[]');(0,eval)(src)}
let drawBack=()=>{};
