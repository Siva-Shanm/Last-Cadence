/* ---------- the Drowned Belfry's foes: drawings, poses and moves ---------- */
/* Every foe faces left. Drawings use a frame at the feet: F(x,y) is x to the right and y up, leaning left by p.lean degrees. */
const FW=170,FH=130,OX=88,OY=116;
const frameAt=(x,y,a)=>{const c=Math.cos(a*.01745),s=Math.sin(a*.01745);return(u,v)=>[x+u*c-v*s,y-v*c-u*s]};
const BASE={dx:0,y:0,lean:0,sq:0,eye:1,hop:0,arm:0,ax:0,ay:0,an:0,open:0,die:0,hd:0};
const fp=o=>({...BASE,...o});
/* C.hot, C.wet and friends come from the shared palette; a variant swaps in its own set */
const ropeLine=(s,a,b,sag,m,r=1.1)=>{const n=Math.max(4,Math.hypot(b[0]-a[0],b[1]-a[1])/3|0);for(let i=0;i<=n;i++){const k=i/n,x=lerp(a[0],b[0],k),y=lerp(a[1],b[1],k)+Math.sin(k*Math.PI)*sag;s.ell(x,y,r,r,m);if(i%2)s.px(x,y,m[0])}};
const gl=(f,m)=>f.glint?(f.glint===3?GOLD:f.glint===2?RED:WHT):m;

const FDRAW={
 /* a bell clapper that got loose: iron teardrop, one ember eye, a bent hook to hop on */
 clapper(s,p,t,f){const T=t*3.1+f.seed,hop=p.hop*Math.abs(Math.sin(T)),land=p.hop*Math.max(0,.35-Math.abs(Math.sin(T)))*.5,sq=p.sq+land,iron=f.v?C.ember:C.iron,x=OX+p.dx,y=OY-p.y-hop*7,F=frameAt(x,y,p.lean),w=13*(1+sq),h=13*(1-sq);
  /* hook leg, a spring that squashes */
  const kn=1-sq*.7;s.cap(...F(1,12*kn),...F(5,7*kn),2.4,2.2,C.iron);s.cap(...F(5,7*kn),...F(3,2),2.2,2,C.iron);s.cap(...F(3,2),...F(-3,1),2,1.9,C.iron);s.cap(...F(-3,1),...F(-6,4),1.9,1,C.iron);
  /* broken chain trailing from the eyelet */
  const top=F(2,50-sq*16);for(let i=1;i<5;i++){const a=[top[0]+i*3.6+Math.sin(T+i)*1.2,top[1]-1+i*i*.9-hop*2+Math.cos(T+i*.7)*1.5];i%2?s.ell(...a,2.2,1.4,C.iron):s.ell(...a,1.4,2.2,C.iron)}
  s.cap(...F(0,24*(1-sq*.4)),...F(2,44-sq*16),10*(1+sq*.6),3,iron);s.ell(...F(0,22*(1-sq*.5)),w,h,iron);
  s.ell(...top,4,4,C.brass);s.ell(...top,1.6,1.6,[INK,INK,INK]);
  /* collar band and rivets */
  s.line(...F(-6,35-sq*10),...F(8,35-sq*10),C.brass[1],2);s.line(...F(-6,34-sq*10),...F(8,34-sq*10),C.brass[0]);for(const q of[-9,-3,4,10])s.px(...F(q*(1+sq*.7),13-Math.abs(q)*.1),C.brass[2]);
  /* the eye */
  const e=F(-5.5,24*(1-sq*.4)),o=Math.max(0,p.eye);s.ell(...e,6.4,Math.max(1,5.6*o),[INK,INK,INK]);if(o>.12){const m=gl(f,C.hot);s.ell(e[0]-1,e[1],3.8,Math.max(.9,3.8*Math.min(1.1,o)),m);s.ell(e[0]-1.6,e[1],1.5,Math.max(.6,2*o),[m[2],m[2],m[2]]);if(o>.4)s.line(e[0]-2,e[1]-2*o,e[0]-2,e[1]+2*o,INK)}
  s.cap(...F(-12,31-sq*8+p.hd),...F(1,30-sq*8-p.hd),1.7,1.5,C.iron);
  /* a cracked grin */
  const g=[[-12,15],[-9,13],[-7,15],[-4,12],[-1,14],[2,12]];for(let i=1;i<g.length;i++)s.line(...F(g[i-1][0]*(1+sq*.5),g[i-1][1]*(1-sq*.4)),...F(g[i][0]*(1+sq*.5),g[i][1]*(1-sq*.4)),o>.12?C.hot[1]:INK,1);
  if(f.v)for(const c of[[[4,34],[7,28],[4,24],[9,18]],[[7,28],[11,26]],[[-2,40],[1,36]]])for(let i=1;i<c.length;i++)s.line(...F(...c[i-1]),...F(...c[i]),C.hot[Math.sin(t*6+i)>0?2:1]);
  return{tip:e,hand:top}},
 /* a drowned bell-ringer: soaked hood, nobody inside, an anchor on its rope */
 ringer(s,p,t,f){const br=Math.sin(t*1.5+f.seed),x=OX+4+p.dx,F=frameAt(x,OY-p.y,p.lean),m=f.v?C.weed:C.wet,d=p.sq*18,hand=F(-13+p.arm*.12,28+p.arm*.42-d*.5),A=[x+p.ax,OY-p.ay];
  /* anchor */
  const an=(a)=>{const G2=frameAt(A[0],A[1],p.an),q=gl(f,C.iron);s.cap(...G2(0,2),...G2(0,24),2.3,1.9,q);s.cap(...G2(-6,20),...G2(6,20),1.5,1.5,q);s.ell(...G2(0,27),3,3,C.brass);s.ell(...G2(0,27),1.2,1.2,[INK,INK,INK]);let b=G2(-12,9);for(const[u,v]of[[-9,4],[-5,1],[0,0],[5,1],[9,4],[12,9]]){const c=G2(u,v);s.cap(...b,...c,2.3,2.3,q);b=c}for(const g of[-1,1])s.poly([G2(g*15,8),G2(g*9,9),G2(g*12,15)],q);if(f.v)for(const[u,v]of[[-7,4],[3,2],[8,6],[1,12]])s.ell(...G2(u,v),1.6,1.4,C.wax);return G2(0,28)};
  const behind=p.ax>-6;let ring;if(behind){ring=an();ropeLine(s,hand,ring,p.ay>30?0:6,C.rope)}
  /* the robe: a hunched wedge with a tattered, dripping hem */
  const r=[F(-15,0),F(-11,4),F(-6,0),F(0,4),F(6,0),F(12,5),F(18,0),F(24,3),F(23,20-d*.3),F(19,38-d+br),F(9,51-d+br),F(-6,50-d+br),F(-16,38-d+br),F(-14,18)];s.poly(r,m);
  for(const[a,b,c,e]of[[-8,3,-7,30],[2,5,1,34],[11,6,9,36],[18,4,15,30]])s.line(...F(a,b),...F(c,e-d),m[0]);s.line(...F(6,8),...F(5,26-d),m[2]);
  /* rope wound across the body */
  for(const[a,b,c,e]of[[-14,36,18,24],[-14,32,19,20],[-13,16,21,14]])ropeLine(s,F(a,b-d*.8),F(c,e-d*.8),3,C.rope,1.4);
  /* hood with nothing in it */
  const hx=-10+p.hd*.3,hy=48-d+br-p.hd*.5;s.ell(...F(hx+2,hy+1),12,11.5,m);s.cap(...F(hx+6,hy+8),...F(hx+15,hy+4),5,1.8,m);s.ell(...F(hx-4,hy-2),7.4,8.6,[INK,INK,INK]);s.cap(...F(hx-9,hy+7),...F(hx+1,hy+9),1.6,2,m);
  const wet=C.steel;for(let i=0;i<3;i++){const k=(t*.8+i*.37+f.seed)%1,q=F(hx-9+i*4,hy-8);s.px(q[0],q[1]+k*k*30,wet[1]);s.px(q[0],q[1]+k*k*30+1,wet[2])}
  s.px(...F(hx-6,hy-1),wet[0]);s.px(...F(hx-2,hy-1),wet[0]);
  if(f.v){const L=F(14,30-d);s.line(...F(12,40-d),...L,C.iron[2]);s.ell(L[0],L[1]+4,3.4,4,C.brass);s.ell(L[0],L[1]+4,1.8,2.4,C.smoke);for(const[u,v]of[[-10,44],[14,40],[8,14],[-9,22]])s.ell(...F(u,v-d*.8),1.7,1.5,C.wax)}
  /* near arm: wide sleeve, grey hand on the rope */
  const el=F(-1,27-d*.6+p.arm*.2);s.cap(...F(4,38-d),...el,5,5,m);s.cap(...el,...hand,4.6,4.8,m);s.ell(...hand,2.8,2.8,C.ash);for(const k of[-1,1])s.px(hand[0]-2,hand[1]+k,C.ash[2]);
  if(!behind){ring=an();ropeLine(s,hand,ring,1,C.rope)}
  return{tip:p.ay>40||p.ax<-6?A:ring,hand}},
 /* a chorister with no legs and a porcelain face that opens to sing */
 cantor(s,p,t,f){const fl=Math.sin(t*1.9+f.seed)*2,x=OX+p.dx,F=frameAt(x,OY-8-p.y-fl,p.lean),sw=Math.sin(t*2.2+f.seed)*2.5,m=f.v?C.gilt:C.china,sing=p.open;
  /* halo, broken on one side */
  const hc=F(1,58);for(let a=20;a<320;a+=5){const q=[hc[0]+Math.cos(a*.01745+t*.15)*15,hc[1]+Math.sin(a*.01745+t*.15)*15];s.ell(...q,1.2,1.2,a%40<6?C.iron:C.brass)}
  /* far sleeve */
  const S=(sx,ex,ey,hx,hy)=>{const e=F(ex,ey),h=F(hx,hy);s.cap(...F(sx,42),...e,3.6,4.4,C.pale);s.cap(...e,...h,4.6,6,C.pale);s.poly([[h[0]-5,h[1]],[h[0]+6,h[1]],[h[0]+8+sw*.4,h[1]+10],[h[0]+1,h[1]+7]],C.pale);const u=pt(h,p.arm>40?190:-20,6);s.cap(...h,...u,1.7,1.1,C.ash);s.line(...u,...pt(u,p.arm>40?170:-10,4),C.ash[1]);s.line(...h,...pt(h,p.arm>40?215:-50,8),C.ash[1])};
  S(6,13,34+p.arm*.12,14+p.arm*.13,26+p.arm*.42);
  /* cassock, tattered below, then the white surplice over it */
  s.poly([F(-8,40),F(8,40),F(11,20),F(13+sw*.4,2),F(8+sw,-5),F(6+sw*.6,4),F(2+sw,-9),F(-1+sw*.6,2),F(-5+sw,-6),F(-7,4),F(-12+sw*.7,-1),F(-10,20)],C.blood);
  s.poly([F(-7,45),F(8,45),F(12,26),F(14,15),F(9,17),F(5,13),F(1,17),F(-4,13),F(-8,17),F(-12,14),F(-10,28)],C.pale);
  for(const[a,b,c,e]of[[-6,16,-4,38],[0,18,1,40],[6,16,5,38]])s.line(...F(a,b),...F(c,e),C.pale[0]);s.line(...F(-11,16),...F(13,17),C.brass[1]);
  /* ruff */
  for(let i=-4;i<=4;i++)s.ell(...F(i*2.3,46-Math.abs(i)*.4),1.9,2.6,i&1?C.wax:C.pale);
  /* cowl and mask, split down the middle when it opens */
  s.ell(...F(2,58),10,11.5,C.blood);const o=sing*5.5,hy=57+p.hd*.2;
  if(o>.6){s.ell(...F(-3,hy),4+o,10,[INK,INK,INK]);s.ell(...F(-3,hy),1.6+o*.7,7.5,gl(f,C.hot));s.ell(...F(-3,hy),.8+o*.35,5,WHT)}
  const half=(g)=>{for(let v=-10;v<=10;v+=.5){const wd=8*Math.sqrt(Math.max(0,1-(v/10.5)**2))*(v<0?1-(-v)*.025:1);for(let u=0;u<=wd;u+=.5){const q=F(-3+g*(u+o)+(g<0?-.5:.5),hy+v+g*o*.25*(v/10));s.px(q[0]+.5,q[1]+.5,m[g>0?(u>wd*.6?2:1):(u>wd*.65?0:1)])}}
   const ey=F(-3+g*(3.6+o),hy+2);s.ell(...ey,2.1,1.3,[INK,INK,INK]);s.line(ey[0],ey[1]+2,ey[0],ey[1]+5,C.blood[2])};half(1);half(-1);
  if(o<=.6){const c=[[-3,10],[-1,6],[-4,3],[-2,-1],[-5,-4]];for(let i=1;i<c.length;i++)s.line(...F(c[i-1][0],hy+c[i-1][1]),...F(c[i][0],hy+c[i][1]),C.blood[0]);s.ell(...F(-3,hy-5),1.8,p.eye<.6?1:2.2,[INK,INK,INK])}
  /* near sleeve */
  S(-5,-12,33+p.arm*.12,-15-p.arm*.13,25+p.arm*.45);
  return{tip:F(-4,hy),hand:F(-15,25+p.arm*.45)}},
 /* the tall twin: a handbell for a head, both hands on the shared rope */
 treble(s,p,t,f){const br=Math.sin(t*1.8),x=OX+p.dx,F=frameAt(x,OY-p.y,p.lean),d=p.sq*22,hand=F(-13+p.ax,46+p.arm*.4-d),m=C.wet;
  const leg=(a,b)=>{s.cap(...F(a*.5,24-d*.5),...F(a,11-d*.2),2.6,2.2,C.iron);s.cap(...F(a,11-d*.2),...F(b,0),2.2,1.8,C.iron);s.cap(...F(b,0),...F(b-4,-.5),1.8,1.2,C.iron)};leg(5,7);leg(-4,-5);
  const far=F(-6+p.ax*.6,38+p.arm*.3-d);s.cap(...F(4,54-d),...far,2.6,2.4,m);s.cap(...far,hand[0]+3,hand[1]+7,2.4,2,m);s.ell(hand[0]+3,hand[1]+7,2.2,2.2,C.ash);
  s.poly([F(-6,58-d+br*.5),F(6,58-d+br*.5),F(8,36-d),F(11,14),F(7,17),F(4,11),F(0,16),F(-4,10),F(-7,15),F(-10,12),F(-7,36-d)],m);s.line(...F(-2,14),...F(-1,52-d),m[0]);s.line(...F(4,14),...F(3,50-d),m[2]);ropeLine(s,F(-8,33-d),F(9,32-d),2,C.rope,1.3);
  /* handbell head: grip on top, one lit slit */
  const H=frameAt(...F(0,58-d+br*.5),p.lean*.5+p.hd),bz=C.brass;s.cap(...H(0,18),...H(0,26),1.8,2.6,C.brown);s.poly([H(-4,19),H(4,19),H(6,13),H(7,5),H(10,1),H(-10,1),H(-7,5),H(-6,13)],bz);s.line(...H(-10,1),...H(10,1),C.brass[0],2);s.line(...H(-6,13),...H(6,13),C.brass[0]);s.line(...H(3,17),...H(5,6),C.brass[2]);const e=H(-3,8);s.line(e[0]-4,e[1],e[0]+3,e[1],INK,4);s.line(e[0]-3,e[1]+1,e[0]+1,e[1]+1,p.eye>.3?C.hot[2]:INK,2);const c=H(Math.sin(t*2.3)*3,-3);s.ell(...c,2,2,C.iron);
  /* near arm */
  const el=F(-11+p.ax*.5,42+p.arm*.12-d);s.cap(...F(-3,54-d),...el,2.8,2.6,m);s.cap(...el,...hand,2.5,2.1,m);s.ell(...hand,2.6,2.6,C.ash);
  if(f.solo){for(let i=0;i<4;i++)s.ell(hand[0]-1+(i&1)*2,hand[1]-3+i*2,3.4,1.5,C.rope);s.px(hand[0]-3,hand[1],C.hot[2]);ropeLine(s,[hand[0]+2,hand[1]+3],F(-4,8),6,C.rope,1)}
  return{tip:p.arm>10||p.ax<-8?hand:e,hand}},
 /* the short twin: a great bell worn like a helmet, fists like mooring posts */
 tenor(s,p,t,f){const br=Math.sin(t*1.4+1),x=OX+p.dx,F=frameAt(x,OY-p.y,p.lean),d=p.sq*12,hand=F(-20+p.ax,18+p.arm*.45-d*.5),m=C.wet;
  for(const a of[8,-7]){s.cap(...F(a*.8,11-d*.4),...F(a,2),5,4.4,C.iron);s.cap(...F(a,1),...F(a-5,0),3,2.4,C.iron)}
  const fh=F(17-p.ax*.2,14+p.arm*.3);s.cap(...F(11,27-d),...F(19,20-d*.6),6,5,m);s.cap(...F(19,20-d*.6),...fh,4.6,5,m);s.ell(...fh,5,5,C.iron);
  s.poly([F(-14,30-d),F(14,30-d),F(18,16),F(16,5),F(11,8),F(6,4),F(0,8),F(-6,4),F(-11,8),F(-16,5),F(-18,16)],m);for(const a of[-8,0,8])s.line(...F(a,8),...F(a*.8,26-d),m[0]);ropeLine(s,F(-17,17-d*.4),F(17,16-d*.4),3,C.rope,1.7);
  const H=frameAt(...F(-2,25-d+br*.6),p.lean*.4+p.hd),bz=C.bell.slice(1,4);s.ell(...H(0,29),3.6,3.6,C.iron);s.ell(...H(0,29),1.4,1.4,[INK,INK,INK]);s.poly([H(-7,27),H(7,27),H(12,21),H(14,9),H(19,1),H(-19,1),H(-14,9),H(-12,21)],bz);s.line(...H(-19,1),...H(19,1),C.brass[1],2);s.line(...H(-14,9),...H(14,9),C.bell[0]);s.line(...H(-12,20),...H(12,20),C.brass[0],2);s.line(...H(6,25),...H(12,10),C.bell[4]);
  const e=H(-6,14);s.ell(...e,5.5,2.6,[INK,INK,INK]);if(p.eye>.3){s.ell(e[0]-1,e[1],2.4,1.5,C.hot);s.px(e[0]-2,e[1],C.hot[2])}const cl=H(-3+Math.sin(t*2)*4,-4);s.ell(...cl,3.6,3.6,C.brass);
  const el=F(-17+p.ax*.4,24+p.arm*.15-d);s.cap(...F(-11,28-d),...el,6,5.4,m);s.cap(...el,...hand,5,5.4,m);s.ell(...hand,6,5.6,C.iron);for(const k of[-3,0,3])s.px(hand[0]-5,hand[1]+k,C.iron[2]);
  if(f.solo){for(let i=0;i<4;i++)s.ell(hand[0]-1+(i&1)*2,hand[1]-4+i*3,6.4,1.7,C.rope);s.ell(hand[0]-4,hand[1],1.5,1.5,C.hot)}
  return{tip:p.arm>10||p.ax<-8?hand:e,hand}},
 /* the choir's leader: organ pipes for wings, three masks, a burning baton */
 precentor(s,p,t,f){const fl=Math.sin(t*1.4)*2,x=OX+p.dx,F=frameAt(x,OY-7-p.y-fl,p.lean),sw=Math.sin(t*1.8)*3,o=p.open*5;
  for(const g of[1,-1])for(let i=4;i>=0;i--){const a=g*(14+i*13),h=34+(4-i)*4+Math.sin(t*2+i)*1.2,b=F(g*4,46),e=pt(b,180-a+p.lean*.3,h);s.cap(...b,...e,1.6,3,i&1?C.brass:C.gilt);s.ell(...e,2.4,1.6,[INK,INK,INK]);s.ell(...pt(b,180-a,h*.72),2,1.4,[INK,INK,INK]);if(p.open>.3)s.ell(...pt(e,180-a,3),1.6,2.4,C.hot)}
  s.poly([F(-11,48),F(12,48),F(16,26),F(20+sw*.4,2),F(14+sw,-7),F(9+sw*.6,3),F(4+sw,-10),F(-1+sw*.6,2),F(-7+sw,-8),F(-10,3),F(-18+sw*.7,-3),F(-14,24)],C.blood);
  for(const[a,b,c,e]of[[-9,4,-7,40],[7,4,6,40],[13,6,10,38]])s.line(...F(a,b),...F(c,e),C.blood[0]);
  s.poly([F(-4,50),F(5,50),F(6,18),F(2,10+sw*.4),F(-4,18)],C.gilt);s.line(...F(1,14),...F(1,46),C.brass[1]);for(const v of[22,30,38])s.ell(...F(1,v),2,2,C.hot);
  s.cap(...F(-12,50),...F(13,50),4,4,C.pale);for(const a of[-13,-8,8,13])s.ell(...F(a,46),2,3.4,C.wax);
  const S=(sx,ex,ey,h)=>{const e=F(ex,ey);s.cap(...F(sx,47),...e,4.4,4.6,C.blood);s.cap(...e,...h,4.8,6.4,C.blood);s.ell(h[0],h[1]+1,6,2,C.gilt);s.cap(...h,...pt(h,p.arm>30?195:-15,6),2,1.3,C.ash)};
  S(9,18,36+p.arm*.1,F(20,30+p.arm*.45));
  const mask=(u,v,w,h,open)=>{for(let j=-h;j<=h;j+=.5){const wd=w*Math.sqrt(Math.max(0,1-(j/(h+.5))**2));for(let i=-Math.round(wd);i<=wd;i+=.5){const q=F(u+i+(open?Math.sign(i)*o:0),v+j);s.px(q[0]+.5,q[1]+.5,C.china[i>wd*.45?2:i<-wd*.4?0:1])}}
   for(const g of[-1,1]){const q=F(u+g*(w*.45+(open?o:0)),v+h*.2);s.ell(...q,w*.24,h*.14,[INK,INK,INK])}};
  s.ell(...F(1,64),12,13,C.blood);mask(12,66,5,7,0);s.ell(...F(12,62),1.4,1.8,[INK,INK,INK]);mask(-13,66,5,7,0);s.line(...F(-15,61),...F(-11,61),INK);
  if(o>.6){s.ell(...F(-1,64),3+o,11,[INK,INK,INK]);s.ell(...F(-1,64),1.5+o*.7,8,gl(f,C.hot))}mask(-1,64,8,11,1);if(o<=.6)s.ell(...F(-1,58),2,2.6,[INK,INK,INK]);
  s.poly([F(-8,74),F(-10,82),F(-5,78),F(-1,86),F(3,78),F(8,82),F(6,74)],C.brass);s.ell(...F(-1,77),1.6,1.6,C.hot);
  const h=F(-20+p.ax,28+p.arm*.6);S(-9,-18+p.ax*.3,36+p.arm*.15,h);const b=pt(h,p.an,17);s.line(...h,...b,C.wax[1],2);s.ell(...b,2.4,2.4,gl(f,C.hot));
  return{tip:b,hand:h}}};

const FP={
 clapper:{idle:fp({hop:1}),wind:fp({lean:-24,y:3,sq:.12,eye:1.2,hd:-2}),hang:fp({lean:-34,y:26,sq:-.1,eye:.42,hd:3}),strike:fp({lean:46,y:5,dx:-6,sq:-.12,eye:1.25,hd:2}),hit:fp({lean:-20,sq:.24,eye:.3,dx:6}),falter:fp({lean:-72,y:1,dx:12,sq:.14,eye:.3,hd:-2}),dead:fp({lean:-90,y:-2,dx:14,sq:.3,eye:0})},
 ringer:{idle:fp({ax:33,ay:0,an:-14}),wind:fp({lean:-10,arm:80,ax:0,ay:94,an:172,hd:-4}),strike:fp({lean:20,arm:-18,ax:-52,ay:2,an:24,hd:6}),hit:fp({lean:-10,ax:33,an:-20,sq:.1}),falter:fp({lean:10,sq:.75,arm:-20,ax:4,ay:20,an:70,hd:10}),dead:fp({sq:1.7,arm:-40,ax:-16,ay:0,an:80,hd:18}),cast:fp({arm:40,ax:33,an:-14})},
 cantor:{idle:fp({}),wind:fp({lean:-14,arm:74,open:.45,y:6}),strike:fp({lean:14,arm:60,open:1.25,dx:-4}),cast:fp({arm:96,open:.9,y:8}),hit:fp({lean:-18,arm:20,dx:6}),falter:fp({lean:30,arm:-26,y:-5,hd:-14,eye:.3}),dead:fp({lean:44,arm:-40,y:-7,open:2.2,hd:-20})},
 treble:{idle:fp({arm:12}),wind:fp({lean:-16,arm:58,ax:6,hd:-6}),hang:fp({lean:-24,arm:72,ax:10,y:8,hd:-10}),strike:fp({lean:30,arm:-20,ax:-20,dx:-4,hd:8}),hit:fp({lean:-18,arm:0,dx:5,hd:-10}),falter:fp({lean:22,sq:.9,arm:-60,ax:4,hd:24,eye:0}),dead:fp({lean:76,sq:.5,arm:-60,hd:20,eye:0,y:-2})},
 tenor:{idle:fp({}),wind:fp({lean:-14,arm:68,ax:4,hd:-6}),hang:fp({lean:-20,arm:84,ax:8,y:6,hd:-8}),strike:fp({lean:26,arm:-6,ax:-14,dx:-5,hd:8}),hit:fp({lean:-12,dx:5,hd:-10}),falter:fp({lean:8,sq:.9,arm:-20,hd:22,eye:0}),dead:fp({lean:20,sq:1.6,arm:-24,hd:34,eye:0})},
 precentor:{idle:fp({an:-120}),wind:fp({lean:-10,arm:72,an:-200,open:.4,y:5}),strike:fp({lean:12,arm:10,ax:-8,an:-70,open:1.1}),cast:fp({arm:88,an:-190,open:.8,y:8}),hit:fp({lean:-14,dx:6,an:-120}),falter:fp({lean:26,arm:-26,y:-4,an:-20}),dead:fp({lean:40,arm:-36,y:-6,open:2,an:0})}};

/* Moves. A hit is [wind-up seconds, arm, damage multiplier, type]: type 0 white, 1 red, 2 gold. Arm 1 means the partner's hit. */
const sing=(n,go)=>({act:async f=>{say(n);SFX.bell();pose(f,'cast',.25);look(280,130,1.15);await wait(.4);await go(f);await wait(.6);rest(f);home()}});
const note=(f,o)=>{const s=spot(o),q={x:f.tip.x,y:f.tip.y};fxAdd('orb',{o:q,c:'#ffd98a',d:.42});return tween(q,{x:s.cx,y:s.cy},.4,'io')};
const FOE={
 bell:{name:'The Bellwarden',boss:1,rig:'bell',el:'iron',col:'#ff5a4a',hp:10000,cad:90,atk:430,def:60,dr:.65,spd:96,tall:120,bits:['#fff6ea'],big:'Final Peal',words:['','',' · the crack widens',' · the bell splits'],crop:[218,40,174,147],
  plan(b){const L=[...MOVES[b.phase],...rough('bell',b.phase)];
   if(b.phase===3&&!b.charge&&b.mv%4===0){b.mv++;return{act:async()=>{b.charge=1;b.cad=Math.min(b.cad,75);say('Final Peal is charging. Break its Cadence!',2.4);SFX.bell();look(280,110,1.3);B.glow=1;for(let i=0;i<8;i++){const a=i/8*6.28;parts.push({x:B.x+Math.cos(a)*70,y:100+Math.sin(a)*60,vx:-Math.cos(a)*90,vy:-Math.sin(a)*80,l:.7,c:'#ffe9a6',s:2})}await wait(1.3);home()}}}
   if(b.charge){b.charge=0;return{n:'Final Peal',team:1,h:[[1.4,2,1.9,2]]}}
   return L[b.mv++%L.length]}},
 clapper:{name:'Clapper',el:'flame',vname:'Cinder Clapper',rig:'melee',col:'#c98a5a',hp:350,cad:30,atk:82,def:30,spd:118,tall:52,reach:24,wide:14,bits:['#7f6e78','#ff7a45','#dd8b33'],
  info:'Two headbutts. Sometimes it hangs in the air before the second.',vinfo:'Red-hot. Its last headbutt is red.',
  plan(f){const late=f.mv++%3===(f.slot+1)%3;return{n:late?'Late Toll':'Double Toll',h:[[.62,0,1],[late?1.05:.5,0,1,f.v?1:0]]}}},
 ringer:{name:'Drowned Ringer',el:'tide',vname:'Barnacled Ringer',rig:'melee',col:'#66798a',hp:800,cad:60,atk:210,def:70,spd:78,slam:.26,tall:62,reach:54,wide:20,bits:['#66798a','#a9b9d6','#a8774e'],
  info:'A slow anchor swing that also clips the heroes beside its target. Foes next to it take 25% less damage until it Falters.',vinfo:'Swings twice.',
  plan(f){f.mv++;return{n:f.v?'Double Anchor':'Anchor Drop',splash:1,h:f.v?[[1,0,.62],[.85,0,.62]]:[[1.05,0,1]]}}},
 cantor:{name:'Cantor',el:'echo',vname:'Gilt Cantor',rig:'cast',col:'#d6c1c2',hp:400,cad:40,atk:105,def:30,spd:98,tall:78,bits:['#fff3e4','#eee2dc','#b33f5e'],
  info:'Sings to give an ally one more hit. Every third turn it screams at the whole team: dodge that one.',vinfo:'Its song reaches every ally.',
  plan(f,short){const n=f.mv++;if(n%3===2)return{n:'Open Throat',team:1,h:[[1.1,0,1,1]]};
   if(short)return sing('The Cantor has lost the tune',async()=>{});
   const l=foes().filter(o=>o!==f&&!o.falter);if(!l.length)return{n:'Thin Note',h:[[.8,0,.75]]};
   const to=f.v?l:[l.sort((a,b)=>a.song-b.song||b.atk-a.atk)[0]];
   return sing('Hymn · '+(to.length>1?'every ally':to[0].name)+' hits once more',async()=>{await Promise.all(to.map(o=>note(f,o)));for(const o of to){o.song=1;const s=spot(o);pop(s.cx,s.ty,'+1 hit','#ffd98a',24,1.2);fxAdd('ring',{x:s.cx,y:s.cy,c:'#ffd98a',d:.5,r:34})}SFX.cast()})}},
 treble:{name:'Treble',el:'storm',rig:'melee',elite:1,col:'#ffd98a',hp:950,cad:60,atk:165,def:60,dr:.85,spd:112,tall:86,reach:32,wide:14,bits:['#ffd98a','#66798a','#a8774e'],
  info:'The tall twin. Pulls the rope and Tenor answers, so hits come from both.',
  plan(f){const o=partner(f);f.mv++;if(o&&!o.falter)return f.mv%3===0?{n:'Rope Snap',team:1,h:[[1.05,0,.55,1]]}:{n:'Change Ringing',h:[[.6,0,.45],[.55,1,.55],[.42,0,.45],[.8,1,.55]]};
   return o?{n:'Single Pull',h:[[.7,0,.6],[.55,0,.6]]}:{n:'Half-Muffled',h:[[.5,0,.42],[.34,0,.42],[.34,0,.42],[.92,0,.6]]}}},
 tenor:{name:'Tenor',el:'iron',rig:'melee',elite:1,col:'#e2b07a',hp:1150,cad:75,atk:200,def:80,dr:.85,spd:84,slam:.26,tall:58,reach:34,wide:20,bits:['#e2b07a','#75505a','#a8774e'],
  info:'The broad twin. Slow, heavy fists that clip the heroes beside its target.',
  plan(f){const o=partner(f);f.mv++;if(o)return{n:'Tenor Behind',splash:1,h:[[1,0,.95]]};return f.mv%2?{n:'Hammer and Rope',h:[[.7,0,.6],[.95,0,.8]]}:{n:'Ground Bass',team:1,h:[[1.1,0,.6,1]]}}},
 precentor:{name:'The Precentor',el:'shade',rig:'cast',elite:1,col:'#ff9a6a',hp:1900,cad:95,atk:172,def:70,dr:.85,spd:96,tall:98,bits:['#fff6dc','#b33f5e','#ffd98a'],
  info:'Leads the choir. Cues every Clapper to strike at once, and calls new ones when they fall.',
  plan(f,short){const n=f.mv++,l=foes().filter(o=>o!==f);
   if(n%4===1&&l.length<2&&!short)return sing('The Precentor calls the choir',async()=>{const back=G.foes.filter(o=>!o.alive&&o.id==='clapper').slice(0,1);for(const o of back){o.alive=true;o.hp=n0(o.max*.6);o.cad=o.maxCad;o.falter=false;o.dist=9000;o.po={...FP.clapper.idle,die:0,y:70};o.x=o.hx;tween(o.po,{y:0},.35,'in');SFX.heavy();burst(o.x,o.y,['#ff7a45','#ffe9a6'],16,90)}ui()});
   if(n%4===2&&l.length&&!short)return sing('Cue · '+(l.length>1?'both Clappers strike':'the Clapper strikes')+' next',async()=>{await Promise.all(l.map(o=>note(f,o)));for(const o of l){o.dist=0;const s=spot(o);pop(s.cx,s.ty,'Cued','#ffd98a',24,1.2)}});
   if(n%4===3)return{n:'Full Chorus',team:1,h:[[.75,0,.36],[.55,0,.36],[1,0,.55,1]]};
   return{n:'Downbeat',h:[[.6,0,.55],[.45,0,.55],[.9,0,.7]]}}}};
function drawFoe(f,t){if(f.d.clip)return drawFoe3(f,t);const s=f.spr,r=(s.clear(),FDRAW[f.id](s,f.po,t+f.seed*3,f));if(f.v&&f.d.scorch)scorch(s);
 if(f.po.die>0){const n=f.po.die;for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){const i=y*FW+x;if(s.d[i]&&((x*7919+y*104729+x*y*31)%97)/97<n)s.d[i]=0}}
 s.done(f.flash>now);const w=q=>({x:q[0]-OX+f.x,y:q[1]-OY+f.y});Object.assign(f.tip,w(r.tip));Object.assign(f.hand,w(r.hand))}
