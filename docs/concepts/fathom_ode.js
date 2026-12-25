/* Chosen designs for Fathom and Ode. Sketch code, not part of the build: port it into src/heroes.js in Update B.
   Needs Spr, R, EM, P, pt, lerp and INK from src/core.js and src/heroes.js. */
const K={navy:R('#141a3a','#28336b','#4d61a8'),deep:R('#0e1226','#1d2444','#374374'),pants:R('#15151f','#292a3c','#474a63'),lin:R('#12586e','#2fb3c6','#a6fff4'),wine:R('#4a1024','#8c2038','#d2485a'),silver:R('#5b678c','#9dadd0','#e2ecff'),inkhair:R('#121a30','#26395e','#5c86b4'),
 metal:R('#2a3046','#59658a','#b4c4e2'),skin:R('#b0705c','#eab08e','#ffdcc0'),crow:R('#0d1430','#223566','#4f7fc0'),rim:R('#3aa7d8','#63e4ff','#e8feff'),
 lil:R('#6a63b8','#a3a2ec','#dcdcff'),white:R('#a9a6cf','#e6e4f6','#ffffff'),vio:R('#2c1c63','#4a34a0','#8068dc'),gold:R('#9a6428','#e8b252','#fff0b4'),note:R('#a78cff','#d2c2ff','#fff8ff'),peach:R('#c27a92','#f0b0bc','#ffe2e0'),night:R('#1a1a4a','#30358a','#6a78d8'),shaft:R('#24307a','#3f57c4','#8fa8ff')};
for(const k of[...K.rim,...K.note,K.lin[2],K.gold[2]])EM.add(k);
const od=Spr.prototype.done;
Spr.prototype.done=function(f){od.call(this,f);const G=this.gh;if(!G)return;const{d,w,h}=this,b=G.d,rim=G.rim,al=G.al||.86,mix=(u,v,a)=>{let o=0xff000000;for(const s of[0,8,16]){const x=(u>>>s&255)*a+(v>>>s&255)*(1-a);o=(o|(x&255)<<s)>>>0}return o};
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x,on=b[i],edge=!on&&(b[i-1]||b[i+1]||b[i-w]||b[i+w]);if(!on&&!edge)continue;if(G.behind&&d[i])continue;const c=on||rim,solid=EM.has(c)&&!edge,a=solid?1:edge?.8:al;
  d[i]=d[i]?mix(c,d[i],a):((c&0xffffff)|(Math.round(a*255)<<24))>>>0;if(edge||solid)this.ed[i]=((c&0xffffff)|(edge?0x50:0xff)<<24)>>>0}
 this.g.putImageData(this.im,0,0);this.eg.putImageData(this.ei,0,0);this.gh=null};
const ghost=(s,o={})=>{const G=s.gh||new Spr(s.w,s.h);Object.assign(G,{rim:K.rim[0]},o);s.gh=G;return G};
/* a flowing ribbon: walks from p turning from angle a to b, light on its upper side */
const flow=(s,p,a,b,len,r0,r1,m,t=0,wave=0)=>{let q=[...p];const n=len*2;for(let i=0;i<=n;i++){const k=i/n,g=lerp(a,b,k)+Math.sin(t*2.4-k*5)*wave*k,r=lerp(r0,r1,k*k);for(let o=-r;o<=r;o+=.5){const z=pt(q,g-90,o),u=o/(r||1);s.px(Math.round(z[0]),Math.round(z[1]),m[u>.45?2:u<-.4?0:1])}q=pt(q,g,.5)}return q};
const drops=(p,l=10)=>Math.max(Math.cos(p.lF*.01745)*l+Math.cos(p.kF*.01745)*l,Math.cos(p.lB*.01745)*l+Math.cos(p.kB*.01745)*l);
/* ---- the crow: night water, cyan rim, feathers that come apart into drops ---- */
function crow(s,o,ang,z,mode,t){const a=ang*.01745,F=(u,v)=>[o[0]+(u*Math.cos(a)+v*Math.sin(a))*z,o[1]+(u*Math.sin(a)-v*Math.cos(a))*z],W=K.crow,L=(q,g,l)=>[q[0]+Math.cos(g*.01745)*l,q[1]+Math.sin(g*.01745)*l];
 /* sh, el, wr: shoulder, elbow, wrist in bird space. Fingers fan from the wrist */
 const wing=(sh,el,wr,g0,g1,l0,l1,m,far)=>{const tr=[];for(let i=0;i<=5;i++){const k=i/5,q=[lerp(sh[0]-5,wr[0],k),lerp(sh[1]-1,wr[1],k)],e=L(q,lerp(g1-30,g1,k),lerp(l1*.6,l1,k));tr.push(e);s.poly([F(...L(q,g1+90,2.6)),F(...L(q,g1-90,2.6)),F(...e)],m)}
  s.poly([F(...sh),F(...el),F(...wr),F(...L(wr,g1,l1*.5)),F(sh[0]-8,sh[1]-1)],m);
  for(let i=0;i<6;i++){const g=lerp(g0,g1,i/5),l=lerp(l0,l1,Math.pow(i/5,1.3)),e=L(wr,g,l),n=L(wr,g,l*.45);s.cap(...F(...wr),...F(...n),2*z,1.9*z,m);s.cap(...F(...n),...F(...e),1.9*z,.5,m)}
  if(!far){s.line(...F(...sh),...F(...el),W[2],2);s.line(...F(...el),...F(...wr),W[2],2);for(let i=1;i<5;i++){const k=i/5,q=[lerp(sh[0],wr[0],k),lerp(sh[1],wr[1],k)];s.line(...F(...L(q,g1,3)),...F(...L(q,g1-6,9)),K.rim[0])}}};
 const D=[W[0],W[0],W[1]],fl=Math.sin(t*4);
 const tail=(g,l)=>{for(const d of[-22,-11,0,11]){const e=L([-8,0],g+d,l-Math.abs(d+5)*.12),n=L([-8,0],g+d,l*.6);s.cap(...F(-8,0),...F(...n),1.5*z,1.5*z,W);s.cap(...F(...n),...F(...e),1.5*z,.4,W)}};
 if(mode==='hover'){wing([4,3],[9,14+fl*2],[17,23+fl*4],70,150,17,10,D,true);tail(192,15);s.cap(...F(-8,-1),...F(5,1),3*z,4.6*z,W);wing([3,3],[-5,15+fl*2],[-9,27+fl*4],98,196,20,14,W)}
 else if(mode==='dive'){wing([3,2],[-6,10],[-13,15],140,186,20,12,D,true);tail(180,15);s.cap(...F(-9,0),...F(7,0),2.4*z,4.2*z,W);wing([4,-1],[-4,-11],[-11,-17],238,168,21,12,W)}
 else{tail(200,13);s.cap(...F(-8,-1),...F(4,1),2.8*z,4.6*z,W);s.poly([F(5,5),F(-4,6),F(-14,1),F(-24,-5),F(-15,-5),F(-3,-3),F(4,0)],[W[1],W[2],W[1]]);for(const[a0,b0,a1,b1]of[[2,2,-12,-2],[1,0,-10,-4],[-2,4,-20,-4]])s.line(...F(a0,b0),...F(a1,b1),W[0]);s.line(...F(-1,-4),...F(-1,-7),W[2]);s.line(...F(2,-3),...F(2,-7),W[2])}
 const up=mode==='dive'?1:mode==='perch'?6:3,hx=mode==='perch'?7:10,hd=F(hx,up+2);s.cap(...F(4,2),...hd,3.8*z,3.4*z,W);s.ell(...hd,4*z,3.7*z,W);
 /* shaggy throat, heavy beak, one lit eye */
 s.poly([F(hx-1,up),F(hx+3,up),F(hx,up-5)],W);const B=(u,v)=>F(hx+3+u,up+2+v);s.poly([B(-1,2.4),B(4,1.8),B(8.5,-1.6),B(4,-1),B(-1,-1.6)],K.metal);s.line(...B(0,-.3),...B(6,-.6),W[0]);
 const e=F(hx+1,up+3);s.px(...e,K.rim[2]);s.px(e[0]+1,e[1],K.rim[1]);s.px(e[0]-1,e[1],K.rim[1]);
 for(let i=0;i<(mode==='dive'?14:7);i++){const k=(t*.7+i*.37)%1;if(mode==='dive'){const q=F(-18-k*34,(i%5-2)*6*(1+k*.4));s.line(...q,...F(-21-k*38,(i%5-2)*6*(1+k*.5)),K.rim[k<.4?1:0])}else{const q=F(-18+i*4,-4+(i%3)*3);s.px(q[0]-k*6,q[1]+k*13,K.rim[k<.5?1:0]);if(k<.4)s.px(q[0]-k*6,q[1]+k*13+1,K.rim[0])}}}
const chain=(s,a,b,sag,n=16)=>{for(let i=0;i<=n;i++){const k=i/n,x=lerp(a[0],b[0],k),y=lerp(a[1],b[1],k)+Math.sin(k*Math.PI)*sag;i%2?s.ell(x,y,1.2,1,K.metal):s.px(x,y,K.metal[2])}};
const feathers=(s,p,m,g=0)=>{for(const[a,l]of[[-150,8],[-125,10],[-100,11],[-75,10],[-50,8]]){const e=pt(p,a+g,l);s.cap(...p,...e,2.3,.6,m)}s.ell(...p,2.8,2.4,m)};
/* shared lean body for Fathom */
function fbody(s,p,t){const hip=[60,88-drops(p,11)],br=Math.sin(t*2)*.5,ch=pt(hip,180-p.lean,14+br),nk=pt(ch,180-p.lean,3),hd=pt(nk,180-p.lean-p.hd,5.5);
 const leg=(a,k,m)=>{const n=pt(hip,a,11),f=pt(n,k,11);s.cap(...hip,...n,3.2,2.6,m);s.cap(...n,...f,2.5,1.9,m);const b=pt(n,k,5);s.cap(...b,...f,2.5,2.1,K.deep);s.cap(f[0],f[1]+.2,f[0]+4,f[1]+.8,1.6,1.2,K.deep);s.line(...pt(b,k+90,2.4),...pt(b,k-90,2.4),K.metal[2]);s.line(f[0]-1,f[1]+2,f[0]+5,f[1]+2,K.lin[1])};
 return{hip,ch,nk,hd,leg}}
const face=(s,h,eye,m=K.skin)=>{s.ell(h[0]+.8,h[1],4.4,4.8,[m[1],m[1],m[2]]);s.poly([[h[0]+1,h[1]+2],[h[0]+5,h[1]+1],[h[0]+3,h[1]+5.4],[h[0]+1,h[1]+5]],[m[1],m[1],m[2]]);s.px(h[0]+3,h[1],INK);s.px(h[0]+3,h[1]+1,eye);s.px(h[0]+3,h[1]+2,eye);s.px(h[0]+4,h[1],INK)};
const CON={
 /* hood up, short flared cape, plumed shoulder, clawed glove, hooked knife on a chain */
 fathom(s,p,t,m={}){const{hip,ch,nk,hd,leg}=fbody(s,p,t),sw=Math.sin(t*2.6)*2;
  /* wind-caught coat, lining showing */
  s.poly([[ch[0]-2,ch[1]-3],[ch[0]-13,ch[1]+4+sw*.5],[ch[0]-25,ch[1]+9+sw],[ch[0]-22,ch[1]+15+sw],[ch[0]-29,ch[1]+22+sw*1.4],[ch[0]-19,ch[1]+22+sw],[ch[0]-16,ch[1]+30-sw*.6],[ch[0]-8,ch[1]+20],[hip[0]-1,hip[1]]],K.navy);
  s.poly([[ch[0]-3,ch[1]+4],[ch[0]-15,ch[1]+14+sw*.8],[ch[0]-19,ch[1]+22+sw],[ch[0]-16,ch[1]+30-sw*.6],[ch[0]-8,ch[1]+20],[hip[0]-1,hip[1]]],K.lin);s.line(ch[0]-3,ch[1]+5,ch[0]-19,ch[1]+22+sw,K.navy[0]);s.line(ch[0]-4,ch[1]+10,ch[0]-14,ch[1]+27-sw*.4,K.lin[0]);
  const eB=pt(ch,p.aB,8),hB=pt(eB,p.eB,8);s.cap(...ch,...eB,2.6,2.3,K.deep);s.cap(...eB,...hB,2.3,2.2,K.metal);for(const g of[-25,0,25])s.line(...hB,...pt(hB,p.eB+g,4.5),K.metal[2]);s.ell(...hB,1.8,1.8,K.metal);
  leg(p.lB,p.kB,K.pants);leg(p.lF,p.kF,K.pants);
  s.cap(...hip,...ch,3.7,5.1,K.navy);s.poly([[ch[0],ch[1]-3],[ch[0]+5,ch[1]-2],[ch[0]+5,ch[1]+5],[ch[0]+1,ch[1]+8]],K.deep);s.line(ch[0]+1,ch[1]-2,hip[0]+1,hip[1]-3,K.lin[2]);
  s.line(ch[0]-4,ch[1]+2,hip[0]+3,hip[1]-5,K.metal[2]);s.cap(hip[0]-4,hip[1]-2,hip[0]+4,hip[1]-1,1.5,1.5,K.deep);s.cap(hip[0]-4,hip[1]+1,hip[0]+4,hip[1]+2,1,1,K.metal);s.ell(hip[0]+2,hip[1]-1,1.8,1.8,K.gold);s.poly([[hip[0]-4,hip[1]+1],[hip[0],hip[1]+2],[hip[0]-3,hip[1]+12],[hip[0]-8+sw*.4,hip[1]+10]],K.navy);
  /* hood, silver fringe over one eye */
  s.poly([[hd[0]-6,hd[1]+6],[hd[0]-7,hd[1]-2],[hd[0]-9+sw*.2,hd[1]-6],[hd[0]-3,hd[1]-9],[hd[0]+3,hd[1]-9],[hd[0]+7,hd[1]-4],[hd[0]+6,hd[1]+1],[hd[0]+3,hd[1]+7]],K.navy);s.ell(hd[0]+1.6,hd[1],5,5.8,[K.deep[0],K.deep[0],K.deep[0]]);face(s,hd,K.lin[1]);
  s.poly([[hd[0]-2,hd[1]-5],[hd[0]+4,hd[1]-6],[hd[0]+6,hd[1]-2],[hd[0]+4.6,hd[1]],[hd[0]+3,hd[1]-2],[hd[0]+1.4,hd[1]+2],[hd[0]+.4,hd[1]-1],[hd[0]-2,hd[1]+5],[hd[0]-3,hd[1]]],K.silver);s.line(hd[0]-2,hd[1]-9,hd[0]+3,hd[1]-9,K.navy[2]);s.line(hd[0]+3,hd[1]-8,hd[0]+7,hd[1]-3,K.lin[1]);
  s.cap(nk[0]-3,nk[1]+1,nk[0]+4,nk[1]+1,2.2,1.8,K.navy);s.line(nk[0]-2,nk[1]+2,nk[0]+4,nk[1]+2,K.lin[1]);
  /* front arm and the hook blade */
  const eF=pt(ch,p.aF,8),hF=pt(eF,p.eF,8),q=(l,o)=>pt(pt(hF,p.w,l),p.w+90,o);
  s.line(...q(-5,0),...q(4,0),K.deep[2],2);s.cap(...q(4,-2),...q(4,2),1.2,1.2,K.gold);s.poly([q(5,-1.6),q(14,-3),q(22,-1),q(27,5),q(20,2.6),q(13,1.6),q(5,1.6)],K.metal);s.line(...q(6,1),...q(25,4),K.rim[1]);s.poly([q(12,-2),q(11,-6),q(16,-3)],K.metal);
  chain(s,q(-5,0),[hip[0]+2,hip[1]+1],7);
  s.cap(...ch,...eF,2.9,2.4,K.navy);s.cap(...eF,...hF,2.4,2.2,K.metal);s.line(...pt(eF,p.eF+90,2.4),...pt(eF,p.eF-90,2.4),K.gold[1]);s.ell(...hF,2,2,K.metal);feathers(s,[ch[0]-1,ch[1]-1],K.crow,-14);s.line(ch[0]-2,ch[1]-2,ch[0]-9,ch[1]+1,K.rim[0]);
  if(m.bird!=='none')crow(ghost(s),[hB[0]-2,hB[1]-8+Math.sin(t*2)*.4],-8,.95,'perch',t);return{}},
 /* long gown, high twin ribbons of hair, wings of light, standing microphone */
 ode(s,p,t,m={}){const fl=Math.sin(t*1.9)*1.4,hip=[60,64+fl+(p.dy||0)],ch=pt(hip,180-p.lean,12),nk=pt(ch,180-p.lean,3),hd=pt(nk,180-p.lean-p.hd,5.5),sw=Math.sin(t*2.2)*2,X=hip[0],Y=hip[1];
  const G=ghost(s,{behind:true,rim:K.note[1],al:.82}),fp=Math.sin(t*2.4)*3;for(const[g,l,r]of[[-166+fp,34,2.8],[-153+fp,39,3.2],[-139+fp*.8,40,3.4],[-124+fp*.7,37,3.2],[-108+fp*.6,32,3],[-92+fp*.4,27,2.7],[-76,21,2.3],[-60,15,2]]){const b=[ch[0]-3,ch[1]],e=pt(b,g,l),n=pt(b,g,l*.55);G.cap(...b,...n,1.4,r,K.lil);G.cap(...n,...e,r,.5,K.lil)}
  for(const[a,b,l,r]of[[-70,-24,30,2.7],[-48,-10,31,2.6]])flow(s,[hd[0]-4,hd[1]-4],a,b,l,r,.7,K.peach,t,20);
  const eF=pt([ch[0]+1,ch[1]],p.aF,7),hF=pt(eF,p.eF,7),q=(l,o)=>pt(pt(hF,p.w,l),p.w+90,o),eB=pt(ch,p.aB,7),hB=pt(eB,p.eB,7);
  s.cap(...ch,...eB,1.9,1.6,K.skin);s.cap(...eB,...hB,1.8,1.7,K.night);s.ell(...hB,1.7,1.7,K.night);
  /* legs through the slit, pointed toes: she never quite lands */
  const leg=(a,k)=>{const n=pt(hip,a,11),f=pt(n,k,10);s.cap(...hip,...n,2.5,1.9,K.skin);s.cap(...n,...f,1.9,1.1,K.skin);s.cap(...f,f[0]+1.4,f[1]+3,1.3,.8,K.gold)};leg(p.lF,p.kF);
  s.poly([[X-3,Y-3],[X+2,Y-3],[X+3,Y+5],[X-1,Y+14],[X-4+sw*.4,Y+22],[X-8+sw*.6,Y+18],[X-13+sw,Y+24],[X-16+sw,Y+18],[X-22+sw*1.3,Y+20],[X-14+sw*.6,Y+9],[X-7,Y+2]],K.night);s.poly([[X-2,Y-3],[X-6,Y+4],[X-12+sw*.6,Y+13],[X-17+sw,Y+18],[X-9+sw*.6,Y+16],[X-4,Y+8]],K.white);
  s.poly([[X+1,Y-3],[X+4,Y-3],[X+10+sw*.3,Y+10],[X+7,Y+9],[X+4,Y+3]],K.night);s.line(X+3,Y+5,X-1,Y+14,K.gold[1]);s.line(X-1,Y+14,X-4+sw*.4,Y+22,K.gold[1]);s.line(X+4,Y-2,X+10+sw*.3,Y+10,K.gold[1]);for(const[x,y]of[[-9,12],[-5,16],[-12,19],[-3,11]])s.px(X+x+sw*.5,Y+y,K.note[2]);
  s.cap(...hip,...ch,2.7,3.7,K.night);s.cap(ch[0]-2,ch[1]-2,ch[0]+2.4,ch[1]-2,1.8,1.6,K.skin);s.poly([[ch[0],ch[1]],[ch[0]+4,ch[1]-1],[X+3,Y-3],[X+1,Y-3]],K.white);s.cap(X-3,Y-2.4,X+3,Y-2.4,1.1,1.1,K.gold);s.cap(...ch,...nk,1.5,1.5,K.skin);s.px(nk[0]+1,nk[1]+1,K.gold[2]);s.line(nk[0]-1,nk[1]+1,nk[0]+2,nk[1]+1,K.gold[1]);
  odeHead(s,hd,t,K.peach,K.vio[2],m);s.ell(hd[0]-4,hd[1]-4,1.8,1.8,K.gold);
  /* microphone stand, bell-shaped head, notes down the pole */
  s.line(...q(-24,0),...q(16,0),K.gold[1]);s.line(...q(-24,.8),...q(16,.8),K.gold[0]);s.cap(...q(-25,-4),...q(-25,4),1.1,1.1,K.gold);s.poly([q(15,-2),q(21,-3),q(25,-5.6),q(25,5.6),q(21,3),q(15,2)],K.gold);s.ell(...q(26,0),2.6,2.6,K.white);s.px(...q(26,0),K.note[0]);flow(s,q(14,0),p.w>90?-30:-60,-60,11,1.5,.5,K.vio,t,30);
  s.cap(ch[0]+1,ch[1],...eF,2,1.7,K.skin);s.cap(...eF,...hF,1.8,1.7,K.night);s.line(...pt(eF,p.eF+90,2),...pt(eF,p.eF-90,2),K.gold[1]);s.ell(...hF,1.8,1.8,K.night);notes(s,t,[X,Y+2],m.song??1);return{}}};
function odeHead(s,h,t,H,eye,m){s.ell(h[0]-1.4,h[1]-1,5.4,5.6,H);face(s,h,eye);if(m.sing){s.px(h[0]+4,h[1]+4,K.wine[1]);s.px(h[0]+3,h[1]+4,K.wine[1])}else s.px(h[0]+3,h[1]+4,K.skin[0]);s.px(h[0]+2,h[1]+3,K.peach[2]);
 s.poly([[h[0]-5,h[1]-3],[h[0]-2,h[1]-7],[h[0]+3,h[1]-7],[h[0]+6,h[1]-3],[h[0]+5.4,h[1]],[h[0]+4,h[1]-2],[h[0]+2,h[1]-1],[h[0]+1,h[1]-3],[h[0]-.4,h[1]+2],[h[0]-1,h[1]+8],[h[0]-3,h[1]+6],[h[0]-5,h[1]+3]],H);s.line(h[0],h[1]-6,h[0]+3,h[1]-5,H[2]);
 /* a halo with a gap, like the choir's, only small and bright */
 for(let a=0;a<310;a+=9){const k=(a+20)*.01745+Math.sin(t*.8)*.2;s.px(h[0]-1+Math.cos(k)*7,h[1]-11+Math.sin(k)*2.2,K.gold[a%27?1:2])}}
function notes(s,t,c,n){for(let r=0;r<n;r++)for(let i=0;i<3;i++){const k=t*.9+i*2.094+r*1.1,R0=20+r*6,x=c[0]+Math.cos(k)*R0,y=c[1]-6+Math.sin(k)*7-r*5;s.ell(x,y,1.7,1.4,K.note);s.line(x+1.4,y,x+1.4,y-5,K.note[1]);s.line(x+1.4,y-5,x+3.6,y-3.6,K.note[1])}}
const CP={fathom:{idle:P(4,28,64,-104,-140,18,2,-20,-28,70),atk:P(28,84,90,-64,-40,56,2,-42,-62,92,-6)},
 ode:{idle:P(-2,40,104,-64,-104,14,-10,0,0,176,-4),atk:{...P(18,84,92,-90,-120,30,-14,0,0,100,-6),dy:-1}}};
