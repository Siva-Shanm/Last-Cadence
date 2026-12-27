/* Concept drawings: 2 new general weapons per type, 3 polearms. Not part of the game yet.
   Uses the rasteriser of the built game (Spr, pt, R, C, KP). l runs along the weapon, o across it: +o is the back, -o the cutting side. */
(()=>{
const NQ=(h,a)=>(l,o=0)=>pt(pt(h,a,l),a+90,o);
const W={sil:R('#66708f','#c3cbe0','#ffffff'),verd:R('#24453f','#4f8f7c','#bdf0d2'),crack:R('#7dffc8','#d2ffe9','#ffffff'),thread:R('#ff9a2e','#ffc95c','#fff0b4'),
 enam:R('#17424f','#2f7f8a','#8fdccf'),iron:R('#241d2c','#443b4c','#857a8a'),fire:R('#e0482c','#ff9a45','#ffe9a6'),plum:R('#38204a','#6f4590','#b98fdc'),ram:R('#5a6276','#a3adc0','#eef3ff'),gold:R('#8a5420','#dd9d3c','#ffe39a'),
 mari:R('#b06a10','#f2b52c','#ffe48a'),crm:R('#b8987a','#f0dfc0','#fffaf0'),wood:R('#3d2230','#74443f','#b87a58'),plume:R('#5c1038','#c42e68','#ff95b4'),ink:R('#1c0f30','#35205c','#6e4ab0'),script:R('#c89cff','#e6d0ff','#ffffff'),
 glass:R('#2f8fae','#8fe4ee','#f2ffff'),beam:R('#ffe9a0','#fff4c8','#ffffff'),paper:R('#9c1f2c','#e8503a','#ffb27a'),moon:R('#7f86b8','#dfe2f8','#ffffff'),bone:R('#2a2136','#54466a','#9484b0'),blue:R('#1c2a52','#3c5a9c','#8fb4f0')};
for(const c of[W.crack[0],W.crack[1],W.thread[0],W.thread[1],W.fire[1],W.fire[2],W.script[0],W.script[1],W.beam[0],W.beam[1],W.glass[2]])EM.add(c);
const flame=(s,p,t,z=1,m=W.fire)=>{const f=Math.sin(t*10)*.8;s.cap(p[0],p[1],p[0]+f*.4,p[1]-4*z,2.3*z,1.5*z,m);s.cap(p[0]+f*.4,p[1]-4*z,p[0]+f*1.6,p[1]-8*z-f,1.4*z,.4,m);s.px(p[0],p[1]-1,WHITE)};
const NEW={
 /* ---- Blades (s,hand,angle,t) ---- */
 loose(s,h,a,t){const q=NQ(h,a);s.line(...q(-6),...q(3),C.brown[1],2);s.ell(...q(-6),1.7,1.7,W.gold);s.cap(...q(4,-4),...q(4,4),1.1,1.1,W.gold);
  let p=q(6),g=a+10;const P=[];for(let i=0;i<6;i++){const L=6.4-i*.35;P.push([p,g,L,i]);const n=pt(p,g,L+1.8);s.line(...p,...n,W.thread[1]);p=n;g+=-9-i*1.5+Math.sin(t*2.6-i*.8)*7}
  for(const[b,d,L,i]of P){const w=(i===5?1.8:3)-i*.12,z=(l,o)=>pt(pt(b,d,l),d+90,o);s.poly([z(0,-1),z(L*.35,-w),z(L,i===5?0:-.8),z(L,i===5?0:.8),z(L*.35,w*.7)],W.sil);s.line(...z(0,0),...z(L*.8,0),W.sil[0])}
  for(let i=0;i<5;i++){const b=P[i+1][0];s.px(...b,W.thread[2]);s.px(b[0]-1,b[1],W.thread[0])}return p},
 broken(s,h,a,t){const q=NQ(h,a),b=1.5+Math.sin(t*2.4)*.7,D=(l,o)=>q(l+b,o-b*.5);s.line(...q(-7),...q(3),W.wood[1],2);s.ell(...q(-8),1.8,1.8,W.gold);s.poly([q(2,-7),q(4.5,-5),q(4.5,5),q(2,7),q(3,0)],W.gold);
  s.poly([q(5,-3),q(20,-3),q(14,3),q(5,3)],W.verd);s.line(...q(6,.6),...q(13,.6),W.verd[0]);
  s.poly([D(23,-3),D(35,-3),D(31,3),D(17,3)],W.verd);s.line(...D(22,.6),...D(31,.6),W.verd[0]);
  for(const o of[0,1])s.line(...q(20-o,-3),...q(14-o,3),W.crack[o?0:1]);s.line(...D(23,-3),...D(17,3),W.crack[1]);
  for(let i=0;i<4;i++){const k=(t*.5+i/4)%1,o=-6+k*12;s.px(...q(19-o*.9+Math.sin(i*5),o),W.crack[i%2])}return q(32)},
 /* ---- Gauntlets (s,elbow,hand,angle,t,front) ---- */
 stove(s,e,h,a,t,f=1){const z=f?1:.88,q0=NQ(h,a),q=(l,o=0)=>q0(l*z,o*z);s.cap(...e,...h,4,5*z,W.iron);
  const u=Math.sin(a*.01745)<-.05?-1:1;s.cap(...q(-3,5*u),...q(-5,14*u),1.9*z,1.9*z,W.iron);s.cap(...q(-6.5,14.5*u),...q(-2.5,13.5*u),1.5,1.5,W.gold);
  const top=q(-5,16*u);for(let i=0;i<4;i++){const k=(t*.5+i/4)%1;s.ell(top[0]+Math.sin(t*2+i*2)*2*k-k*3,top[1]-k*12,1.3-k*.6,1.3-k*.6,[KP.pants[2],C.ash[0],C.ash[1]])}
  s.poly([q(-7,-5.5),q(-7,5.5),q(-4,8),q(6,8),q(9,5),q(9,-5),q(6,-8),q(-4,-8)],W.enam);s.line(...q(-5,-7),...q(-5,7),W.gold[1]);
  s.poly([q(-2,-5),q(-2,5),q(6,5),q(6,-5)],[W.fire[0],W.fire[1],W.fire[1]]);for(let i=0;i<4;i++)s.px(...q(-1+((t*5+i*1.7)%6),-3+i*2),W.fire[2]);for(const o of[-3.4,0,3.4])s.line(...q(-2,o),...q(6,o),W.iron[0]);
  s.line(...q(-2,-5.5),...q(6,-5.5),W.gold[1]);s.line(...q(-2,5.5),...q(6,5.5),W.gold[1]);for(const o of[-5,-1.7,1.7,5])s.ell(...q(9.5,o),1.6*z,1.6*z,W.iron);return q(9)},
 knock(s,e,h,a,t,f=1){const z=f?1:.88,q0=NQ(h,a),u=Math.sin(a*.01745)<-.05?-1:1,q=(l,o=0)=>q0(l*z,o*z*u),k=Math.pow(Math.max(0,Math.sin(t*2)),6)*3;s.cap(...e,...h,4,4.6*z,W.iron);
  s.cap(...q(-13+k),...q(7+k),2.4*z,2.4*z,W.ram);s.cap(...q(-13+k,-3),...q(-13+k,3),1.5,1.5,W.gold);
  s.poly([q(-9,-5),q(-9,5),q(2,6.4),q(2,-6.4)],W.plum);s.line(...q(-7,-5),...q(-7,5),W.gold[1]);s.line(...q(0,-6),...q(0,6),W.gold[1],2);
  /* a bronze ram's head with a door ring in its teeth */const H=(l,o)=>q(l+k,o);
  s.poly([H(4,-4),H(4,5),H(9,6.4),H(13,4),H(18,-.4),H(18,-4),H(14,-5)],W.ram);s.px(...H(12,1.4),W.fire[2]);s.px(...H(13,1.2),W.fire[1]);s.line(...H(14.5,-2.8),...H(18,-2.4),W.ram[0]);
  for(let i=0;i<=30;i++){const g=1.9+i/30*6.1,r=6.6-i*.15,w=2-i*.045;s.ell(...H(7+Math.cos(g)*r*.95,1.4+Math.sin(g)*r),w,w,i%5===4?[W.gold[0],W.gold[0],W.gold[0]]:W.gold)}
  const c=H(16,-3.4);for(let i=0;i<22;i++){const g=i*.2856;s.px(c[0]+Math.sin(t*3)*.8+Math.cos(g)*3.2,c[1]+3.4+Math.sin(g)*3.6,W.gold[i%5?1:2])}return q(18)},
 /* ---- Staves (s,hand,angle,t) ---- */
 parasol(s,h,a,t){const q=NQ(h,a);s.line(...q(-15),...q(22),W.wood[2],2);s.cap(...q(-15),...q(-17,-2),1.2,1,W.gold);s.cap(...q(-17,-2),...q(-14.5,-4),1,.8,W.gold);
  for(let i=0;i<6;i++){const k=(t*.8+i*.29)%1,p=q(9,-9+i*3.6);s.px(p[0],p[1]+k*12,C.volt[2]);s.px(p[0],p[1]+k*12+1,C.volt[1]);s.px(p[0],p[1]+k*12+2,C.volt[1])}
  const O=[-15,-8,0,8,15],E=[8,11,12,11,8].map((l,i)=>q(l,O[i])),M=[17,21,22,21,17].map((l,i)=>q(l,O[i]*.74)),top=q(25),F=[W.mari,W.crm,W.mari,W.crm],dk=c=>[c[0],c[0],c[1]];
  for(let i=0;i<4;i++){const m=pt([(E[i][0]+E[i+1][0])/2,(E[i][1]+E[i+1][1])/2],a,2.6),v=q(1,O[i]),lit=q(0,O[i]+3.5)[0]>q(0,0)[0]?0:1,c=F[i];s.poly([top,M[i],E[i],m,E[i+1],M[i+1]],lit?dk(c):[c[1],c[1],c[2]])}
  for(let i=1;i<4;i++){s.line(...top,...M[i],W.mari[0]);s.line(...M[i],...E[i],W.mari[0])}for(const e of E)s.ell(...e,1,1,W.gold);s.cap(...q(25),...q(29),1.6,.6,W.gold);return q(25)},
 quill(s,h,a,t){const q=NQ(h,a),b=l=>-Math.pow((l+2)/30,2)*6+Math.sin(t*2)*Math.max(0,l)/28,S=l=>q(l,b(l));
  const up=[[3,1.2],[6,4.5],[11,6.4],[12,4.4],[17,7],[22,6],[27,3.4],[33,-1]],dn=[[30,-3.4],[25,-4.6],[20,-5],[19,-3],[14,-4.6],[8,-3.4],[3,-1.2]];
  s.poly([...up,...dn].map(([l,o])=>q(l,b(l)+o)),W.plume);for(let l=6;l<29;l+=3){s.line(...S(l),...q(l+3,b(l)+4),W.plume[0]);s.line(...S(l),...q(l+3,b(l)-3),W.plume[0])}
  for(let l=-12;l<28;l++)s.line(...S(l),...S(l+1),l<3?W.crm[1]:W.crm[2],l<3?2:1);s.cap(...q(2,-1.6+b(2)),...q(2,1.6+b(2)),1.2,1.2,W.gold);
  s.poly([q(-11,-1.8),q(-11,1.8),q(-15,1.6),q(-20,0),q(-15,-1.6)],W.gold);s.line(...q(-13),...q(-19),W.ink[0]);
  const nb=q(-20);for(let i=0;i<22;i++){const k=i/22,x=nb[0]-k*17,y=nb[1]-2-k*7+Math.sin(k*15-t*3)*2.4*(1-k*.4);if(k<.94)s.px(x,y,W.script[i%4?0:1])}return S(30)},
 /* ---- Lanterns (s,centre,t,hand or null) ---- */
 home(s,o,t){const x=Math.round(o[0]),y=Math.round(o[1]);s.line(x-2,y-11,x-2,y-13,W.gold[1]);s.line(x+2,y-11,x+2,y-13,W.gold[1]);s.line(x-1,y-14,x+1,y-14,W.gold[2]);
  /* walls that are all window */for(let v=-2;v<8;v++)for(let u=-6;u<=6;u++){const d=Math.hypot(u,v-3);s.px(x+u,y+v,W.fire[d<3.4?2:d<6?1:0])}
  /* somebody walks past inside now and then */const k=(t*.33)%1,m=Math.round(-6+k*13);for(const[u,v]of[[0,1],[0,2],[-1,3],[0,3],[1,3],[-1,4],[0,4],[1,4],[-1,5],[0,5],[1,5],[-1,6],[1,6],[0,6]])if(Math.abs(m+u)<6)s.px(x+m+u,y+v,W.wood[0]);
  for(const u of[-6,0,6])s.line(x+u,y-2,x+u,y+7,W.bone[u>0?2:1]);s.line(x-6,y+2,x+6,y+2,W.bone[1]);s.cap(x-6.5,y+8.6,x+6.5,y+8.6,1.3,1.3,W.bone);
  s.poly([[x,y-12],[x+10,y-2],[x-10,y-2]],W.blue);s.line(x-10,y-2,x+10,y-2,W.blue[2]);s.line(x-4,y-6,x+4,y-6,W.blue[0]);s.ell(x,y-6,1.5,1.5,[W.fire[2],W.fire[2],WHITE])},
 moon(s,o,t){const x=o[0]-1,y=o[1];s.line(x,y-12,x,y-9,W.gold[1]);s.ell(x,y-13,1.5,1.5,W.gold);
  for(let v=-10;v<=10;v++)for(let u=-10;u<=10;u++){if(u*u+v*v>92||(u-4.4)**2+(v+1)**2<50)continue;const e=(u-4.4)**2+(v+1)**2<64;s.px(x+u,y+v,e?W.moon[2]:u<-6.4||v>6.6?W.moon[0]:W.moon[1])}
  const c=[x+4.4+Math.sin(t*2)*1.1,y+1.5],r=4.6+Math.sin(t*3)*.5;s.line(x+3,y-8,c[0],c[1]-4,W.gold[1]);s.poly([[c[0],c[1]-r],[c[0]+1.5,c[1]-1.5],[c[0]+r,c[1]],[c[0]+1.5,c[1]+1.5],[c[0],c[1]+r],[c[0]-1.5,c[1]+1.5],[c[0]-r,c[1]],[c[0]-1.5,c[1]-1.5]],[W.thread[1],W.thread[2],WHITE]);s.px(...c,WHITE)},
 /* ---- Polearms (s,hand,angle,t) ---- */
 overdue(s,h,a,t){const q=NQ(h,a),b=l=>Math.sin((l+24)/62*6.28)*2.2;for(let l=-26;l<34;l++){s.line(...q(l,b(l)),...q(l+1,b(l+1)),W.bone[l%6?1:2],2)}for(let l=-24;l<30;l+=6)s.ell(...q(l,b(l)),1.8,1.8,W.bone);s.cap(...q(-6,b(-6)),...q(-6,b(-6)-4),1.1,1.1,W.bone);
  const c=[];for(let i=0;i<=12;i++){const k=i/12;c.push([35-k*k*17+Math.sin(k*3.14)*4,-1-k*31])}const inr=[];for(let i=11;i>=0;i--){const k=i/12;inr.push([35-k*k*17+Math.sin(k*3.14)*4-7.4*Math.sin((1-k)*2.2+.35),-1-k*31])}
  s.poly([...c,...inr].map(p=>q(...p)),W.moon);for(let i=0;i<11;i++)s.line(...q(...inr[i]),...q(...inr[i+1]),W.crack[1]);for(let i=1;i<10;i++)s.line(...q(c[i][0]-1.4,c[i][1]),...q(c[i+1][0]-1.4,c[i+1][1]),W.moon[0]);
  s.cap(...q(31,-2.6),...q(35,2.6),2.2,2.2,W.gold);s.ell(...q(33,0),1.4,1.4,W.crack);const g=q(29,3);s.line(...g,g[0]-1,g[1]+4,W.crm[0]);s.poly([[g[0]-4,g[1]+4],[g[0]+2,g[1]+4],[g[0]+2+Math.sin(t*3),g[1]+12],[g[0]-4+Math.sin(t*3),g[1]+12]],W.crm);s.line(g[0]-2,g[1]+7,g[0]+1,g[1]+7,W.paper[1]);s.line(g[0]-2,g[1]+9,g[0]+1,g[1]+9,W.paper[1]);return q(26,-28)},
 rounds(s,h,a,t){const q=NQ(h,a);s.line(...q(-27),...q(26),W.wood[2],2);s.line(...q(-27,-1),...q(26,-1),W.wood[1]);s.cap(...q(-28),...q(-26),1.7,1.7,W.gold);for(const l of[-12,-2,12])s.cap(...q(l,-1.2),...q(l,1.2),1.2,1.2,W.gold);
  /* a long crook, and the spur a lamplighter turns the gas with, sharpened */let e;for(let i=0;i<=40;i++){const g=i/40*3.5,r=11;e=q(27+Math.sin(g)*r,-r+Math.cos(g)*r);const w=2.1-i*.02;s.ell(...e,w,w,W.iron)}
  s.poly([q(20,1),q(27,1),q(33,9),q(25,6)],W.ram);s.poly([q(33,-4),q(37,-8),q(46,-4),q(38,-3)],W.ram);s.cap(...q(25,-1.6),...q(25,1.8),2,2,W.gold);
  const c=[e[0]+Math.sin(t*2)*1.4,e[1]+9];s.line(...e,c[0],c[1]-4,W.gold[1]);s.poly([[c[0]-4,c[1]-3],[c[0],c[1]-7],[c[0]+4,c[1]-3]],W.gold);s.ell(c[0],c[1]+1,3.6,4,[W.fire[0],W.fire[1],W.fire[2]]);s.ell(c[0],c[1]+1.6,1.7,2+Math.sin(t*10)*.4,[W.fire[2],WHITE,WHITE]);s.line(c[0]-4,c[1]-2,c[0]-4,c[1]+4,W.iron[1]);s.line(c[0]+4,c[1]-2,c[0]+4,c[1]+4,W.iron[2]);s.cap(c[0]-3,c[1]+5.4,c[0]+3,c[1]+5.4,1.1,1.1,W.gold);return q(27,-20)},
 quarter(s,h,a,t){const q=NQ(h,a);s.line(...q(-20),...q(16),W.blue[1],2);s.line(...q(-20,.9),...q(16,.9),W.blue[2]);
  /* counterweight: a crescent */for(let i=0;i<=24;i++){const g=-2.2+i/24*4.4;s.ell(...q(-24-Math.cos(g)*5,Math.sin(g)*5),.6+1.5*Math.cos(g/1.5),.6+1.5*Math.cos(g/1.5),W.gold)}
  for(const l of[-10,2,14])s.cap(...q(l,-1.4),...q(l,1.4),1.2,1.2,W.gold);
  for(let i=0;i<36;i++){const g=i*.1745;s.ell(...q(22+Math.cos(g)*6.2,Math.sin(g)*6.2),1.5,1.5,W.gold)}const m=t*1.5;s.line(...q(22),...q(22+Math.cos(m)*4,Math.sin(m)*4),W.crack[1]);s.ell(...q(22),1.2,1.2,W.crack);
  s.poly([q(28,-1.6),q(31,-5.4),q(35,-4.2),q(50,0),q(35,4.2),q(31,5.4),q(28,1.6)],W.gold);s.poly([q(32,-1.6),q(45,0),q(32,1.6)],W.blue);for(let i=0;i<4;i++){const g=t*.7+i*1.57;s.px(...q(22+Math.cos(g)*10,Math.sin(g)*10),W.thread[2])}return q(49)}};
/* a plain stand-in, because no hero uses polearms yet */
const DM=R('#4a3f52','#6d6076','#978a9e'),DD=R('#352c3d','#51465a','#756a80');
/* back: slung behind the body. side: upright by the hip in one hand, foot of the pole on the ground. slash: wide grip, hands at hip and front */
function dummy(s,p,t,f){const o=[84,122],L=12,dr=Math.max(Math.cos(p.lF*.01745)+Math.cos(p.kF*.01745),Math.cos(p.lB*.01745)+Math.cos(p.kB*.01745))*L,hip=[o[0]-8,o[1]-dr],ch=pt(hip,180-p.lean,14+Math.sin(t*2)*.5),nk=pt(ch,180-p.lean,3),hd=pt(nk,180-p.lean-p.hd,6);
 const leg=(a,k,m)=>{const n=pt(hip,a,L),b=pt(n,k,L);s.cap(...hip,...n,3.4,2.7,m);s.cap(...n,...b,2.6,1.9,m);s.cap(b[0],b[1]+.4,b[0]+4,b[1]+1,1.7,1.2,m)},arm=(a,e,m)=>{const n=pt(ch,a,8),h=pt(n,e,8);s.cap(...ch,...n,2.9,2.4,m);s.cap(...n,...h,2.4,2.1,m);s.ell(...h,2.1,2.1,m);return h};
 const eF=pt(ch,p.aF,8),hF=pt(eF,p.eF,8);
 if(p.at==='back')f(s,pt(ch,p.w+180,3),p.w,t);
 if(p.at==='slash'){const hB=pt(hF,p.w,p.g),d=Math.hypot(hB[0]-ch[0],hB[1]-ch[1]),hk=pt([(hB[0]+ch[0])/2,(hB[1]+ch[1])/2],250,Math.sqrt(Math.max(0,81-d*d/4)));leg(p.lB,p.kB,DD);leg(p.lF,p.kF,DM);s.cap(...hip,...ch,3.8,5.2,DM);s.cap(...ch,...nk,2,2,DD);s.ell(...hd,4.8,5.4,DM);f(s,hF,p.w,t);s.cap(...ch,...hk,2.7,2.3,DM);s.cap(...hk,...hB,2.3,2,DM);s.ell(...hB,2.1,2.1,DM);arm(p.aF,p.eF,DD);return}
 arm(p.aB,p.eB,DD);leg(p.lB,p.kB,DD);leg(p.lF,p.kF,DM);s.cap(...hip,...ch,3.8,5.2,DM);s.cap(...ch,...nk,2,2,DD);s.ell(...hd,4.8,5.4,DM);
 if(p.at==='side')f(s,hF,p.w,t);else s.line(ch[0]-5,ch[1]+7,ch[0]+4,ch[1]-3,W.wood[1],2);arm(p.aF,p.eF,DM)}
const DP={side:{at:'side',lean:1,aF:-58,eF:-22,aB:22,eB:34,lF:14,kF:0,lB:-12,kB:-18,w:186,hd:0},back:{at:'back',lean:3,aF:-14,eF:16,aB:24,eB:44,lF:16,kF:0,lB:-18,kB:-26,w:214,hd:0},slash:{at:'slash',lean:20,aF:72,eF:92,lF:46,kF:2,lB:-38,kB:-54,w:104,g:-19,hd:0}};
const SET12=[
 ['Blades',['vesper','fathom'],[['loose','Loose Ends'],['broken','Clean Break']]],
 ['Gauntlets',['bastion','maul'],[['stove','Pilot Light'],['knock','Knock First']]],
 ['Staves',['hex','ode'],[['parasol','Fair Weather'],['quill','Dear Nobody']]],
 ['Lanterns',['tallow','vigil'],[['home',"Someone's Home"],['moon','Past Bedtime']]],
 ['Polearms',[null],[['overdue','Overdue'],['rounds','Last Rounds'],['quarter','Quarter To']]]];
/* a hero holding a new weapon: swaps the drawing in, draws, swaps it back */
function holdNew(id,w,pose,t){const f=NEW[w],s=new Spr(id?140:170,id?110:140);if(!id){dummy(s,DP[pose],t,f);s.done();return s.c}
 const old=[WEAP[id],claw,lantern,gear[id]];gear[id]=1;
 if(id==='maul')claw=(S,e,h,a,T,fr)=>f(S,e,h,a,T,fr);else if(id==='vigil')lantern=(S,o,T)=>f(S,o,T);
 else if(id==='tallow'){const g=(S,h,a,T)=>{const n=pt(h,a,13);for(let i=0;i<2;i++)s.ell(...pt(h,a,i*1.4),1,1,i%2?C.iron:C.brass);f(S,n,T);return n};WEAP.tallow=[g,g]}else WEAP[id]=[f,f];
 HERO[id](s,POSE[id][pose],t);[WEAP[id],claw,lantern,gear[id]]=old;s.done();return s.c}
function soloNew(kind,w,t){const f=NEW[w],P=kind==='Polearms',s=new Spr(P?84:54,P?84:54);if(kind==='Lanterns')f(s,[27,27],t);else if(kind==='Gauntlets')f(s,pt([24,30],310,12),[24,30],130,t,1);else if(P)f(s,w==='rounds'?[30,52]:[36,48],w==='quarter'?140:160,t);else f(s,kind==='Blades'?[13,40]:w==='quill'?[22,33]:[20,35],135,t);s.done();return s.c}
Object.assign(window,{SET12,holdNew,soloNew});
})();
