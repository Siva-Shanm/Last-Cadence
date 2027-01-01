/* ---------- the Violet Terminus (levels 26 to 35): the drawing kit and everybody who waits there ----------
   Poses are values in o.q (see QV), worked out from the clips in station_clips.js. Drawn in concept as docs/concepts/areas */
/* pose of the one being drawn: lean in degrees (to the left), sq squash */
const QP={lean:0,sq:0},QV=(o,k,d=0)=>o&&o.q&&o.q[k]!==undefined?o.q[k]:d;
const A3=(()=>{const TAU=Math.PI*2,S=Math.sin,C0=Math.cos,BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],bayer=(x,y)=>BY[(y&3)*4+(x&3)]/16;
const ramp=(...a)=>a.map(hex),glow=(...a)=>{const r=a.map(hex);for(const c of r)EM.add(c);return r};
const sm=(P,closed=1,n=7)=>{const o=[],L=P.length,g=i=>closed?P[(i+L)%L]:P[clamp(i,0,L-1)];for(let i=0;i<(closed?L:L-1);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;o.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t2+(3*b[q]-a[q]-3*c[q]+d[q])*t3)))}}if(!closed)o.push(P[L-1]);return o};
/* fill a polygon. m: tones dark to light, or a function(x,y,fx,fy) that gives a colour. o.b brighter or darker, o.di how much dither */
const fill=(s,P,m,o={})=>{let a=1e9,b=-1e9;for(const q of P){a=Math.min(a,q[1]);b=Math.max(b,q[1])}const fn=typeof m==='function',n=m.length,di=o.di??.55;
 for(let y=Math.ceil(a);y<=b;y++){const xs=[];for(let i=0;i<P.length;i++){const u=P[i],v=P[(i+1)%P.length];if((u[1]<=y)!==(v[1]<=y))xs.push(u[0]+(y-u[1])/(v[1]-u[1])*(v[0]-u[0]))}xs.sort((i,j)=>i-j);
  for(let i=0;i+1<xs.length;i+=2){const l=Math.round(xs[i]),r=Math.round(xs[i+1]);for(let x=l;x<=r;x++){const fx=(x-l)/(r-l||1),fy=(y-a)/(b-a||1);if(fn){const c=m(x,y,fx,fy);if(c)s.px(x,y,c);continue}
   const v=(o.v?o.v(fx,fy,x,y):1-fx*.72-fy*.42)+(o.b||0);s.px(x,y,m[clamp(Math.floor(v*n+(bayer(x,y)-.5)*di),0,n-1)])}}}};
const blob=(s,P,m,o)=>fill(s,sm(P),m,o);
/* a tube along points, r(k) its radius. Light falls from the upper left */
const along=(P,st=.45)=>{const o=[];let d=0,T=0;for(let i=1;i<P.length;i++)T+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1e-6,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;for(let q=0;q<l;q+=st)o.push([a[0]+(b[0]-a[0])*q/l,a[1]+(b[1]-a[1])*q/l,nx,ny,(d+q)/T,d+q]);d+=l}return o};
const tube=(s,P,r,m,o={})=>{const R0=typeof r==='function'?r:k=>lerp(r[0],r[1],k),n=m.length,pat=o.pat;for(const[x,y,nx,ny,k,d]of along(P)){const w=R0(k);for(let a=-w;a<=w;a+=.5){const u=w?a/w:0,lit=-(nx*.72+ny*.7)*u,c=pat&&pat(k,u,d);const v=.5+lit*.52+(o.b||0);const X=x+nx*a,Y=y+ny*a;s.px(X,Y,c||m[clamp(Math.floor(v*n+(bayer(X|0,Y|0)-.5)*.5),0,n-1)])}}const e=P[P.length-1],w=R0(1);if(w>1.2&&!o.flat)s.ell(e[0],e[1],w,w,[m[0],m[n>>1],m[n-1]])};
const line=(s,P,c,w=1)=>{for(let i=1;i<P.length;i++)s.line(...P[i-1],...P[i],c,w)};
/* one feather or petal: lit half, dark half, rib. a: 0 down, 90 right, 180 up */
const feather=(s,p,a,l,w,m,tip,bend=0)=>{a+=QP.lean;const C=[];for(let i=0;i<=8;i++){const k=i/8;C.push(pt(pt(p,a,l*k),a+90,bend*k*k))}const L=[],Q=[];for(let i=0;i<=8;i++){const k=i/8,z=w*Math.sin(Math.min(1,k*1.25+.12)*Math.PI*.62)*(k>.8?(1-k)/.2*.75+.25*(1-(k-.8)/.2):1),d=a;L.push(pt(C[i],d+90,z));Q.push(pt(C[i],d-90,z))}
 fill(s,[...C,...Q.reverse()],[m[1]]);fill(s,[...C,...L.reverse()],[m[2]]);line(s,C.slice(0,8),m[m.length-1]);if(tip){const e=C[8],f=C[5];fill(s,[L[3]||f,pt(C[6],a+90,w*.6),e,pt(C[6],a-90,w*.6)],[tip])}};
const orb=(s,p,r,m,rim)=>{if(rim){s.ell(...p,r+1.7,r+1.7,rim)}for(let i=0;i<m.length;i++){const q=r*(1-i/m.length*.95);s.ell(p[0]-i*.25,p[1]-i*.25,q,q,[m[i],m[i],m[i]])}};
const tassel=(s,p,l,m,g,sw=0)=>{s.ell(p[0],p[1],1.5,1.5,g);for(let i=-1;i<=1;i++)line(s,[[p[0]+i*.6,p[1]+1],[p[0]+i*1.3+sw*.5,p[1]+l*.55],[p[0]+i*1.6+sw,p[1]+l]],m[1+i])};
const rim=(s,P,c,w=1)=>line(s,[...P,P[0]],c,w);
const mirror=(P,x)=>P.map(([a,b])=>[2*x-a,b]);
return{S,C0,ramp,glow,sm,fill,blob,tube,line,feather,orb,tassel,rim,along,bayer,mirror}})();
const CAST={};let KST;
{const{S,C0,ramp,glow,sm,fill,blob,tube,line,feather,orb,tassel,rim,along,bayer}=A3;
const K={coal:ramp('#0d0a18','#1a1530','#2c2448','#453a66','#6d5f92'),vio:ramp('#1d1236','#33205a','#50358a','#7a58b8','#b096e6'),wine:ramp('#260a22','#4a1236','#7a2048','#b23c5c','#ee7e84'),
 cream:ramp('#6a4c6e','#a5839a','#d8b9b4','#f6e2cc','#fffaf0'),brass:ramp('#4a2420','#8a4a26','#cf8632','#f6c45c','#fff0b0'),fur:ramp('#4a3a6c','#7a6a9c','#a99ac6','#d6cae2','#fff8f2'),hair:ramp('#1e1428','#3a2440','#5e3c58','#8a5f6c','#c8988a'),teal:ramp('#10283c','#1c4a5c','#2f7a80','#5cb4a4','#b8ecd0'),
 amber:glow('#ff8a2c','#ffb648','#ffe08a','#fffbe4'),red:glow('#c81e30','#ff4a3c','#ffa078','#fff0dc'),steam:ramp('#4a3a78','#7460a4','#a892cc','#d8c8ea','#fdf6ff')};
const k1=c=>[c,c,c];
const P0=(x,y)=>(u,v)=>{const a=QP.lean*Math.PI/180,c=C0(a),z=S(a);u*=1+QP.sq*.35;v*=1-QP.sq;return[x+u*c-v*z,y-v*c-u*z]},put=(p,l)=>l.map(q=>p(...q));KST={K,k1,P0,put};
/* the small one: a hare whose ears are two endless strips of tickets */
CAST.hare={wide:20,draw(s,x,y,t,o){const b=S(t*2.2)*.8,p=P0(x,y),j=QV(o,'leap'),ear=(p0,ph,far)=>{const C=[p0],wh=QV(o,far?'w2':'w1');for(let i=1;i<=9;i++){const k=i/9;C.push(far?[p0[0]+k*34,p0[1]-S(k*2.1+.2)*43+k*6+S(t*2.4-k*4+ph)*4*k]:[p0[0]+k*54,p0[1]-S(k*2.6+.2)*23+k*13+S(t*2.4-k*4+ph)*4.5*k]);if(wh){const L=C[i],W1=[p0[0]-k*(54+wh*26),p0[1]-S(k*3.1)*(far?26:12)*(1.3-wh)+k*10];C[i]=[lerp(L[0],W1[0],Math.min(1,wh)),lerp(L[1],W1[1],Math.min(1,wh))-S(Math.min(1,wh)*Math.PI)*k*40]}}
  const Q=sm(C,0,5),m=far?ramp('#7a4a3a','#b87848','#dca060'):ramp('#c8823c','#f2bc62','#ffe6a6');for(const[a,c,nx,ny,k,d]of along(Q)){const wd=1.6+S(Math.min(1,k*2.2)*1.57)*3.6;for(let o=-wd;o<=wd;o+=.5){const u=o/wd,e=Math.abs(u)>.72,dd=d%9;if(k>.955&&Math.abs(u)<(k-.955)*18)continue;const hole=Math.hypot(dd-4.5,o)<1.35,perf=dd<.6;s.px(a+nx*o,c+ny*o,hole?(far?m[0]:hex('#5a2e4a')):perf?m[0]:e?m[Math.floor(d/1.5)%2?0:1]:m[far?1:2])}}};
  ear(p(-11,40),1.2,1);
  /* tail: a bundle of stubs */
  for(const[a,l]of[[62,15],[84,17],[108,14]])feather(s,p(15,18),a+S(t*2+a)*5,l,3.2,K.brass);
  /* far legs */
  tube(s,[p(-5,17),p(-3-j*6,9+j*5),p(-5-j*15,1+j*10)],[3,1.8],K.fur,{b:-.3});tube(s,[p(13,12),p(9+j*9,4+j*3),p(1+j*26,1+j*3)],[4,2],K.fur,{b:-.3});
  blob(s,put(p,[[-15,19],[-14,29+b],[-5,32+b],[6,31+b],[16,25],[19,15],[14,7],[2,8],[-9,11]]),K.fur);
  /* haunch and long foot */
  blob(s,put(p,[[2,13],[5,22],[13,23],[18,14],[14,6],[5,5]]),K.fur,{b:.06});line(s,sm(put(p,[[2,12],[4,20],[10,23]]),0),K.fur[1]);tube(s,[p(13,5),p(5+j*15,2.2-j*1),p(-3+j*36,1.4-j*2)],[3,1.9],K.fur);
  tube(s,[p(-11,18),p(-12.5-j*8,9+j*5),p(-15-j*16,1.4+j*12)],[3.4,1.9],K.fur);
  /* chest ruff, conductor's collar */
  blob(s,put(p,[[-19,25+b],[-17,18],[-11,14],[-7,20],[-8,29+b]]),K.fur,{b:.25});
  /* head */
  blob(s,put(p,[[-29,33+b],[-26,39+b],[-19,43+b],[-12,41+b],[-9,35+b],[-13,30+b],[-22,29+b]]),K.fur,{b:.06});s.ell(...p(-14,34+b),3.4,3,k1(K.fur[2]));
  tube(s,sm(put(p,[[-19,28+b],[-13,27+b],[-7,31+b]]),0),[2.2,2.2],K.wine);s.ell(...p(-17,26+b),2,2,K.brass.slice(1,4));
  s.ell(...p(-21,37+b),2.9,2.9,k1(INK));s.ell(...p(-21,37+b),2.1,2.1,[K.amber[0],K.amber[1],K.amber[2]]);s.px(...p(-21.5,38+b),K.amber[3]);s.px(...p(-29,34+b),K.wine[3]);s.line(...p(-27,31+b),...p(-24,31+b),K.fur[0]);
  /* star punched in the forehead */
  for(const[a,c]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])s.px(...p(-16+a,39.5+c+b),K.amber[2]);
  ear(p(-14,41+b),0,0)},lights:[[-18,36,26,'#ffb04c',.12]],glow:.6};

/* first elite: an engine in the shape of a warhorse. Shoulder and haunch are its driving wheels */
CAST.courser={wide:40,draw(s,x,y,t,o){const b=S(t*1.8)*.9,p=P0(x,y),hot=K.amber,arch=S(t*.9)*1.5;
  const fl0=QV(o,'fl'),flame=(q,a,l,w,i)=>{const g=S(t*(4+fl0*3)+i*1.3)*7;l*=1+fl0*.5;w*=1+fl0*.15;feather(s,q,a+g,l,w,[K.coal[1],K.coal[2],K.vio[2],K.vio[3]],0,S(t*3+i)*3);feather(s,q,a+g,l*.66,w*.66,[K.wine[1],K.wine[2],K.wine[3],K.red[1]],0,2);feather(s,q,a+g,l*.38,w*.5,[K.red[0],K.red[1],hot[1],hot[2]])};
  /* tail */
  for(let i=0;i<7;i++)flame(p(32,60+b-i),62+i*13,48-Math.abs(i-3)*4,5,i);
  let li=0;const run=QV(o,'run'),rph=QV(o,'rp'),leg=(P,r,m,bb,hoof)=>{const i=li++,fr=i===1||i===3,w=rph+[0,Math.PI,.7,Math.PI+.7][i],dx=S(w)*run*24,dy=Math.max(0,C0(w))*run*12+(fr?QV(o,'rear')*(i===1?22:12):0);P=P.map(([a,c],n)=>{const k=n/(P.length-1);return[a+dx*k*k-(fr?QV(o,'rear')*k*10:0),c+dy*k]});tube(s,sm(put(p,P),0,6),k=>lerp(r[0],r[1],Math.min(1,k*1.5)),m,{b:bb});const e=P[P.length-1];fill(s,put(p,[[e[0]-5,e[1]-3.4],[e[0]+4,e[1]-3.4],[e[0]+3,e[1]+3],[e[0]-2.6,e[1]+3]]),K.brass,{b:bb});const k=P[P.length-2];s.ell(...p(...k),r[1]+1.4,r[1]+1.4,K.brass.slice(1,4))};
  leg([[30,56+b],[30,40],[39,25],[35,9],[32,3.4]],[9,2.5],K.coal,-.28);leg([[-20,52+b],[-36,45],[-45,34],[-40,20],[-45,13]],[7.5,2.3],K.coal,-.28);
  /* barrel */
  const body=sm(put(p,[[-27,48+b],[-28,58+b],[-18,69+b],[-2,67+b],[14,65+b],[27,68+b],[36,58+b],[33,47+b],[20,43],[2,39],[-16,41]]));fill(s,body,K.coal,{b:.02});
  /* the fire behind its ribs */
  for(let i=0;i<6;i++){const u=-8+i*5,k=.5+.5*S(t*5+i*.9),Q=sm(put(p,[[u+1,61+b],[u-1.6,52+b],[u+.6,44]]),0);tube(s,Q,k2=>2.1*S(k2*Math.PI*.9+.2)+.3,[INK,INK,INK],{flat:1});tube(s,Q,k2=>1.5*S(k2*Math.PI*.9+.2),[hot[0],hot[0],hot[k>.5?2:1]],{flat:1})}
  line(s,sm(put(p,[[-16,67+b],[2,64+b],[24,66+b]]),0),K.brass[3],2);line(s,sm(put(p,[[-16,42.5],[2,40.5],[20,44]]),0),K.brass[2]);
  /* near legs */
  leg([[27,54+b],[21,40],[30,25],[26,9],[23,3.4]],[10,2.8],K.coal,.04);leg([[-20,50+b],[-22,36],[-23,24],[-22,9],[-24,3.4]],[8,2.7],K.coal,.04);
  /* mane first, then the arched neck over it */
  for(let i=0;i<10;i++){const k=i/9,q=p(lerp(-31,-5,k**1.15),lerp(101,70,k**1.5)+b+arch*(1-k)+S(k*3.1)*4);flame(q,150-k*48,37-Math.abs(k-.45)*16,4.6,i+4)}
  blob(s,put(p,[[-29,50+b],[-35,64+b],[-42,80+b+arch],[-40,92+b+arch],[-32,101+b+arch],[-22,97+b+arch],[-12,84+b+arch*.5],[-4,69+b],[-14,55+b]]),K.coal,{b:.05});
  /* plates down the neck */
  for(let i=0;i<5;i++){const k=i/4,a=[lerp(-41,-29,k),lerp(88,60,k)+b+arch*(1-k)],c=[lerp(-22,-6,k),lerp(95,70,k)+b+arch*(1-k)],Q=sm(put(p,[a,[lerp(a[0],c[0],.5)-1,lerp(a[1],c[1],.5)-4],c]),0);line(s,Q,K.brass[2]);line(s,Q.map(([u,v])=>[u,v-1]),K.coal[4])}
  /* driving wheels and the rod between them */
  const W1=p(-19,54+b),W2=p(26,54+b),wa=t*1.4+QV(o,'ws'),wheel=(c,r)=>{s.ell(...c,r+1.4,r+1.4,k1(INK));s.ell(...c,r,r,K.brass.slice(1,4));s.ell(...c,r-2.2,r-2.2,k1(K.wine[1]));for(let i=0;i<8;i++){const a=i*Math.PI/4+wa;s.line(...c,c[0]+C0(a)*(r-2),c[1]+S(a)*(r-2),K.brass[3])}s.ell(...c,3,3,K.brass.slice(2,5))};wheel(W1,11);wheel(W2,12);const e1=[W1[0]+C0(wa)*6.5,W1[1]+S(wa)*6.5],e2=[W2[0]+C0(wa)*6.5,W2[1]+S(wa)*6.5];s.cap(...e1,...e2,3.2,3.2,k1(INK));s.cap(...e1,...e2,2,2,[K.cream[1],K.cream[2],K.cream[4]]);for(const e of[e1,e2])s.ell(...e,2.6,2.6,K.brass.slice(2,5));
  /* head */
  const hv=b+arch*1.2,h=(u,v)=>p(u,v+hv);for(const[u,a]of[[-29,172],[-34,186]])feather(s,h(u,99),a,13,3.4,K.coal);
  blob(s,[h(-31,101),h(-40,101),h(-49,91),h(-58,79),h(-61,72),h(-57,68),h(-51,71),h(-44,78),h(-36,83),h(-29,91)],K.coal,{b:.1});
  fill(s,sm([h(-36,102),h(-42,100),h(-51,89),h(-60,76),h(-57,76),h(-49,86),h(-40,95)]),K.brass,{b:.1});line(s,[h(-58,70),h(-52,73)],INK);s.ell(...h(-58,75),1.2,1.2,k1(K.red[1]));
  s.ell(...h(-41,91),2.6,2,k1(INK));fill(s,[h(-44,90),h(-38,93),h(-39,90)],[K.red[1],hot[1],hot[2]]);
  orb(s,h(-43,100),4.6,hot,K.brass.slice(1,4));
  /* breath */
  for(let i=0;i<4;i++){const k=(t*.6+i*.25)%1;if(k<.8)s.ell(...h(-63-k*17,70+k*10+S(i*2)*3),.8+k*2,.8+k*1.6,K.steam.slice(2,5))}},lights:[[4,52,46,'#ff8a2c',.22],[-43,100,44,'#ffd07a',.22]],glow:.5};

/* second elite: whoever calls the trains. The cape is a departure board, and the letters blow off it */
CAST.master={wide:24,glow:.55,draw(s,x,y,t,o){const b=S(t*1.4)*.8,p=P0(x,y),sw=S(t*1.3)*3,sw2=S(t*1.3-1)*3;
  /* cape, blown out behind: wine lining, then the board */
  const flap=P=>fill(s,sm(P),(X,Y,fx,fy)=>{const dx=X-x,dy=y-Y,u=dx*.94-dy*-.34,v=dy*.94-dx*.34,row=Math.floor((v+200)/7),ry=(v+200)%7,cx=Math.floor((u+200)/5),rx=(u+200)%5,id=((cx*7+row*13)%23+23)%23,turn=(t*1.5+id*.37)%6<.25;if(ry<1||rx<.9)return K.coal[0];const hit=(row*5)%3===1&&(cx+row*2)%7<4;if(hit&&!turn&&rx>1.4&&ry>1.8&&ry<5.9&&((Math.floor(rx)*3+Math.floor(ry)*5+id)%4))return K.amber[fx>.6?0:1];return turn?K.cream[2]:K.coal[clamp(Math.floor((1.1-fx*.75)*3.2+(ry>3.6?.9:.2)),1,4)]});
  const cs=QV(o,'cs'),hem=[[60+sw,24+sw2],[52+sw,14],[45+sw*.8,19],[38+sw2,6],[30+sw*.6,11],[22+sw2*.5,2],[14,8]].map(([u,v],i)=>[u+cs*(26-i*3),v+cs*(44-i*6)+S(t*9+i)*cs*3]);
  blob(s,put(p,[[-4,94+b],[10,92+b],[20,78],[34+sw*.5+cs*14,52+sw2*.5+cs*26],...hem.map(([u,v])=>[u-4,v-3]),[2,40]]),K.wine,{b:-.1});
  flap(put(p,[[0,94+b],[12,92+b],[22+cs*3,79+cs*6],[38+sw*.5+cs*14,54+sw2*.5+cs*26],...hem,[9,34],[4,66]]));line(s,sm(put(p,[[12,92+b],[22+cs*3,79+cs*6],[38+sw*.5+cs*14,54+sw2*.5+cs*26],hem[0]]),0),K.brass[3],2);
  for(let i=0;i<9;i++){const k=(t*.22+i*.113)%1,q=p(50+k*34+S(i*4)*8,24+i*4+S(k*6+i)*6+k*12),c=Math.abs(C0(t*3+i))*2.6+.6;fill(s,[[q[0]-c,q[1]-2],[q[0]+c,q[1]-3],[q[0]+c,q[1]+2],[q[0]-c,q[1]+3]],i%3?k1(K.coal[3]):k1(K.amber[1]))}
  /* long legs, one in front of the other */
  const boot=(a,z)=>{const m=z?K.coal:K.coal.slice(0,3);tube(s,sm(put(p,a),0),[5.2,2.6],m,{b:z?.1:0});const e=a[a.length-1];fill(s,sm(put(p,[[e[0]+3,e[1]+5],[e[0]+3.4,0],[e[0]-3,1],[e[0]-11,0],[e[0]-10,2.6],[e[0]-3,7]]),1,4),m);line(s,put(p,[[a[1][0]-3.6,a[1][1]+1],[a[1][0]+4,a[1][1]+2]]),K.brass[3],2)};
  boot([[3,46],[8,25],[9,5]],0);boot([[-4,46],[-7,25],[-10,5]],1);
  /* coat: narrow waist, tails that flick */
  blob(s,put(p,[[3,60],[10,48],[17+sw*.6,26],[23+sw,11],[13+sw*.7,15],[6,30],[0,42]]),K.vio,{b:-.2});
  blob(s,put(p,[[-10,60],[-14,46],[-19-sw*.3,26],[-22-sw*.4,12],[-13,17],[-6,30],[0,44],[4,58]]),K.vio,{b:.1});line(s,sm(put(p,[[-22-sw*.4,12],[-13,17],[-6,30],[0,44]]),0),K.brass[3],2);
  blob(s,put(p,[[-13,90+b],[-12,76+b],[-7.5,62],[-10,52],[9,52],[7.5,62],[12,78+b],[11,91+b],[0,94+b]]),K.vio,{b:.12});
  fill(s,sm(put(p,[[-10,88+b],[-5,62],[1,62],[5,89+b],[-2,93+b]]),1,4),K.wine,{b:.1});for(let i=0;i<4;i++)for(const g of[-1,1])s.ell(...p(-2+g*(4-i*.7),84-i*6+b*.6),1.2,1.2,k1(K.brass[4]));
  tube(s,[p(-9,58),p(8,58)],[2.6,2.6],K.brass);s.ell(...p(-3,58),3,3,K.brass.slice(2,5));{const q=p(-9,46+S(t*2)*.5);line(s,sm([p(-3,57),p(-9,50),p(-11,56)],0),K.brass[4]);s.ell(...q,3,3,K.brass.slice(1,4));s.ell(...q,1.8,1.8,k1(K.cream[4]))}
  /* staff: a signal lamp inside a broken ring */
  const hx=-38+QV(o,'sx'),tl=.05+QV(o,'st'),su=QV(o,'su'),st=(v,u=0)=>p(hx+u-(v-70)*tl-3.5,v+su+b*.6);s.cap(...st(0),...st(98),1.6,1.6,K.brass.slice(1,4));for(const v of[22,48,80,90])s.ell(...st(v),2.8,1.6,K.brass.slice(2,5));{const c=st(109);if(o)o.tip=c;for(let a=.6;a<5.7;a+=.04){const z=2.4-Math.abs(a-3.14)*.62;s.ell(c[0]+C0(a-1.57)*13,c[1]+S(a-1.57)*13,z*.7+.7,z*.7+.7,K.brass.slice(2,5))}for(const a of[-118,118])feather(s,pt(c,a*.35,13),a,15,3.4,K.brass.slice(0,4));orb(s,c,7.4,K.amber,K.brass.slice(1,4))}
  /* arm on the staff */
  tube(s,sm([p(-12,86+b),p(-22,72+b),p(hx-1,70+su+b*.6)],0),[5,3],K.vio,{b:.12});fill(s,sm([p(hx+9,76+su),p(hx+11,67+su),p(hx+3,65+su),p(hx+3,75+su)],1,4),K.wine);line(s,[p(hx+3,75+su),p(hx+3,65+su)],K.brass[4],2);s.ell(...p(hx-2,70+su+b*.6),3.4,3.2,K.cream.slice(2,5));
  /* shoulders and collar */
  blob(s,put(p,[[-10,92+b],[-19,90+b],[-19,84+b],[-11,82+b],[-6,88+b]]),K.brass,{b:.05});for(let i=0;i<4;i++)tassel(s,p(-18+i*3,83+b),6,K.brass.slice(2,5),k1(K.brass[3]),sw*.3);
  blob(s,put(p,[[6,92+b],[16,90+b],[17,84+b],[9,83+b]]),K.brass,{b:-.1});for(let i=0;i<4;i++)tassel(s,p(8+i*3,83+b),6,K.brass.slice(1,4),k1(K.brass[3]),sw*.3);
  const la=S(t*.8)*2,h=(u,v)=>{const q=la*Math.PI/180;u*=1.12;v*=1.12;return p(-4+u*C0(q)-v*S(q),99+b+v*C0(q)+u*S(q))};
  fill(s,sm(put(p,[[2,90+b],[9,92+b],[17,110+b],[9,106+b],[2,98+b]]),1,5),K.vio,{b:-.1});
  /* white mask, long lit eyes */
  blob(s,[h(8,12),h(9,4),h(5,-4),h(-3,-10),h(-7,-4),h(-9.5,3),h(-10,12)],K.cream,{b:.28});
  fill(s,[h(-8.6,5.4),h(-3,2.2),h(-3.4,4.4),h(-8,7)],k1(INK));fill(s,[h(6.4,5.8),h(.8,2.2),h(1.4,4.6),h(5.8,7.2)],k1(INK));s.line(...h(-7.6,5.6),...h(-4,3.6),K.amber[2]);s.line(...h(5.4,5.8),...h(2,3.6),K.amber[2]);fill(s,[h(-9.6,9),h(-2,9),h(-3,4),h(-9,6.4)],[K.cream[1]]);fill(s,[h(8.6,9),h(-1,9),h(1,4),h(7,7)],[K.cream[1]]);fill(s,[h(-8.8,5.6),h(-3,2.2),h(-3.4,4.8),h(-8,7.6)],k1(INK));fill(s,[h(6.6,6),h(.8,2.2),h(1.4,5),h(5.8,7.8)],k1(INK));s.line(...h(-7.4,6),...h(-4,4),K.amber[2]);s.line(...h(5.2,6.2),...h(2,4),K.amber[2]);line(s,[h(-2,1),h(-3.4,-2.4),h(-2,-3)],K.cream[1]);line(s,[h(-4,-5.6),h(-.6,-5.6)],K.wine[3]);
  fill(s,sm(put(p,[[-2,86+b],[-11,92+b],[-17,108+b],[-10,102+b],[-4,90+b]]),1,5),K.vio,{b:.2});line(s,sm(put(p,[[-3,88+b],[-10,98+b],[-17,108+b]]),0),K.brass[3]);line(s,sm(put(p,[[3,91+b],[9,100+b],[17,110+b]]),0),K.brass[3]);
  /* cap: tall crown, sharp peak, wings */
  fill(s,sm([h(-11,11),h(9,11),h(13.5,19.5),h(5,23),h(-12,23),h(-15,19)],1,6),K.vio,{b:.12});fill(s,[h(-11.6,15.5),h(10.4,15.5),h(9.4,10.4),h(-11,10.4)],K.wine,{b:.1});line(s,[h(-12,16),h(11,16)],K.brass[4]);line(s,sm([h(-15,19),h(-12,23),h(5,23),h(13.5,19.5)],0),K.brass[3]);
  fill(s,sm([h(-22,4.5),h(-12,11.5),h(5,11.5),h(-1,8),h(-11,7)],1,5),K.coal,{b:.3});for(const a of[-112,112])feather(s,h(-4,18),a,8,2,K.brass.slice(1));orb(s,h(-4,18),2.6,[K.brass[2],K.brass[3],K.brass[4]])},lights:[[-43,109,40,'#ffc060',.13]]};

}
{const{S,C0,ramp,glow,sm,fill,blob,tube,line,feather,orb,tassel,along,bayer}=A3,{K,k1,P0,put}=KST,hot=K.amber;
const PI=Math.PI;
/* a hound that still waits for somebody, and brought a light */
CAST.hound={wide:34,glow:.55,draw(s,x,y,t,o){const b=S(t*1.7)*.8,p=P0(x,y),sw=S(t*1.7-.8)*2.4,D=[K.coal[0],K.coal[1],K.coal[2],K.coal[3]],hv=b+S(t*.8)*1.2;
  const silk=(u,v,a,l,w,hi)=>feather(s,p(u,v+b),a+sw,l,w,[K.coal[0],K.coal[1],K.coal[hi?3:2],K.vio[hi?4:3]],0,sw*.6);
  /* tail: a long plume */
  const T=sm(put(p,[[27,47+b],[40,40],[54,46+sw],[62,62+sw*1.5],[58,76+sw*2]]),0);for(let i=0;i<16;i++){const k=i/15,q=T[Math.floor(k*(T.length-1))];feather(s,q,lerp(40,150,k)+sw*2,23-Math.abs(k-.45)*16,3.8,[K.coal[0],K.coal[1],K.vio[1],k>.6?K.amber[1]:K.vio[3]])}tube(s,T,[3.4,1.4],D);
  let li=0;const run=QV(o,'run'),rph=QV(o,'rp'),leg=(P,r,bb)=>{const w=rph+[0,Math.PI,.8,Math.PI+.8][li++],dx=S(w)*run*24,dy=Math.max(0,C0(w))*run*11;P=P.map(([a,c],n)=>{const k=n/(P.length-1);return[a+dx*k*k,c+dy*k]});tube(s,sm(put(p,P),0,6),k=>lerp(r,1.7,Math.min(1,k*1.7)),K.coal,{b:bb});const e=P[P.length-1];blob(s,put(p,[[e[0]-6,e[1]-2],[e[0]-5,e[1]+.8],[e[0]+1,e[1]+1.6],[e[0]+2.5,e[1]-2]]),K.coal,{b:bb})};
  leg([[20,46+b],[27,31],[34,18],[28,2]],7,-.25);leg([[-16,40+b],[-29,30],[-38,18],[-36,2]],5,-.25);
  /* body: deep chest, high arched back, no waist to speak of */
  blob(s,put(p,[[-27,48+b],[-22,60+b],[-8,65+b],[10,65+b],[26,56+b],[32,44+b],[24,36+b],[10,42+b],[-3,34+b],[-15,28+b],[-25,35+b]]),K.coal,{b:.08});
  for(let i=0;i<9;i++)silk(-22+i*3.6,33+Math.abs(i-2)*1.1,-8+i*4,15-i*.8,2.4,i<4);
  leg([[24,46+b],[20,30],[29,17],[22,2]],9,.1);for(let i=0;i<5;i++)silk(27-i*1.2,38-i*4,22,12,2.3,0);leg([[-15,42+b],[-17,26],[-16,13],[-20,2]],6.4,.14);for(let i=0;i<5;i++)silk(-13,30-i*4,20,9,2,1);
  /* ribs of light where the coat parts */
  line(s,sm(put(p,[[-21,59+b],[-8,63+b],[10,63+b],[25,55+b]]),0),K.vio[4]);
  /* scarf flying from a brass collar */
  for(const[o,m,l]of[[-3,K.wine.slice(0,4),40],[2,K.wine,48]]){const C=sm(put(p,[[-24,66+b],[-10,72+o+b],[8,71+o+sw],[l-15,77+o-sw],[l+3,75+o+sw*1.5]]),0);tube(s,C,k=>2+S(Math.min(1,k*1.3)*2)*3.2,m,{flat:1,pat:(k,u,d)=>Math.abs(u)>.82?K.brass[3]:k>.9&&d%3<1?K.brass[2]:null})}
  /* neck and the long narrow head */
  tube(s,sm([p(-18,54+b),p(-28,66+b),p(-35+QV(o,'hx'),76+hv+QV(o,'hy'))],0),[10.5,6.2],K.coal,{b:.08});for(let i=0;i<6;i++)silk(-30+i*1.8,62-i*3.4,-14+i*6,13,2.6,1);
  tube(s,sm(put(p,[[-34,63+b],[-27,61+b],[-20,66+b]]),0),[2.3,2.3],K.brass);s.ell(...p(-33,60+b),2.4,2.4,hot.slice(0,3));
  const ha=QV(o,'ha')*PI/180,h=(u,v)=>p(-36+QV(o,'hx')+u*C0(ha)-v*S(ha),77+hv+QV(o,'hy')+v*C0(ha)+u*S(ha)),jw=QV(o,'jaw');if(jw){blob(s,[h(0,-4),h(-10,-6-jw*3),h(-26,-9-jw*11),h(-25,-12-jw*11),h(-8,-11-jw*5)],K.coal,{b:.05});for(let i=0;i<4;i++)fill(s,[h(-13-i*3.4,-8.4-jw*(4.6+i*1.5)),h(-16-i*3.4,-9-jw*(5+i*1.5)),h(-14.6-i*3.4,-4.6-jw*(4+i*1.5))],K.cream.slice(2));}feather(s,h(3,4),112+sw,17,4,[K.coal[0],K.coal[1],K.coal[1],K.vio[2]]);
  blob(s,[h(7,2),h(4,7),h(-4,8),h(-12,4),h(-26,-3),h(-31,-6),h(-30,-9),h(-20,-9),h(-8,-7),h(2,-6)],K.coal,{b:.14});line(s,[h(-29,-8),h(-14,-5)],INK);line(s,sm([h(-4,7),h(-12,3.6),h(-26,-3)],0),K.vio[4]);s.ell(...h(-31,-5.6),1.7,1.5,k1(INK));
  feather(s,h(2,5),96+sw*2,20,4.6,[K.coal[0],K.coal[1],K.coal[3],K.vio[3]]);fill(s,[h(-11,2.6),h(-4.4,4.4),h(-5.4,1.6)],k1(hot[1]));s.px(...h(-7,3),hot[3]);
  /* the lamp */
  const g=S(t*1.7-.4)*2.2,mo=h(-25,-8),c=[mo[0]+g+QV(o,'lx'),mo[1]+17+QV(o,'ly')],lf=QV(o,'lf');if(o)o.tip=c;if(!QV(o,'lx')&&!QV(o,'ly')){line(s,sm([h(-28,-8),[mo[0]-5+g*.5,mo[1]+7],[c[0],c[1]-8]],0),K.brass[3]);line(s,sm([h(-21,-8),[mo[0]+5+g*.5,mo[1]+7],[c[0],c[1]-8]],0),K.brass[3])}fill(s,[[c[0]-5,c[1]-5],[c[0]+5,c[1]-5],[c[0]+2,c[1]-9],[c[0]-2,c[1]-9]],K.brass);fill(s,[[c[0]-5,c[1]-5],[c[0]+5,c[1]-5],[c[0]+6,c[1]+6],[c[0]-6,c[1]+6]],k1(hot[1]));orb(s,c,4.6,hot);for(const u of[-5.5,0,5.5])s.line(c[0]+u*.9,c[1]-5,c[0]+u,c[1]+6,K.brass[1]);fill(s,[[c[0]-7,c[1]+6],[c[0]+7,c[1]+6],[c[0]+5,c[1]+9],[c[0]-5,c[1]+9]],K.brass)},lights:[[-61,52,44,'#ffb850',.26]]};

/* a traveller whose umbrella hides a blade */
CAST.parasol={wide:20,glow:.55,draw(s,x,y,t,o){const b=S(t*1.5)*.9,p=P0(x,y),sw=S(t*1.3)*3,sw2=S(t*1.3-1)*3;
  /* umbrella open behind the shoulder, seen from inside, turning slowly */
  const uo=QV(o,'uo',1),c=p(19+QV(o,'ux'),80+b+QV(o,'uy')),R1=36*(.16+uo*.84)*(1+QV(o,'ub')),n=10,ro=t*9+QV(o,'us'),sq=.93*(1-QV(o,'uf')*.62);for(let i=0;i<n;i++){const a=i*360/n+ro,f=(d,r)=>{const q=(a+d)*PI/180;return[c[0]+C0(q)*r,c[1]+S(q)*r*sq]};const P=[c,f(0,R1)];for(let k=1;k<8;k++)P.push(f(k*36/8,R1-S(k/8*PI)*5));P.push(f(36,R1));const m=i&1?K.wine:K.vio,lx=C0((a+18)*PI/180);
   fill(s,P,(X,Y)=>{const r=Math.hypot(X-c[0],(Y-c[1])/sq)/R1;if(r>.86&&r<.9)return K.brass[3];const v=.34-lx*.2-S((a+18)*PI/180)*.16+(1-r)*.42;return m[clamp(Math.floor(v*5+(bayer(X,Y)-.5)*.6),0,4)]});}
  for(let i=0;i<n;i++){const q=(i*36+ro)*PI/180,e=[c[0]+C0(q)*(R1+2),c[1]+S(q)*(R1+2)*sq];s.line(...c,...e,K.brass[2]);s.ell(...e,1.5,1.5,K.brass.slice(2,5))}s.cap(...c,...p(7+QV(o,'ux')*.4,46+b+QV(o,'uy')*.6),1.5,1.5,K.brass);orb(s,c,3.2,hot,K.brass.slice(1,4));
  /* legs, crossed like a fencer's */
  const boot=(P,bb)=>{tube(s,sm(put(p,P),0),[4.6,2],K.coal,{b:bb});const e=P[2];fill(s,sm(put(p,[[e[0]+2.6,e[1]+4],[e[0]+2.6,0],[e[0]-.6,1.4],[e[0]-10,0],[e[0]-9,2],[e[0]-2,6]]),1,4),K.coal,{b:bb+.1})};boot([[5,42],[14+QV(o,'sd')*6,24],[20+QV(o,'sd')*16,4]],-.2);
  /* coat tails */
  blob(s,put(p,[[6,58],[14,44],[30+sw,26+sw2*.5],[44+sw*1.4,14+sw2],[30+sw,15],[26+sw,6],[14,16],[4,32]]),K.vio,{b:-.18});blob(s,put(p,[[2,58],[12,40],[22+sw*.8,20],[27+sw,3],[15+sw*.6,9],[6,22],[0,40]]),K.wine,{b:-.05});
  boot([[-3,42],[-15-QV(o,'sd')*10,25+QV(o,'sd')*3],[-20-QV(o,'sd')*24,4]],.05);
  blob(s,put(p,[[-9,58],[-13,42],[-19-sw*.3,26],[-26-sw*.4,13],[-15,17],[-8,11],[-3,26],[3,40],[7,58]]),K.vio,{b:.12});line(s,sm(put(p,[[-26-sw*.4,13],[-15,17],[-8,11],[-3,26],[3,40]]),0),K.brass[3],2);
  /* fitted body, sash, ruffled front */
  blob(s,put(p,[[-10,82+b],[-11,71+b],[-6.5,57],[-8,51],[8,51],[6,58],[9,72+b],[9,83+b],[0,87+b]]),K.vio,{b:.1});tube(s,put(p,[[-8,55],[7,55]]),[3,3],K.wine);for(let i=0;i<4;i++)feather(s,p(-4,81-i*5+b),-38+i*10,8.5,3,K.cream.slice(1));orb(s,p(-3,83+b),2.4,hot,K.brass.slice(1,4));
  /* the blade: long, thin, held low toward you */
  const ax=-27+QV(o,'ax'),ay=62+QV(o,'ay'),ha=p(ax,ay+b+sw*.4),an=-66+QV(o,'an')+S(t*1.5)*2.4+QP.lean,tp=pt(ha,an,54);if(o)o.tip=tp;fill(s,[pt(ha,an+90,1.9),pt(ha,an-90,1.9),pt(pt(ha,an,46),an-90,1.2),tp,pt(pt(ha,an,46),an+90,1.2)],k1(K.cream[2]));s.line(...ha,...tp,K.cream[4]);tube(s,[pt(ha,an+180,11),pt(ha,an+180,3)],[1.7,1.7],K.wine);for(let a=0;a<6.28;a+=.2){const q=pt(ha,an,4);s.ell(q[0]+C0(a)*3,q[1]+S(a)*5.2,.9,.9,K.brass.slice(2,5))}s.ell(...pt(ha,an+180,12),2.1,2.1,K.brass.slice(2,5));
  tube(s,sm([p(-7,80+b),p(lerp(-7,ax,.5)-1,lerp(80,ay,.5)-1+b),p(ax+2,ay+b+sw*.4)],0),[5,2.8],K.vio,{b:.14});fill(s,sm([p(ax+10,ay+9+b),p(ax+4,ay+6+b),p(ax+7,ay-5+b),p(ax+15,ay-2+b)],1,4),K.cream.slice(1),{b:.1});s.ell(...ha,2.9,2.7,K.coal.slice(2,5));
  /* short cape over the shoulders */
  blob(s,put(p,[[-2,89+b],[-13,84+b],[-19,71+b],[-9,74+b],[0,68+b],[10,73+b],[17,69+b],[13,83+b]]),K.coal,{b:.16});line(s,sm(put(p,[[-19,71+b],[-9,74+b],[0,68+b],[10,73+b],[17,69+b]]),0),K.brass[3],2);
  /* head: pale jaw, veil, and one enormous hat */
  tube(s,[p(0,84+b),p(-1,91+b)],[2.6,2.6],K.cream.slice(0,4));const h=(u,v)=>{const q=(S(t*.9)*1.6-6)*PI/180;return p(-2+u*C0(q)-v*S(q),98+b+v*C0(q)+u*S(q))};
  for(let i=0;i<5;i++)feather(s,h(5,2-i),60+i*12+sw,18-i*2,3.4,[K.hair[0],K.hair[1],K.hair[2],K.hair[4]]);
  blob(s,[h(-7,5),h(-8,-1),h(-5,-7),h(-2,-8.6),h(5,-3),h(7,5)],K.cream,{b:.18});line(s,[h(-6,-4.4),h(-3.4,-4.6)],K.wine[3]);
  fill(s,[h(-9,5),h(7,5),h(8,-1),h(-9,-1.4)],(X,Y)=>(X+Y)%3===0?K.coal[3]:(X-Y)%3===0?K.coal[2]:K.coal[1]);for(const u of[-6,-.4])s.line(...h(u-1.2,1.6),...h(u+1.2,1),hot[2]);
  blob(s,[h(-25,2),h(-15,5),h(2,7),h(15,9),h(23,16),h(14,15),h(0,11.5),h(-16,8.6)],K.coal,{b:.22});fill(s,sm([h(-8,8),h(8,10),h(9,20),h(0,22),h(-7,19)],1,5),K.coal,{b:.14});fill(s,[h(-8,9),h(8.6,11),h(8.8,14.6),h(-7.8,12.6)],K.wine,{b:.15});
  for(const[a,l,m]of[[118,31,K.wine],[104,36,K.vio],[134,25,K.brass]])feather(s,h(5,14),a+sw*1.4,l,4.8,[m[0],m[1],m[2],m[4]],m[3],sw+5);orb(s,h(4,13),2.5,hot,K.brass.slice(1,4))},lights:[[19,80,40,'#ffb850',.1]]};

/* a rhino armoured like the front of an engine */
CAST.rhino={wide:50,glow:.55,draw(s,x,y,t,o){const b=S(t*1.2)*.9,p=P0(x,y),hv=S(t*1.2-.5)*1.4+QV(o,'hd'),ht=QV(o,'heat'),beat=.5+.5*S(t*(2.4+ht*8)),run=QV(o,'run'),rph=QV(o,'rp');
  let li=0;const leg=(u,v,far)=>{const bb=far?-.28:.06,w=rph+[0,2.6,3.6,6.1][li++],ox=S(w)*run*15,oy=Math.max(0,C0(w))*run*10+(u<0?QV(o,'rear')*8:0),vv=v;{const u0=u;u+=ox;tube(s,sm(put(p,[[u0,v],[u0-1+ox*.5,18+oy*.5],[u-1,6+oy]]),0),[11,7.4],K.coal,{b:bb,flat:1});}fill(s,sm(put(p,[[u-9.5,oy],[u-8.5,8+oy],[u+6.5,8+oy],[u+7.5,oy]]),1,4),K.coal,{b:bb+.05});for(let i=0;i<3;i++)s.ell(...p(u-7+i*4.6,2+oy),2.5,2.8,(far?K.brass.slice(0,3):K.brass.slice(2,5)));line(s,put(p,[[u-8.5,10+oy],[u+6.5,10+oy]]),K.brass[far?1:3],2)};
  leg(37,26,1);leg(-13,26,1);
  tube(s,sm(put(p,[[49,46+b],[58,38],[57,24+hv]]),0),[2.6,1.2],K.coal);feather(s,p(57,26+hv),6+hv*3,13,3,[K.coal[1],K.wine[2],K.red[1],hot[1]]);
  /* glow first, plates over it, so the seams burn */
  blob(s,put(p,[[-27,24+b],[-31,44+b],[-20,62+b],[6,61+b],[30,62+b],[48,50+b],[50,30+b],[40,17],[-10,15]]),ht>.4?[hot[0],hot[1],hot[2],hot[3]]:[K.red[0],hot[0],beat>.5?hot[1]:hot[0],hot[2]]);
  const plate=(P,bb=0)=>{const Q=sm(put(p,P),1,7);fill(s,Q,K.coal,{b:bb+.07});line(s,[...Q,Q[0]],K.brass[2]);line(s,Q.slice(0,Q.length*.42|0),K.brass[4])};
  plate([[24,62+b],[35,63+b],[48,54+b],[52,38+b],[47,22],[33,18],[25,23+b],[29,42+b]],-.08);
  plate([[1,61+b],[9,62+b],[17,61+b],[22,42+b],[18,22+b],[9,19],[1,21+b],[6,42+b]],0);
  leg(29,24,0);plate([[25,40+b],[35,43+b],[44,34+b],[42,21],[30,18],[22,25]],.04);
  for(const[u,v]of[[28,57],[41,52],[46,40],[3,56],[17,56],[19,28],[4,25],[30,25],[38,36]])s.ell(...p(u,v+b),1.1,1.1,k1(K.brass[3]));
  /* two short stacks on the hump */
  for(const[u,v]of[[-4,66],[-13,69]]){fill(s,put(p,[[u-3,v-7+b],[u+4,v-7+b],[u+5,v+5+b],[u-3,v+5+b]]),K.coal,{b:.15});s.cap(...p(u-4,v+5.5+b),...p(u+6,v+5.5+b),1.5,1.5,K.brass.slice(2,5));for(let i=0;i<4;i++){const k=(t*.45+i*.25+u*.03)%1;if(k<.85)s.ell(...p(u+1+k*15+S(i*3)*2,v+9+k*19+b),1.4+k*3.6,1.2+k*3,k<.2?[K.wine[3],K.wine[4],K.cream[3]]:K.steam.slice(1,4))}}
  leg(-20,28,0);plate([[-30,48+b],[-25,61+b],[-12,67+b],[0,62+b],[3,44+b],[-1,26+b],[-13,20],[-27,25+b]],.07);
  for(let i=0;i<5;i++)s.ell(...p(-25+i*5.2,30+i*.6-Math.abs(i-2)*1.2+b),1.2,1.2,k1(K.brass[3]));line(s,sm(put(p,[[-25,50+b],[-14,55+b],[-2,50+b]]),0),K.brass[3],2);
  /* head, low and ready */
  const h=(u,v)=>p(u,v+b*.6+hv);feather(s,h(-32,52),156+hv*3,13,4.4,K.coal);
  blob(s,[h(-24,50),h(-34,54),h(-45,48),h(-55,37),h(-66,31),h(-71,23),h(-67,15),h(-56,13),h(-42,17),h(-28,22)],K.coal,{b:.1});
  /* brass plough of a horn, and a small one */
  if(o)o.tip=h(-77,67);const hn=sm([h(-56,35),h(-64,36),h(-72,46),h(-77,67),h(-70,55),h(-61,46),h(-54,42)],1,6);
  tube(s,sm([h(-49,45),h(-52,52),h(-53,59)],0),[4.4,.8],K.brass);fill(s,hn,K.brass,{b:.2});line(s,sm([h(-65,37),h(-72,46),h(-77,67)],0),K.brass[4]);for(let i=0;i<3;i++)line(s,sm([h(-66-i*2.6,41+i*5),h(-62-i*2.2,43+i*5)],0),K.brass[1]);
  const fc=sm([h(-34,54),h(-45,48),h(-55,38),h(-66,31),h(-62,27),h(-50,31),h(-40,38),h(-31,46)],1,5);fill(s,fc,K.coal,{b:.24});line(s,[...fc,fc[0]],K.brass[3]);
  feather(s,h(-28,52),168+hv*3,14,4.6,K.coal,K.brass[3]);s.ell(...h(-46,30.5),5,3.6,k1(INK));fill(s,[h(-50,30.4),h(-42.6,34),h(-43,29)],k1(hot[2]));s.ell(...h(-45,31),1,1,k1(hot[3]));s.ell(...h(-67,23),1.6,1.4,k1(K.red[1]));line(s,sm([h(-69,18),h(-60,17),h(-52,19)],0),INK);
  for(let i=0;i<4;i++){const k=(t*.7+i*.25)%1;if(k<.8)s.ell(...h(-71-k*15,21-k*7+S(i*2)*3),1+k*2.4,.9+k*2,K.steam.slice(2,5))}},lights:[[10,42,46,'#ff8a2c',.14]]};

/* the guard at the barrier. The shield is a carriage door, and there is a light on behind it */
CAST.warden={wide:34,glow:.55,draw(s,x,y,t,o){const b=S(t*1.2)*.8,p=P0(x,y),sw=S(t*1.2-.8)*3;
  /* cloak */
  blob(s,put(p,[[0,92+b],[22,92+b],[34,74],[39+sw*.5,42],[47+sw,8],[36+sw,11],[29+sw*.6,2],[18,9],[4,30]]),K.wine,{b:-.08});for(const u of[24,31])line(s,sm(put(p,[[u-5,82],[u,46],[u+5+sw*.7,12]]),0),K.wine[0]);
  /* legs in plate, feet wide apart */
  for(const[a,bb]of[[[[14,46],[22+QV(o,'sd')*6,26],[27+QV(o,'sd')*12,7]],-.15],[[[-2,46],[-8-QV(o,'sd')*8,26],[-8-QV(o,'sd')*18,7]],.08]]){const[,k,e]=a;tube(s,sm(put(p,a),0),[9.5,5.4],K.coal,{b:bb});blob(s,put(p,[[e[0]-15,0],[e[0]-12,6],[e[0]-3,11],[e[0]+6,9],[e[0]+7,0]]),K.coal,{b:bb+.1});line(s,put(p,[[e[0]-14,1],[e[0]+6,1]]),K.brass[2],2);feather(s,p(k[0]-1,k[1]-7),178,16,6,K.coal,K.brass[3]);line(s,put(p,[[e[0]-5,13],[e[0]+5,13]]),K.brass[3],2)}
  /* skirt plates, chest */
  for(const[u,a]of[[22,26],[14,12],[6,0]]){feather(s,p(u,54+b*.5),a,24,8,K.coal);line(s,[pt(p(u,54),a,12),pt(p(u,54),a,22)],K.brass[3])}
  blob(s,put(p,[[-15,82+b],[-13,64+b],[-6,48],[20,48],[28,64+b],[29,83+b],[16,94+b],[-4,94+b]]),K.coal,{b:.05});tube(s,put(p,[[-7,50],[21,50]]),[3,3],K.brass);line(s,sm(put(p,[[9,92+b],[13,74+b],[10,54]]),0),K.brass[3],2);
  /* far pauldron and arm on the pike */
  tube(s,sm(put(p,[[27,84+b],[36,70+b],[24,63+b]]),0),[7,5],K.coal,{b:-.1});s.ell(...p(24,64+b),5,4.6,K.brass.slice(1,4));for(let i=2;i>=0;i--)blob(s,put(p,[[16,90-i*6+b],[24,97-i*6+b],[37,90-i*6+b],[40,79-i*6+b],[27,82-i*6+b]]),i&1?K.brass:K.coal,{b:.02});
  /* helm: a tall visor with one bar of light, and a crest of fire-coloured plumes */
  const h=(u,v)=>p(2+u,98+v+b);for(let i=0;i<9;i++){const k=i/8;feather(s,h(2,17-i*.5),lerp(176,72,k)+sw,34-k*8,5.4,rg0(i),0,8+sw*.7)}
  blob(s,[h(-10,-4),h(-12,8),h(-7,17),h(4,18),h(11,11),h(11,-3),h(2,-8)],K.coal,{b:.14});fill(s,[h(-15,2),h(-9,13),h(-3,13),h(-3,-8),h(-9,-7)],K.coal,{b:.3});line(s,[h(-15,2),h(-9,13),h(-3,13),h(-3,-8)],K.brass[3]);s.line(...h(-13,4.4),...h(-3.6,4.4),INK,4);s.line(...h(-12,4.6),...h(-4,4.6),hot[1],2);s.line(...h(-11,4.8),...h(-6.6,4.8),hot[3]);line(s,sm([h(-7,17),h(4,18),h(11,11)],0),K.brass[3],2);for(let i=0;i<3;i++)s.px(...h(-11+i*3,-2),K.brass[3]);
  /* near pauldron */
  for(let i=2;i>=0;i--)blob(s,put(p,[[-24,82-i*6+b],[-18,94-i*6+b],[-6,96-i*6+b],[1,88-i*6+b],[-8,80-i*6+b]]),i===1?K.brass:K.coal,{b:.12});
  /* the door */
  const sx=QV(o,'sx'),sy=QV(o,'sy'),dr=QV(o,'door'),sk=.035+QV(o,'sk'),q=(u,v)=>p(-43+sx+u-v*sk,v+sy+b*.5+1),poly=(a,c,d,e)=>[q(a,c),q(d,c),q(d,e),q(a,e)];fill(s,sm([q(0,2),q(0,50),q(0,86),q(17,94),q(34,86),q(34,50),q(34,2),q(17,-1)],1,5),k1(INK));
  const fr=[q(1,3),q(1,84),q(8,90),q(17,92),q(26,90),q(33,84),q(33,3)];fill(s,fr,K.wine,{b:.12});line(s,[...fr,fr[0]],K.brass[3],3);line(s,fr.slice(0,4),K.brass[4]);
  fill(s,poly(6,8,28,38),K.wine,{b:-.16});line(s,[...poly(6,8,28,38),q(6,8)],K.brass[2]);fill(s,[q(17,12),q(25,23),q(17,34),q(9,23)],K.brass,{b:.05});orb(s,q(17,23),4,hot,K.brass.slice(1,4));tube(s,[q(4,44),q(30,44)],[1.8,1.8],K.brass);
  const win=sm([q(7,50),q(7,74),q(12,82),q(17,84),q(22,82),q(27,74),q(27,50),q(17,49.4)],1,5);fill(s,win,(X,Y,fx,fy)=>hot[clamp(Math.floor(3.4-fy*2.2-Math.abs(fx-.45)*1.3+(bayer(X,Y)-.5)*.6),0,3)]);/* somebody is still inside */blob(s,[q(10,50),q(11,58),q(15,62),q(15,67),q(18.5,70),q(22,67),q(21.6,62),q(25,58),q(26,50)],k1(K.wine[0]));line(s,[...win,win[0]],K.brass[3],2);s.line(...q(17,50),...q(17,83),K.brass[2]);s.line(...q(7,72),...q(27,72),K.brass[2]);
  if(dr>.02){/* the door swings open and the light comes out */const e=lerp(33,-14,dr);fill(s,[q(2,4),q(2,84),q(9,90),q(17,92),q(26,90),q(32,84),q(32,4)],(X,Y,fx,fy)=>hot[clamp(Math.floor(3.9-Math.abs(fx-.5)*3.2-fy*.5+(bayer(X,Y)-.5)*.7),0,3)]);fill(s,[q(1,3),q(1,84),q(lerp(17,-6,dr),92),q(e,80),q(e,-1)],K.wine,{b:-.1});line(s,[q(1,84),q(e,80),q(e,-1),q(1,3)],K.brass[3],2)}if(o)o.tip=q(14,46);s.cap(...q(29.5,54),...q(29.5,64),1.4,1.4,K.brass.slice(2,5));s.ell(...q(31,46+b),4,4,K.coal.slice(2,5))},lights:[[-27,66,40,'#ffb850',.2]]};

const rg0=i=>i%3===1?[K.red[0],K.red[1],hot[1],hot[2]]:[K.wine[1],K.wine[2],K.wine[3],K.wine[4]];
}
