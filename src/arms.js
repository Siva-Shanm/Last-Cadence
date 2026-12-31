/* ---------- the newer general weapons, and every hero with every weapon of their type ---------- */
const ARM2=(()=>{
const NQ=(h,a)=>(l,o=0)=>pt(pt(h,a,l),a+90,o);
const A={sil:R('#66708f','#c3cbe0','#ffffff'),verd:R('#24453f','#4f8f7c','#bdf0d2'),crack:R('#7dffc8','#d2ffe9','#ffffff'),thread:R('#ff9a2e','#ffc95c','#fff0b4'),
 enam:R('#17424f','#2f7f8a','#8fdccf'),iron:R('#241d2c','#443b4c','#857a8a'),fire:R('#e0482c','#ff9a45','#ffe9a6'),plum:R('#38204a','#6f4590','#b98fdc'),ram:R('#5a6276','#a3adc0','#eef3ff'),gold:R('#8a5420','#dd9d3c','#ffe39a'),
 mari:R('#b06a10','#f2b52c','#ffe48a'),crm:R('#b8987a','#f0dfc0','#fffaf0'),wood:R('#3d2230','#74443f','#b87a58'),plume:R('#5c1038','#c42e68','#ff95b4'),ink:R('#1c0f30','#35205c','#6e4ab0'),script:R('#c89cff','#e6d0ff','#ffffff'),
 glass:R('#2f8fae','#8fe4ee','#f2ffff'),beam:R('#ffe9a0','#fff4c8','#ffffff'),paper:R('#9c1f2c','#e8503a','#ffb27a'),moon:R('#7f86b8','#dfe2f8','#ffffff'),bone:R('#2a2136','#54466a','#9484b0'),blue:R('#1c2a52','#3c5a9c','#8fb4f0')};
for(const c of[A.crack[0],A.crack[1],A.thread[0],A.thread[1],A.fire[1],A.fire[2],A.script[0],A.script[1],A.beam[0],A.beam[1],A.glass[2]])EM.add(c);
const flame=(s,p,t,z=1,m=A.fire)=>{const f=Math.sin(t*10)*.8;s.cap(p[0],p[1],p[0]+f*.4,p[1]-4*z,2.3*z,1.5*z,m);s.cap(p[0]+f*.4,p[1]-4*z,p[0]+f*1.6,p[1]-8*z-f,1.4*z,.4,m);s.px(p[0],p[1]-1,WHITE)};
const NEW={
 /* ---- Blades (s,hand,angle,t) ---- */
 wyrm(s,h,a,t){const q=NQ(h,a);s.line(...q(-6),...q(3),C.brown[1],2);s.ell(...q(-6),1.7,1.7,A.gold);s.cap(...q(4,-4),...q(4,4),1.1,1.1,A.gold);
  let p=q(6),g=a+10;const P=[];for(let i=0;i<6;i++){const L=6.4-i*.35;P.push([p,g,L,i]);const n=pt(p,g,L+1.8);s.line(...p,...n,A.thread[1]);p=n;g+=-9-i*1.5+Math.sin(t*2.6-i*.8)*7}
  for(const[b,d,L,i]of P){const w=(i===5?1.8:3)-i*.12,z=(l,o)=>pt(pt(b,d,l),d+90,o);s.poly([z(0,-1),z(L*.35,-w),z(L,i===5?0:-.8),z(L,i===5?0:.8),z(L*.35,w*.7)],A.sil);s.line(...z(0,0),...z(L*.8,0),A.sil[0])}
  for(let i=0;i<5;i++){const b=P[i+1][0];s.px(...b,A.thread[2]);s.px(b[0]-1,b[1],A.thread[0])}return p},
 jade(s,h,a,t){const q=NQ(h,a),b=1.5+Math.sin(t*2.4)*.7,D=(l,o)=>q(l+b,o-b*.5);s.line(...q(-7),...q(3),A.wood[1],2);s.ell(...q(-8),1.8,1.8,A.gold);s.poly([q(2,-7),q(4.5,-5),q(4.5,5),q(2,7),q(3,0)],A.gold);
  s.poly([q(5,-3),q(20,-3),q(14,3),q(5,3)],A.verd);s.line(...q(6,.6),...q(13,.6),A.verd[0]);
  s.poly([D(23,-3),D(35,-3),D(31,3),D(17,3)],A.verd);s.line(...D(22,.6),...D(31,.6),A.verd[0]);
  for(const o of[0,1])s.line(...q(20-o,-3),...q(14-o,3),A.crack[o?0:1]);s.line(...D(23,-3),...D(17,3),A.crack[1]);
  for(let i=0;i<4;i++){const k=(t*.5+i/4)%1,o=-6+k*12;s.px(...q(19-o*.9+Math.sin(i*5),o),A.crack[i%2])}return q(32)},
 /* ---- Gauntlets (s,elbow,hand,angle,t,front) ---- */
 furnace(s,e,h,a,t,f=1){const z=f?1:.88,q0=NQ(h,a),q=(l,o=0)=>q0(l*z,o*z);s.cap(...e,...h,4,5*z,A.iron);
  const u=Math.sin(a*.01745)<-.05?-1:1;s.cap(...q(-5,4*u),...q(-12,8*u),1.9*z,1.9*z,A.iron);s.cap(...q(-12,8*u),...q(-14,13*u),1.9*z,1.9*z,A.iron);s.cap(...q(-16,13.4*u),...q(-12,13.4*u),1.4,1.4,A.gold);
  const top=q(-14,15*u);for(let i=0;i<4;i++){const k=(t*.5+i/4)%1;s.ell(top[0]+Math.sin(t*2+i*2)*2*k-k*3,top[1]-k*12,1.3-k*.6,1.3-k*.6,[KP.pants[2],C.ash[0],C.ash[1]])}
  s.poly([q(-7,-5.5),q(-7,5.5),q(-4,8),q(6,8),q(9,5),q(9,-5),q(6,-8),q(-4,-8)],A.enam);s.line(...q(-5,-7),...q(-5,7),A.gold[1]);
  s.poly([q(-2,-5),q(-2,5),q(6,5),q(6,-5)],[A.fire[0],A.fire[1],A.fire[1]]);for(let i=0;i<4;i++)s.px(...q(-1+((t*5+i*1.7)%6),-3+i*2),A.fire[2]);for(const o of[-3.4,0,3.4])s.line(...q(-2,o),...q(6,o),A.iron[0]);
  s.line(...q(-2,-5.5),...q(6,-5.5),A.gold[1]);s.line(...q(-2,5.5),...q(6,5.5),A.gold[1]);for(const o of[-5,-1.7,1.7,5])s.ell(...q(9.5,o),1.6*z,1.6*z,A.iron);return q(9)},
 siege(s,e,h,a,t,f=1){const z=f?1:.88,q0=NQ(h,a),u=Math.sin(a*.01745)<-.05?-1:1,q=(l,o=0)=>q0(l*z,o*z*u),k=Math.pow(Math.max(0,Math.sin(t*2)),6)*3;s.cap(...e,...h,4,4.6*z,A.iron);
  s.cap(...q(-13+k),...q(7+k),2.4*z,2.4*z,A.ram);s.cap(...q(-13+k,-3),...q(-13+k,3),1.5,1.5,A.gold);
  s.poly([q(-9,-5),q(-9,5),q(2,6.4),q(2,-6.4)],A.plum);s.line(...q(-7,-5),...q(-7,5),A.gold[1]);s.line(...q(0,-6),...q(0,6),A.gold[1],2);
  /* a bronze ram's head with a door ring in its teeth */const H=(l,o)=>q(l+k,o);
  s.poly([H(4,-4),H(4,5),H(9,6.4),H(13,4),H(18,-.4),H(18,-4),H(14,-5)],A.ram);s.px(...H(12,1.4),A.fire[2]);s.px(...H(13,1.2),A.fire[1]);s.line(...H(14.5,-2.8),...H(18,-2.4),A.ram[0]);
  for(let i=0;i<=30;i++){const g=1.9+i/30*6.1,r=6.6-i*.15,w=2-i*.045;s.ell(...H(7+Math.cos(g)*r*.95,1.4+Math.sin(g)*r),w,w,i%5===4?[A.gold[0],A.gold[0],A.gold[0]]:A.gold)}
  const c=H(16,-3.4);for(let i=0;i<22;i++){const g=i*.2856;s.px(c[0]+Math.sin(t*3)*.8+Math.cos(g)*3.2,c[1]+3.4+Math.sin(g)*3.6,A.gold[i%5?1:2])}return q(18)},
 /* ---- Staves (s,hand,angle,t) ---- */
 veil(s,h,a,t){const q=NQ(h,a);s.line(...q(-15),...q(22),A.wood[2],2);s.cap(...q(-15),...q(-17,-2),1.2,1,A.gold);s.cap(...q(-17,-2),...q(-14.5,-4),1,.8,A.gold);
  for(let i=0;i<6;i++){const k=(t*.8+i*.29)%1,p=q(9,-9+i*3.6);s.px(p[0],p[1]+k*12,C.volt[2]);s.px(p[0],p[1]+k*12+1,C.volt[1]);s.px(p[0],p[1]+k*12+2,C.volt[1])}
  const O=[-15,-8,0,8,15],E=[8,11,12,11,8].map((l,i)=>q(l,O[i])),M=[17,21,22,21,17].map((l,i)=>q(l,O[i]*.74)),top=q(25),F=[A.mari,A.crm,A.mari,A.crm],dk=c=>[c[0],c[0],c[1]];
  for(let i=0;i<4;i++){const m=pt([(E[i][0]+E[i+1][0])/2,(E[i][1]+E[i+1][1])/2],a,2.6),v=q(1,O[i]),lit=q(0,O[i]+3.5)[0]>q(0,0)[0]?0:1,c=F[i];s.poly([top,M[i],E[i],m,E[i+1],M[i+1]],lit?dk(c):[c[1],c[1],c[2]])}
  for(let i=1;i<4;i++){s.line(...top,...M[i],A.mari[0]);s.line(...M[i],...E[i],A.mari[0])}for(const e of E)s.ell(...e,1,1,A.gold);s.cap(...q(25),...q(29),1.6,.6,A.gold);return q(25)},
 epistle(s,h,a,t){const q=NQ(h,a),b=l=>-Math.pow((l+2)/30,2)*6+Math.sin(t*2)*Math.max(0,l)/28,S=l=>q(l,b(l));
  const up=[[3,1.2],[6,4.5],[11,6.4],[12,4.4],[17,7],[22,6],[27,3.4],[33,-1]],dn=[[30,-3.4],[25,-4.6],[20,-5],[19,-3],[14,-4.6],[8,-3.4],[3,-1.2]];
  s.poly([...up,...dn].map(([l,o])=>q(l,b(l)+o)),A.plume);for(let l=6;l<29;l+=3){s.line(...S(l),...q(l+3,b(l)+4),A.plume[0]);s.line(...S(l),...q(l+3,b(l)-3),A.plume[0])}
  for(let l=-12;l<28;l++)s.line(...S(l),...S(l+1),l<3?A.crm[1]:A.crm[2],l<3?2:1);s.cap(...q(2,-1.6+b(2)),...q(2,1.6+b(2)),1.2,1.2,A.gold);
  s.poly([q(-11,-1.8),q(-11,1.8),q(-15,1.6),q(-20,0),q(-15,-1.6)],A.gold);s.line(...q(-13),...q(-19),A.ink[0]);
  const nb=q(-20);for(let i=0;i<22;i++){const k=i/22,x=nb[0]-k*17,y=nb[1]-2-k*7+Math.sin(k*15-t*3)*2.4*(1-k*.4);if(k<.94)s.px(x,y,A.script[i%4?0:1])}return S(30)},
 /* ---- Lanterns (s,centre,t,hand or null) ---- */
 hearth(s,o,t){const x=Math.round(o[0]),y=Math.round(o[1]);s.line(x-2,y-11,x-2,y-13,A.gold[1]);s.line(x+2,y-11,x+2,y-13,A.gold[1]);s.line(x-1,y-14,x+1,y-14,A.gold[2]);
  /* walls that are all window */for(let v=-2;v<8;v++)for(let u=-6;u<=6;u++){const d=Math.hypot(u,v-3);s.px(x+u,y+v,A.fire[d<3.4?2:d<6?1:0])}
  /* somebody walks past inside now and then */const k=(t*.33)%1,m=Math.round(-6+k*13);for(const[u,v]of[[0,1],[0,2],[-1,3],[0,3],[1,3],[-1,4],[0,4],[1,4],[-1,5],[0,5],[1,5],[-1,6],[1,6],[0,6]])if(Math.abs(m+u)<6)s.px(x+m+u,y+v,A.wood[0]);
  for(const u of[-6,0,6])s.line(x+u,y-2,x+u,y+7,A.bone[u>0?2:1]);s.line(x-6,y+2,x+6,y+2,A.bone[1]);s.cap(x-6.5,y+8.6,x+6.5,y+8.6,1.3,1.3,A.bone);
  s.poly([[x,y-12],[x+10,y-2],[x-10,y-2]],A.blue);s.line(x-10,y-2,x+10,y-2,A.blue[2]);s.line(x-4,y-6,x+4,y-6,A.blue[0]);s.ell(x,y-6,1.5,1.5,[A.fire[2],A.fire[2],WHITE])},
 moon(s,o,t){const x=o[0]-1,y=o[1];s.line(x,y-12,x,y-9,A.gold[1]);s.ell(x,y-13,1.5,1.5,A.gold);
  for(let v=-10;v<=10;v++)for(let u=-10;u<=10;u++){if(u*u+v*v>92||(u-4.4)**2+(v+1)**2<50)continue;const e=(u-4.4)**2+(v+1)**2<64;s.px(x+u,y+v,e?A.moon[2]:u<-6.4||v>6.6?A.moon[0]:A.moon[1])}
  const c=[x+4.4+Math.sin(t*2)*1.1,y+1.5],r=4.6+Math.sin(t*3)*.5;s.line(x+3,y-8,c[0],c[1]-4,A.gold[1]);s.poly([[c[0],c[1]-r],[c[0]+1.5,c[1]-1.5],[c[0]+r,c[1]],[c[0]+1.5,c[1]+1.5],[c[0],c[1]+r],[c[0]-1.5,c[1]+1.5],[c[0]-r,c[1]],[c[0]-1.5,c[1]-1.5]],[A.thread[1],A.thread[2],WHITE]);s.px(...c,WHITE)}};
return NEW})();
{const own={};for(const i in DEF)own[i]=WEAP[i];
 const chain=(s,h,a)=>{const n=pt(h,a,13);for(let i=0;i<4;i++)s.ell(...pt(h,a,i*1.8),1,1,i%2?C.iron:C.brass);return n},
 /* a lantern has no hand: Tallow hangs it on a chain, for Vigil it floats */
 by=(i,w)=>{if(isFour(i))return FAR[w];const k=slotFor(i,w),m=DEF[i].mate,mk1=slotFor(m,w),t=DEF[i].weap;if(k<2)return own[i][k];
  if(t==='Lantern')return i==='tallow'?(s,h,a,T)=>{const n=chain(s,h,a);w==='corona'?eclipse(s,n,T,.8):ARM2[w](s,n,T);return n}:(s,p)=>heldAs('vigil',k,()=>lantern(s,p,.35,1.25,1));
  if(i==='maul')return(s,p,a)=>heldAs('maul',k,()=>claw(s,p,pt(p,a,12),a,0,1,{charge:0}));
  if(w==='pride')return(s,e,h,a,T)=>{heldAs('maul',0,()=>claw(s,e,h,a,T,1,{charge:0}));return pt(h,a,9)};
  return ARM2[w]||own[m][mk1]};
 for(const i in DEF)WEAP[i]=DEF[i].WI.map(w=>by(i,w));
 const claw0=claw,lan0=lantern,iron=own.bastion[0],censer=own.tallow[0];
 claw=(s,e,h,a,t,front,m)=>{const k=wk('maul');if(k<2)return claw0(s,e,h,a,t,front,m);const w=DEF.maul.WI[k],ch=m.charge||0;w==='titan'?iron(s,e,h,a,t):ARM2[w](s,e,h,a,t,front);
  if(front&&ch)for(let i=0;i<ch*3;i++){const g1=(t*1.6+i*.37)%1,g=i*2.4+t*2;s.px(h[0]+Math.cos(g)*(13-g1*6),h[1]+Math.sin(g)*(11-g1*5)-g1*8,MP.K[g1<.5?6:4])}};
 lantern=(s,o,t,Z=1,gems=1)=>{const k=wk('vigil');if(k<2)return lan0(s,o,t,Z,gems);const w=DEF.vigil.WI[k];w==='ember'?censer(s,[o[0],o[1]-13],0,t):ARM2[w](s,o,t);if(gems)for(let i=0;i<3;i++){const a=t*1.4+i*2.094;gem(s,o[0]+Math.cos(a)*14*Z,o[1]+Math.sin(a)*5*Z,2.3)}}}
