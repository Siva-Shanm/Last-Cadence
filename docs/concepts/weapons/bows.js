/* Concept drawings: general bows and more polearms, held by the four new heroes. Not part of the game yet.
   Loaded after falter/heroes.js and weapons.js. Bow: (sprite, hand, angle, time, pull 0-1, arrow, size), returns where the string is held.
   l runs along the arrow, o up the limbs. Polearm: (sprite, hand, angle, time), returns the tip. */
(()=>{const N=NH,{K,M,curve,strand,add,L3}=N,PI=Math.PI,S=Math.sin,C=Math.cos;
const W={wht:R('#8f9ac0','#dfe6f7','#ffffff'),slate:R('#2c3456','#4b5a8c','#8ea3d8'),scar:R('#8c1230','#e0304c','#ff9a90'),gold:R('#8a5420','#dd9d3c','#ffe39a'),lac:R('#1a1122','#38284a','#8f6cae'),venom:R('#b0123c','#ff3a5c','#ffc2c0'),silk:R('#b9aede','#ece6ff','#ffffff'),
 ice:R('#3f7fc0','#9adcf6','#f4ffff'),iced:R('#1d3f7a','#3d78b8','#86c4ee'),night:R('#0c1038','#1c2468','#3a4cae'),star:R('#ffd878','#fff0b8','#ffffff'),vine:R('#1c2a20','#3c5a3a','#86a860'),rose:R('#7a0c2a','#d22a4a','#ff8c8c'),
 pane:R('#0f8f9a','#3fe0d0','#d6fff4'),amber:R('#c25a10','#ff9c2c','#ffe08a'),lead:R('#141020','#2a2238','#5a4a70'),crim:R('#6e0a1e','#c4203c','#ff7a70'),core:R('#ff8a3c','#ffd070','#fffbe0')};
const aur=['#5cffb0','#4fe6e0','#7aa8ff','#c08aff'].map(hex);
for(const c of[...aur,W.venom[1],W.star[0],W.star[1],W.pane[1],W.pane[2],W.amber[1],W.core[0],W.core[1],W.silk[1],W.ice[2]])EM.add(c);
const mk=(h,a,Z=1)=>(l,o=0)=>pt(pt(h,a,l*Z),a+90,o*Z);
const lines=(s,P,c)=>{for(let i=0;i+1<P.length;i++)s.line(...P[i],...P[i+1],c)};
/* shaft from the string to past the grip */
const arrow=(s,q,n,sh,hd,fl)=>{s.line(...q(n),...q(17),sh[2]);s.line(...q(n,.8),...q(17,.8),sh[1]);s.poly([q(15,-3),q(26,0),q(15,3),q(17.5,0)],hd);for(const g of[-1,1])s.poly([q(n+1,0),q(n,g*3),q(n+4,g*3),q(n+8,0)],fl)};
const star4=(s,c,r,m)=>{const k=r*.24;s.poly([[c[0],c[1]-r],[c[0]+k,c[1]-k],[c[0]+r*.8,c[1]],[c[0]+k,c[1]+k],[c[0],c[1]+r],[c[0]-k,c[1]+k],[c[0]-r*.8,c[1]],[c[0]-k,c[1]-k]],m);s.px(...c,WHITE)};

/* two wings held by a red knot. They spread when the string is drawn */
function shrike(s,h,a,t,pull=0,ar=0,Z=1){const q=mk(h,a,Z),b=pull*4,f=S(t*2.2)*.6*(1-pull),n=lerp(-3,-17,pull);
 for(const g of[-1,1]){const P=[[1,2],[6,7],[6.5-b*.3,13],[2-b*.8,19],[-4-b,24]],c=curve(P,10),at=k=>c[Math.min(c.length-1,Math.round(k*(c.length-1)))];
  /* long feathers, from the tip inwards, each lies over the last */
  for(let i=7;i>=0;i--){const k=.16+i*.12,p=at(k),L=(6.5+i*1.55)*(1+pull*.12),d=lerp(46,-6,i/7)-pull*(10-i)+f*3,z=(x,y)=>[p[0]+S(d*PI/180)*x-C(d*PI/180)*y,p[1]+C(d*PI/180)*x+S(d*PI/180)*y];
   const V=[z(0,-1.7),z(L*.7,-1.9),z(L,.2),z(L*.72,1.5),z(0,1.7)].map(([x,y])=>q(x,g*y));s.poly(V,i%2?W.wht:M(W.wht[1]));s.poly([z(L*.66,-1.9),z(L,.2),z(L*.7,1.5)].map(([x,y])=>q(x,g*y)),i>3?W.scar:W.slate);s.line(...V[4],...V[3],W.wht[0])}
  /* small ones over their roots, then the bone */
  for(let i=0;i<7;i++){const p=at(.1+i*.13);s.ell(...q(p[0]+1.8,g*p[1]),1.9*Math.sqrt(Z),1.9*Math.sqrt(Z),W.wht)}
  strand(s,c.map(p=>q(p[0],g*p[1])).filter((_,i)=>i%5===0),2,.8,W.slate);}
 s.line(...q(-4-b,24),...q(n),W.scar[2]);s.line(...q(n),...q(-4-b,-24),W.scar[2]);
 s.cap(...q(0,-3.4),...q(0,3.4),1.9,1.9,W.scar);s.ell(...q(3,0),1.9,1.9,W.gold);for(const g of[-1,1])strand(s,[q(-1,-2),add(q(-2,-5),-1+S(t*2+g)*1,4*Z),add(q(-3+g*2,-8),-3+S(t*2+g)*2,8*Z)],1,.4,W.scar);
 if(ar)arrow(s,q,n,W.wht,W.scar,W.wht);return q(n)}

/* a black spider. Its legs are the limbs, the string is its own thread */
function widow(s,h,a,t,pull=0,ar=0,Z=1){const q=mk(h,a,Z),b=pull*4,n=lerp(-3,-17,pull),tw=i=>S(t*3+i*1.7)*.5*(1-pull);
 for(const g of[-1,1]){const j=(P,r,m=W.lac)=>{const v=P.map(p=>q(p[0],g*p[1]));for(let i=0;i+1<v.length;i++)s.cap(...v[i],...v[i+1],r*(1-i*.2),r*(.8-i*.2),m);return v};
  /* the string legs, then two that arch forward and end in points */
  const A=[8-b*.3,14],B=[0-b,22],E=[14,19+tw(2)],F=[22+pull*2,13+tw(2)];
  /* web between the long leg and the arched one: spokes from the knee, threads across */
  const kn=[6,9],sp=[[1-b*.8,21.4],[5-b*.4,22.4],[9.6-b*.2,21.6],[13.6,18.6+tw(2)]];for(const v of sp)s.line(...q(kn[0],g*kn[1]),...q(v[0],g*v[1]),W.silk[0]);
  for(const k of[.45,.72,.97])lines(s,sp.map((v,i)=>q(lerp(kn[0],v[0],k*(i%3?.93:1)),g*lerp(kn[1],v[1],k*(i%3?.93:1)))),W.silk[k>.9?2:1]);
  j([[4,3],E,F],1.9);j([[5,2],[14,8+tw(1)],[21+pull*2,3+tw(1)]],1.7);
  const L=j([[1,3],A,B,[-6-b,29]],2.7);for(const i of[1,2])s.ell(...L[i],2.1,2.1,W.venom);s.ell(...q(E[0],g*E[1]),1.5,1.5,W.venom);
  s.line(...q(-6-b,g*29),...q(n),W.silk[2])}
 /* body: head forward, the marked belly behind the hand */s.ell(...q(6,0),3.2*Z**.5,3.2*Z**.5,W.lac);for(const o of[-1.4,1.4])s.px(...q(8,o),W.venom[1]);s.px(...q(9,0),W.venom[2]);
 s.ell(...q(0,0),4.8*Z**.5,4.8*Z**.5,W.lac);s.poly([q(3,-2),q(3,2),q(0,.4),q(-3,2),q(-3,-2),q(0,-.4)],M(W.venom[1]));
 const d=q(-6-b,-29),e=[d[0]+S(t*1.6)*1.6,d[1]+7*Z];s.line(...d,...e,W.silk[0]);s.ell(...e,1.2,1.2,W.venom);
 if(ar)arrow(s,q,n,W.silk,W.venom,W.lac);return q(n)}

/* ice that never melts, with northern light for a string */
function winter(s,h,a,t,pull=0,ar=0,Z=1){const q=mk(h,a,Z),b=pull*3.4,n=lerp(-3,-17,pull),e=-5-b;
 for(const g of[-1,1]){const p=(...A)=>A.map(([l,o])=>q(l,g*o));
  /* a curtain of light hangs behind the limb */for(let i=0;i<=60;i++){const k=i/60,o=3+k*25,l=6-k*k*11-b*k*k,H=(11+4*S(k*9+t*2.2)+3*S(k*21-t*3))*(1+pull*.5)*(1-k*.35),c=u=>aur[Math.floor(((k*2.4+u*1.6+t*.5)%4+4)%4)];for(let y=0;y<H;y+=.7){const u=y/H;if(u<.5||i%3!==1&&u<.78||i%3===0)s.px(...q(l+y,g*(o+y*.25)),c(u))}}
  s.poly(p([1,1],[9,5],[7,13],[1-b*.4,11],[-2,4]),W.iced);s.poly(p([5,6],[10,14],[4-b*.6,21],[0-b*.5,14]),W.ice);s.poly(p([5-b*.4,16],[3-b*.8,24],[e,30],[e+2,20]),W.iced);
  s.line(...q(8,g*6),...q(1,g*11),W.ice[2]);s.line(...q(9,g*14),...q(1-b*.5,g*15),W.ice[2]);s.line(...q(4-b*.6,g*20),...q(e+.6,g*28),W.ice[2]);
  /* spikes */s.poly(p([8,7],[17,9],[8,11]),W.ice);s.poly(p([7,14],[14,19],[5,18]),W.ice);
  /* loose splinters */for(const[l,o,z,i]of[[14,24,3,0],[2,33,2.6,1],[19,14,2,2]]){const f=S(t*2+i*2)*1.4;s.poly(p([l-1.2-b,o+f],[l-b,o+z+f],[l+1.2-b,o+f],[l-b,o-z+f]),W.ice)}
  const A=q(e+.5,g*27),B=q(n);for(let i=0;i<=30;i++){const r=L3(A,B,i/30);s.px(r[0],r[1],aur[Math.floor(i/8+t*4)%4]);if(pull<.2||i%2)s.px(r[0]-1,r[1],aur[Math.floor(i/8+t*4+1)%4])}}
 s.cap(...q(0,-3),...q(0,3),2,2,W.iced);s.poly([q(7,0),q(2,-3),q(-1,0),q(2,3)],W.ice);
 if(ar)arrow(s,q,n,W.ice,W.ice,W.iced);return q(n)}

/* a piece of the night sky with a gold rim. One star leads the arrow */
function lode(s,h,a,t,pull=0,ar=0,Z=1){const q=mk(h,a,Z),b=pull*4,n=lerp(-3,-17,pull),O=[],I=[];
 for(let i=-14;i<=14;i++){const k=i/14,w=7.6*C(k*PI/2)**.75,m=6.5-15*k*k-b*k*k;O.push([m+w*.7,k*27]);I.push([m-w*.7,k*27])}
 s.poly([...O,...[...I].reverse()].map(p=>q(...p)),W.night);
 for(let i=0;i<34;i++){const j=1+(i*11)%27,k=(i*.618)%1,p=L3(O[j],I[j],.16+k*.68),z=S(t*3+i*2.4);if(z>-.5)s.px(...q(...p),i%5===0?W.star[1]:z>.5?WHITE:W.night[2])}
 /* a sky path: five stars joined up */const T=[[5,-19],[8,-10],[5.6,-1],[9.4,9],[4,19]].map(([l,o])=>[l-b*(o/27)**2-1.5,o]);lines(s,T.map(p=>q(...p)),W.night[2]);T.forEach((p,i)=>star4(s,q(...p),(i===2?3.4:2.4)+.5*S(t*4+i*2),W.star));
 lines(s,O.map(p=>q(...p)),W.gold[2]);lines(s,O.map(p=>q(p[0]+1,p[1])),W.gold[1]);lines(s,I.map(p=>q(...p)),W.gold[1]);
 for(const g of[-1,1]){const e=q(-8.5-b,g*27);star4(s,e,3.4,W.gold);s.line(...e,...q(n),W.star[1]);/* little ring of stars around the tips */const u=t*1.6+g;s.px(e[0]+C(u)*6,e[1]+S(u)*3,W.star[0]);s.px(e[0]-C(u)*6,e[1]-S(u)*3,W.star[2])}
 const u=t*1.3,c=q(6+C(u)*13,S(u)*17);if(C(u)>-.4){for(let i=1;i<7;i++){const v=u-i*.09;s.px(...q(6+C(v)*13,S(v)*17),W.star[i<3?1:0])}s.ell(...c,1.3,1.3,W.star)}
 s.cap(...q(-.5,-3),...q(-.5,3),1.4,1.4,W.gold);if(ar){arrow(s,q,n,W.star,W.star,W.gold);star4(s,q(24),5+S(t*8),W.star)}return q(n)}

/* a rose stem that kept growing. It flowers when it is drawn */
function briar(s,h,a,t,pull=0,ar=0,Z=1){const q=mk(h,a,Z),b=pull*4,n=lerp(-3,-17,pull),op=.55+.45*pull;
 for(const g of[-1,1]){const P=[[0,1],[6,8],[4-b*.4,16],[-3-b,22],[-5-b,28],[0-b,31]].map(p=>q(p[0],g*p[1])),c=curve(P,14);
  for(const w of[0,PI])for(let i=0;i<c.length;i++){const d=c[Math.min(c.length-1,i+1)],e=c[Math.max(0,i-1)],L=Math.hypot(d[0]-e[0],d[1]-e[1])||1,o=S(i*.34+w)*1.9*(1-i/c.length*.6);s.ell(c[i][0]-(d[1]-e[1])/L*o,c[i][1]+(d[0]-e[0])/L*o,1.35,1.35,w?W.vine:M(W.vine[0]))}
  for(let i=8;i<c.length-6;i+=8){const f=i%16?1:-1,d=add(c[i],0,0),e=q(0,0),v=pt(d,a+(f>0?0:180)+g*30,5);s.poly([add(d,0,-1.4),v,add(d,0,1.4)],W.vine)}
  for(const[k,f]of[[.34,1],[.72,-1]]){const d=c[Math.floor(k*c.length)],l=pt(d,a+(f>0?20:150)*g,6);s.poly([d,add(L3(d,l,.5),1.6,-1.8),l,add(L3(d,l,.5),-1.4,1.8)],W.vine)}
  s.line(...q(-4.6-b,g*27),...q(n),W.rose[2]);
  const rose=(c,r)=>{for(let i=0;i<6;i++){const u=i*1.047+t*.1;s.ell(c[0]+C(u)*r*.62*op,c[1]+S(u)*r*.62*op,r*.55,r*.55,W.rose)}s.ell(...c,r*.5,r*.5,M(W.rose[0]));s.ell(c[0]+.3,c[1]-.4,r*.26,r*.26,M(W.rose[1]));s.px(...c,W.rose[2])};
  rose(q(6.4-b*.2,g*11.5),4.6);rose(q(-1-b,g*21),3.4)}
 for(let i=0;i<4;i++){const k=(t*.36+i*.25)%1,p=q(6,(i%2?1:-1)*(8+i*3));s.poly([[p[0]-k*9+S(k*9+i)*3,p[1]+k*22],[p[0]-k*9+S(k*9+i)*3+2,p[1]+k*22-1],[p[0]-k*9+S(k*9+i)*3+1,p[1]+k*22+1.6]],W.rose)}
 s.cap(...q(0,-3),...q(0,3),1.9,1.9,W.gold);if(ar)arrow(s,q,n,W.vine,W.rose,W.vine);return q(n)}

/* ---- polearms ---- */
/* a butterfly of stained glass around a spear point. The wings beat slowly */
function swallow(s,h,a,t){const q=mk(h,a),be=.8+.2*S(t*2.6);s.cap(...q(-32),...q(20),1.2,1.2,W.lead);s.line(...q(-30,-.6),...q(18,-.6),W.lead[2]);for(const l of[-20,-8,6])s.cap(...q(l,-1.4),...q(l,1.4),1.2,1.2,W.gold);s.poly([q(-31,-2.4),q(-39,0),q(-31,2.4)],W.gold);
 for(const g of[-1,1]){const p=(l,o)=>q(l,g*o*be),A=P=>P.map(v=>p(...v));
  const hind=[[20,1],[23,8],[17,15],[10,16],[3,20],[-4,21],[4,14],[8,8],[15,3]],fore=[[24,1],[34,8],[44,18],[49,27],[40,27],[29,23],[22,14],[21,4]];
  s.poly(A(hind),M(W.lead[1]));s.poly(A(fore),M(W.lead[1]));
  for(const P of[[[20,4],[21,8],[17,13],[14,10]],[[13,10],[16,14],[10,15],[9,12]]])s.poly(A(P),W.amber);
  for(const P of[[[26,4],[33,10],[35,15],[27,11]],[[25,10],[34,17],[33,22],[26,17]],[[35,12],[43,20],[44,24],[37,19]],[[36,21],[43,25.4],[40,25.6],[35,24]]])s.poly(A(P),W.pane);
  lines(s,A([[24,1],[34,8],[44,18],[49,27]]),W.pane[2]);for(const v of[[46,25],[41,26],[3,18.6],[6,16.6]])s.px(...p(...v),W.star[2]);s.ell(...p(17,11.4),1,1,W.pane)}
 s.poly([q(18,-2.4),q(30,-2),q(51,0),q(30,2),q(18,2.4)],W.gold);s.line(...q(22),...q(46),W.core[2]);for(const g of[-1,1])lines(s,curve([q(46,0),q(52,g*3),q(56,g*8)],6),W.gold[2]);
 for(let i=0;i<5;i++){const k=(t*.5+i*.2)%1;s.px(...q(30-k*34,(i%2?1:-1)*(16+S(i*5+t)*5)),i%2?W.pane[2]:W.amber[2])}return q(51)}
/* petals of red steel, shut to a spear point. It opens and there is light inside */
function lotus(s,h,a,t){const q=mk(h,a),e=clamp(.5+.75*S(t*2.1),0,1);s.cap(...q(-32),...q(18),1.3,1.3,W.lac);for(let l=-28;l<14;l+=7)s.line(...q(l,-1.4),...q(l+4,1.4),W.gold[1]);s.ell(...q(-34),2.4,2.4,W.gold);
 for(const g of[-1,1])strand(s,[q(-33),add(q(-36),g*2+S(t*2+g)*2,6),add(q(-38),g*3+S(t*2+g)*3,13)],1.1,.4,W.crim);
 const c=q(20),petal=(d,L,w,m)=>{const z=(l,o)=>pt(pt(c,a+d,l),a+d+90,o);s.poly([z(0,-1.4),z(L*.34,-w),z(L*.68,-w*.72),z(L,0),z(L*.68,w*.72),z(L*.34,w),z(0,1.4)],m);lines(s,[z(L*.34,Math.sign(d||1)*w),z(L*.68,Math.sign(d||1)*w*.72),z(L,0)],W.gold[2]);s.line(...z(3,0),...z(L*.8,0),m[0])};
 const dk=[W.crim[0],W.crim[0],W.crim[1]];
 for(const g of[-1,1]){petal(g*(10+100*e),19,4.6,dk);petal(g*(8+68*e),24,5,W.crim)}
 if(e>.15){s.ell(...q(27),2+5*e,2+5*e,M(W.core[0]));s.ell(...q(27),1+3.4*e,1+3.4*e,M(W.core[1]));s.ell(...q(27),2*e,2*e,M(W.core[2]))}
 petal(-(5+30*e),29,4.6,W.crim);petal(5+30*e,29,4.6,W.crim);petal(0,33,3.4-e,e>.4?W.core:W.crim);
 s.cap(...q(18,-3.6),...q(18,3.6),1.8,1.8,W.gold);for(let i=0;i<6;i++){const k=(t*.8+i/6)%1;if(e>.3)s.px(...q(28+k*18,S(i*4)*9*(1+k)),W.core[k<.5?1:0])}return q(53)}

const BOWS={shrike,widow,winter,lode,briar},POLES={swallow,lotus,overdue:NEW12.overdue,rounds:NEW12.rounds,quarter:NEW12.quarter};
/* the string is drawn, held, and let go */
const cyc=t=>{const u=t%3;return u<1.1?[clamp(u/1.1,0,1)**.7,1]:u<2.1?[1,1]:[Math.max(0,.1*C((u-2.1)*30)*Math.exp(-(u-2.1)*8)),0]};
const arm=(who,k)=>who==='archer'||who==='warden'?BOWS[k]:POLES[k];
function held(who,k,pose,t){const s=new Spr(N.SW,N.SH),[f,P]=N.heroes[who],p={...P[pose]};if(pose==='draw'){[p.pull,p.arrow]=cyc(t)}f(s,p,t,{v:VER[who],arm:arm(who,k)});s.done();return s.c}
const VER={parry:1,archer:0,warden:0,jelly:0};
function alone(k,t){if(BOWS[k]){const s=new Spr(100,120),[p,a]=cyc(t);BOWS[k](s,[52,60],90,t,p,a,k==='shrike'?1.42:1.7);s.done();return s.c}const s=new Spr(100,120);POLES[k](s,[36,78],142,t);s.done();return s.c}
function sig(who,t){const s=new Spr(N.SW,N.SH),[f,P]=N.heroes[who],o={v:VER[who]};if(who==='parry')o.sig='eye';f(s,P.idle,t,o);s.done();return s.c}
Object.assign(window,{BO:{BOWS,POLES,held,alone,sig}})})();
