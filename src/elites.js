/* ---------- the second elite for each elite level: drawings, poses, numbers, plans and moves. Everyone faces left, F(x right, y up) as in foes.js ---------- */
const E2={brick:R('#4a1d24','#8a3d34','#c9704c'),soot:R('#1d1722','#393040','#64576a'),apron:R('#3a2226','#6a4236','#9c6a4c'),melt:R('#ff7a45','#ffc93c','#fffbe6'),
 plum:R('#1a1430','#33285a','#5f5090'),gold:R('#9c5a22','#e8a838','#ffe69a'),face:R('#d9c3a8','#fff3dc','#ffffff'),
 slug:R('#16343a','#2c5f5a','#5fa286'),belly:R('#5d7a52','#a8bd74','#e6efae'),orch:R('#c98aa8','#f6dce4','#ffffff'),throat:R('#8a1f5e','#d83f8c','#ff9ac4'),stem:R('#2a5a3a','#6ea85a','#cfe88c')};
const dir=(a,b)=>Math.atan2(b[0]-a[0],b[1]-a[1])*57.2958;
Object.assign(FDRAW,{
 /* The Bellfounder: cast every bell in the tower, and never let the furnace go out. open: furnace door and heat, arm/ax/an the ladle */
 founder(s,p,t,f){const br=Math.sin(t*1.5)*.8,x=OX+8+p.dx,d=p.sq*22,F=frameAt(x,OY-p.y,p.lean),heat=p.eye>.2?1:0,hm=heat?E2.melt:E2.soot,fl=Math.sin(t*9)*.6;
  /* chimneys growing out of its back */
  for(const[u,h,r,q]of[[24,92,4.6,8],[14,101,5.4,2]]){const T=F(u+q,h-d+br);s.cap(...F(u,54-d),...T,r+1.2,r,E2.brick);s.cap(...F(u+q-r-1,h-d+br),...F(u+q+r+1,h-d+br),2,2,E2.soot);for(const v of[66,76,86])if(v<h-6)s.line(...F(u+q*(v-54)/44-r,v-d),...F(u+q*(v-54)/44+r,v-d),E2.brick[0]);if(heat){s.ell(T[0],T[1]-2,r-1.6,1.6,E2.melt);for(let i=0;i<3;i++){const k=(t*.7+i*.33+u)%1;s.ell(T[0]+k*9+Math.sin(t*3+i)*2,T[1]-5-k*15,2.6*(1-k)+.4,2.6*(1-k)+.4,k<.4?C.hot:E2.soot)}}}
  /* far arm: tongs with a bell still glowing in them */
  {const e=F(31,44-d+p.open*8),h=F(37+p.open*3,33-d*.6+p.open*22);s.cap(...F(17,56-d),...e,7,6,E2.soot);s.cap(...e,...h,6,5.4,E2.soot);s.ell(...h,5,5,C.iron);const b=frameAt(h[0]+3,h[1]+8,-8+Math.sin(t*2)*4);s.line(...h,...b(-3,0),C.iron[2],2);s.line(...h,...b(4,0),C.iron[2],2);const m=heat?R('#c9342f','#ff7a45','#ffe9a6'):C.bell.slice(1,4);s.poly([b(-3,0),b(4,0),b(6,-7),b(9,-12),b(-9,-12),b(-6,-7)],m);s.line(...b(-9,-12),...b(9,-12),m[2])}
  /* legs like anvils */
  for(const[u,v]of[[13,16],[-11,-13]]){s.cap(...F(u,18-d*.5),...F(v,6),7.4,6.4,E2.soot);s.poly([[F(v,0)[0]-11,OY-p.y+1],[F(v,0)[0]+8,OY-p.y+1],[F(v,0)[0]+7,OY-p.y-6],[F(v,0)[0]-6,OY-p.y-7]],C.iron);s.line(F(v,0)[0]-10,OY-p.y-1,F(v,0)[0]+7,OY-p.y-1,C.iron[2])}
  /* the body is the kiln: brick, iron hoops, a grate */
  s.poly([F(-24,16-d*.5),F(24,16-d*.5),F(30,30-d*.7),F(29,48-d+br),F(20,62-d+br),F(-15,63-d+br),F(-27,49-d+br),F(-30,30-d*.7)],E2.brick);
  for(let r=0;r<6;r++){const v=21+r*7-d*(.5+r*.08)+br*.4;for(let u=-26+(r&1?4:0);u<27;u+=9)if(Math.abs(u)<27-(r>4?8:0)){s.line(...F(u,v),...F(u,v+5),E2.brick[0]);if((u*7+r*5)%4>1)s.line(...F(u+2,v+4),...F(u+6,v+4),E2.brick[2])}s.line(...F(-26+(r>4?6:0),v-1),...F(27-(r>4?5:0),v-1),E2.brick[0])}
  for(const[a,v]of[[27,19],[30,46]]){s.line(...F(-a,v-d*.7),...F(a,v-d*.7),C.iron[0],3);s.line(...F(-a,v+1-d*.7),...F(a,v+1-d*.7),C.iron[2]);for(let u=-a+5;u<a;u+=9)s.px(...F(u,v-.4-d*.7),C.brass[2])}
  /* furnace mouth */
  const g=F(-8,32-d*.7),o=1+p.open*.28;s.ell(...g,15*o,13*o,C.iron);s.ell(...g,12.4*o,10.6*o,[INK,INK,INK]);if(heat){s.ell(g[0],g[1]+1,11*o,9.4*o,C.hot);s.ell(g[0],g[1]+3,8.4*o,6.2*o+fl,F1(E2.melt[1]));s.ell(g[0],g[1]+5,5.6*o,3.4*o+fl,F1(E2.melt[2]));for(let i=0;i<4;i++){const k=(t*1.6+i*.27)%1;s.px(g[0]-7+i*5,g[1]+3-k*13,E2.melt[2])}}
  for(const u of[-7,-1,5])s.line(g[0]+u*o,g[1]-10*o,g[0]+u*o,g[1]+10*o,C.iron[p.open>.5?1:0],2);
  /* cracks where the heat gets out */
  if(heat)for(const c of[[[12,56],[16,50],[13,44],[19,38]],[[-22,56],[-18,52],[-20,47]],[[16,50],[22,49]]])for(let i=1;i<c.length;i++)s.line(...F(c[i-1][0],c[i-1][1]-d),...F(c[i][0],c[i][1]-d),C.hot[Math.sin(t*5+i)>0?2:1]);
  /* apron over one hip, shoulders of iron */
  s.poly([F(8,24-d*.6),F(27,26-d*.6),F(29,12),F(24,7),F(18,11),F(12,6)],E2.apron);s.line(...F(18,10),...F(17,24-d*.6),E2.apron[0]);s.line(...F(8,24-d*.6),...F(27,26-d*.6),C.brass[1],2);
  s.ell(...F(19,58-d+br),9.5,8,C.iron);
  /* head: a pouring hood with one slit, sunk between the shoulders */
  const H=frameAt(...F(-6,61-d+br),p.lean*.4+p.hd);s.poly([H(-11,0),H(11,0),H(10,13),H(6,20),H(-5,20),H(-11,13)],C.iron);s.poly([H(-14,8),H(-11,14),H(-3,14),H(-3,-3),H(-11,-3)],E2.soot);s.line(...H(-12,14),...H(10,14),C.brass[1],2);s.line(...H(-14,6),...H(-4,6),INK,4);if(p.eye>.2){const m=gl(f,E2.melt);s.line(...H(-13,5),...H(-5,5),m[1],2);s.line(...H(-12,5),...H(-9,5),m[2],2)}for(const v of[10,0])s.px(...H(-4,v),C.brass[2]);s.line(...H(4,17),...H(7,9),C.iron[2],1);
  for(const[a,b]of[[-3,24],[1,26],[5,23]])if(heat)s.cap(...H(a,19),...H(a-1+Math.sin(t*7+a)*1.5,b+fl*2),2.2,.6,C.hot);
  /* near arm and the ladle */
  const h1=F(-31+p.ax,34+p.arm*.5-d*.7),e1=F(-31+p.ax*.4,45-d+p.arm*.18),an=p.an-90,b0=pt(h1,an,33),b1=pt(h1,an+180,20);
  s.line(...b1,...b0,C.iron[0],3);s.line(b1[0],b1[1],b0[0],b0[1],C.iron[2],1);s.ell(...b1,2.6,2.6,C.brass);
  s.cap(...F(-19,57-d+br),...e1,8.4,7.4,E2.soot);s.cap(...e1,...h1,7.6,6.4,E2.soot);s.line(e1[0]-6,e1[1]-1,e1[0]+4,e1[1]+4,C.brass[1],2);s.ell(...h1,6,5.6,C.iron);for(const k of[-3,0,3])s.px(h1[0]-5,h1[1]+k,C.iron[2]);s.ell(...F(-20,58-d+br),10,8.4,C.iron);s.ell(...F(-21,60-d+br),2,2,C.brass);
  const tilt=p.open>.8?38:0,B2=frameAt(...b0,tilt);s.poly([B2(-11,4),B2(11,4),B2(8,-7),B2(3,-10),B2(-4,-10),B2(-9,-7)],C.iron);s.line(...B2(-11,4),...B2(11,4),C.iron[2],2);if(heat){const lm=f.glint?gl(f,E2.melt):E2.melt;s.ell(...B2(0,4.5),9,2.6,lm);if(p.open>.8){const q=B2(-11,3);for(let i=0;i<22;i++){const y=q[1]+i*2;if(y<OY)s.ell(q[0]-i*.35,y,2.6-(i%3)*.4,1.6,i%4?E2.melt:C.hot)}s.ell(q[0]-8,OY,17,3.4,C.hot);s.ell(q[0]-8,OY,12,2,E2.melt)}else for(let i=0;i<2;i++){const k=(t*1.1+i*.5)%1;s.px(b0[0]-7+i*12,b0[1]+4+k*k*24,C.hot[1])}}
  return{tip:b0,hand:h1}},
 /* The Clockwinder: wound the tower clock every evening until the clock wound it. ax/arm near blade, an its angle, open: the case is open and the works show */
 winder(s,p,t,f){const tick=Math.floor(t*2),snap=Math.min(1,(t*2%1)*6),br=Math.sin(t*1.6)*.7,x=OX+4+p.dx,d=p.sq*30,F=frameAt(x,OY-p.y,p.lean),sw=Math.sin(t*1.5)*2,on=p.eye>.2;
  /* the key in its back, turning a notch at a time */
  {const k0=F(9,62-d),k1=F(27,65-d),ka=(tick+snap)*30,w=Math.abs(Math.cos(ka*.01745))*.7+.3;s.cap(...k0,...k1,2.2,2.2,C.brass);const K=frameAt(...k1,p.lean);for(const g of[1,-1]){s.ell(...K(6,g*11*w),8,9*w+1,E2.gold);s.ell(...K(6,g*11*w),4,4.6*w+.5,[INK,INK,INK])}s.cap(...K(2,-7*w),...K(2,7*w),3,3,E2.gold);s.ell(...K(2,0),3.4,3.4,C.brass)}
  /* a blade is a clock hand: long shaft, open spade, needle point */
  const blade=(h,a,l,big)=>{const m=f.glint?gl(f,C.steel):big?E2.gold:C.steel,q=pt(h,a,l*.52),e=pt(h,a,l),z=big?6.6:4;s.cap(...pt(h,a+180,9),...h,2.2,1.6,C.brass);s.ell(...pt(h,a+180,10),2.6,2.6,E2.gold);s.cap(...h,...q,1.5,1.5,m);s.poly([pt(q,a+180,2),pt(pt(q,a,l*.13),a+90,z),pt(q,a,l*.3),pt(pt(q,a,l*.13),a-90,z)],m);if(big)s.poly([pt(q,a,3),pt(pt(q,a,l*.13),a+90,z-3.4),pt(q,a,l*.22),pt(pt(q,a,l*.13),a-90,z-3.4)],[INK,INK,INK]);s.poly([pt(pt(q,a,l*.22),a+90,2.6),e,pt(pt(q,a,l*.22),a-90,2.6)],m);s.line(...pt(q,a,l*.28),...e,m[2]);return e};
  /* far arm and the minute hand */
  const h2=F(20-p.ax*.3,Math.max(26,40-d+p.arm*.3)),e2=F(17,54-d);blade(h2,p.open>.6?160:28+p.an*.12,48,0);s.cap(...F(9,72-d),...e2,4,3.4,E2.plum);s.cap(...e2,...h2,3.4,2.6,E2.plum);s.ell(...h2,2.6,2.6,C.pale);
  /* legs: thin, heeled */
  for(const[a,b]of[[4,8],[-4,-7]]){s.cap(...F(a,36-d*.6),...F(b*.8,17-d*.2),3,2.2,E2.soot);s.cap(...F(b*.8,17-d*.2),...F(b,2),2.2,1.7,E2.soot);s.poly([F(b+2,0),F(b+1,4),F(b-3,4),F(b-9,0)],C.brass)}
  /* coat with long split tails */
  s.poly([F(-7,48-d),F(9,48-d),F(18+sw*.4,24-d*.4),F(29+sw,3),F(19+sw*.7,8),F(14+sw*.5,2),F(8,20),F(1,32-d*.6),F(-6,20),F(-14-sw*.4,4),F(-17-sw*.4,12),F(-12,30-d*.5)],E2.plum);s.line(...F(9,46-d),...F(25+sw,7),E2.gold[1]);s.line(...F(-8,46-d),...F(-15-sw*.4,9),E2.gold[1]);
  s.poly([F(-12,76-d+br),F(13,77-d+br),F(12,60-d),F(9,46-d),F(-8,46-d),F(-12,60-d)],E2.plum);
  /* the case in its chest: a pendulum behind glass */
  const c0=F(-2,61-d),cw=6.5+p.open*2;s.poly([F(-2-cw,73-d),F(-2+cw,73-d),F(-2+cw,49-d),F(-2,45-d),F(-2-cw,49-d)],E2.gold);s.poly([F(-cw,71-d),F(-4+cw,71-d),F(-4+cw,50-d),F(-2,47-d),F(-cw,50-d)],F1(hex('#120c1c')));const pa=Math.sin(t*3.14)*24*(on?1:0),pv=F(-2,70-d),pb=pt(pv,pa+p.lean,15);s.line(...pv,...pb,E2.gold[1]);s.ell(...pb,3.4,3.4,on?C.hot:C.brass);if(on)s.ell(pb[0]-.6,pb[1]-.6,1.4,1.4,F1(C.hot[2]));
  if(p.open>.6)for(const[u,v,r]of[[-13,66,5],[10,58,6],[-10,50,4]]){const q=F(u,v-d);for(let i=0;i<8;i++)s.ell(...pt(q,i*45+t*40*(u>0?1:-1),r),1.4,1.4,E2.gold);s.ell(...q,r-.6,r-.6,C.brass);s.ell(...q,1.4,1.4,[INK,INK,INK])}
  /* collar and cog shoulders */
  for(const[u,r]of[[12,6.4]]){const q=F(u,74-d+br);for(let i=0;i<8;i++)s.ell(...pt(q,i*45+tick*22,r),1.7,1.7,C.brass);s.ell(...q,r,r,C.brass);s.ell(...q,2,2,E2.soot)}
  s.poly([F(-9,77-d+br),F(-13,87-d+br),F(-3,80-d+br),F(6,80-d+br),F(14,88-d+br),F(11,76-d+br)],E2.plum);s.line(...F(-13,87-d+br),...F(-4,80-d+br),E2.gold[1]);s.line(...F(14,88-d+br),...F(6,80-d+br),E2.gold[1]);
  /* the face: black enamel, one second to twelve, a crown of rays */
  const hc=F(-3+p.hd*.2,91-d+br-p.hd*.3),la=p.lean*.4+p.hd;for(let i=-4;i<=4;i++){const a=180+i*24+la;shardLike(s,pt(hc,a,12),a,i%2?8:i?12:14,2.6,E2.gold)}
  s.ell(...hc,14.6,14.6,E2.gold);s.ell(...hc,12.6,12.6,F1(E2.gold[0]));s.ell(...hc,11.8,11.8,F1(hex(on?'#1a1026':'#3a3244')));const lit=on?V.sun[1]:C.ash[0];for(let i=0;i<12;i++){const a=180+i*30+la;s.line(...pt(hc,a,i%3?10:8),...pt(hc,a,10.8),lit)}
  if(on)for(const c of[[[7,9],[4,5],[6,2],[3,-2]],[[4,5],[1,6]]])for(let i=1;i<c.length;i++)s.line(hc[0]+c[i-1][0],hc[1]-c[i-1][1],hc[0]+c[i][0],hc[1]-c[i][1],C.hot[1]);
  for(const g of[-1,1]){const q=(u,v)=>pt(pt(hc,la+90*g,u),la,v),m=on?gl(f,C.hot):F1(C.ash[0]);s.poly([q(1.6,3.6),q(8,.2),q(7,4.4),q(3.4,5.4)],F1(m[1]));if(on)s.line(...q(3.4,4),...q(6.4,2.8),m[2])}
  const ha=180+la,fin=p.open>.6?t*300:0;for(const[a,l,w]of[[ha+7+fin*.2,6.4,2],[ha+3+fin,10,1]])s.line(...hc,...pt(hc,a,l),on?E2.gold[2]:C.ash[0],w);s.ell(...hc,1.8,1.8,E2.gold);
  /* near arm and the hour hand */
  const h1=F(-17+p.ax,42+p.arm*.55-d),e1=F(-17+p.ax*.4,57-d+p.arm*.16);const tp=blade(h1,-30-p.an,56,1);s.cap(...F(-9,72-d+br),...e1,4.6,3.8,E2.plum);s.cap(...e1,...h1,3.8,3.2,E2.plum);s.line(h1[0]-3,h1[1]-3,h1[0]+3,h1[1]-1,E2.gold[1],2);s.ell(...h1,3,3,C.pale);{const q=F(-11,74-d+br),r=7;for(let i=0;i<8;i++)s.ell(...pt(q,i*45-tick*22,r),1.8,1.8,C.brass);s.ell(...q,r,r,C.brass);s.ell(...q,2.2,2.2,E2.soot)}
  return{tip:tp,hand:h1}},
 /* The Vivarium: a snail that carries the first glasshouse ever built here. an 0: whole, 1: the panes are gone and the garden is out. open: hiding inside */
 vivarium(s,p,t,f){const br=Math.sin(t*1.3)*.8,x=OX+14+p.dx,F=frameAt(x,OY-p.y,p.lean*.35),k=p.an,hide=p.open,on=p.eye>.2,cr=Math.sin(t*2)*1.2,G=F1(hex('#123c38'));
  /* tail and foot, one long wave */
  const foot=[];for(let i=0;i<=20;i++){const u=lerp(-46+hide*20,58-hide*10,i/20);foot.push([u,Math.max(0,Math.sin(i*.9-t*3)*.9)])}
  s.poly([...foot.map(([u,v])=>F(u,v-.6)),F(50,6),F(42,20),F(-28+hide*10,20),F(-44+hide*20,9)],E2.slug);s.poly([...foot.map(([u,v])=>F(u,v-.6)),F(50,3.4),F(-44+hide*20,4)],E2.belly);for(let i=1;i<20;i+=2)s.line(...F(foot[i][0],foot[i][1]),...F(foot[i][0]+1,4),E2.belly[0]);
  /* the dome: stone sill, brass ribs, panes */
  const c=[12,22+br*.5],R0=34,P=(a,r=1)=>F(c[0]+Math.sin(a*.01745)*R0*r,c[1]+Math.cos(a*.01745)*R0*1.5*r+6),arc=[];for(let a=-90;a<=90;a+=9)arc.push(P(a));
  if(k<.5){s.poly(arc,G);
   /* evening inside: a low sun, a tree, ferns pressed to the glass */
   s.ell(...F(24,46+br*.5),10,10,F1(V.sun[0]));s.ell(...F(24,46+br*.5),7.6,7.6,F1(V.sun[1]));s.cap(...F(4,24),...F(2,42),2.4,1.6,V.bark);s.cap(...F(3,36),...F(12,46),1.4,1,V.bark);for(const[u,v,r]of[[1,53,10],[-8,46,7],[11,52,7],[-1,63,8],[8,61,6]])s.ell(...F(u,v+br*.5),r,r*.8,V.leaf);for(const[u,v]of[[-4,53],[5,62],[-10,47],[11,53]])s.ell(...F(u,v+br*.5),1.6,1.6,V.petal);
   for(const[u,a,l]of[[-14,205,17],[-7,170,14],[17,195,15],[27,165,17],[34,150,12],[-18,190,12]])fern(s,F(u,25),a+Math.sin(t+u)*4,l,3,5,u%2?V.leaf:R('#3f8a48','#86cf5c','#dcff9c'),a>180?14:-14)}
  else{/* outgrown: the frame bent open, the garden standing up out of it */
   s.poly([F(-20,26),F(44,26),F(38,42),F(26,50),F(8,52),F(-10,46),F(-19,38)],V.vine);s.cap(...F(12,26),...F(8,62),5,3.2,V.bark);s.cap(...F(9,50),...F(28,72),2.6,1.6,V.bark);s.cap(...F(9,54),...F(-12,74),2.6,1.6,V.bark);for(const[u,v,r]of[[6,72,11],[26,78,9],[-12,78,9],[17,82,9],[-2,84,9],[36,66,7],[-22,66,6]]){s.ell(...F(u,v+br),r,r*.8,V.leaf);for(let i=0;i<5;i++)leafAt(s,F(u-r*.6+i*r*.3,v+br+(i%2?3:-3)),i*71+u,6,2,i%2?V.leaf:R('#3f8a48','#86cf5c','#dcff9c'))}for(const[u,v]of[[0,76],[14,85],[28,80],[-14,80],[35,68],[8,68]])bloom(s,F(u,v+br),3.6,V.petal,5,u*9);for(const[u,a,l]of[[-16,215,24],[-8,190,20],[24,165,22],[36,145,24],[42,120,20]])fern(s,F(u,26),a+Math.sin(t*1.6+u)*6,l,4,6,V.leaf,a>180?20:-20);s.ell(...F(12,40),6,6,V.sun)}
  const ribs=k<.5?[-90,-54,-18,18,54,90]:[-90,-54,54,90];for(const a of ribs)for(let i=0;i<9;i++){const w=a/90,q=i/9,q2=(i+1)/9,Q=z=>k<.5?F(c[0]+R0*Math.sin(w*1.571)*Math.cos(z*1.571),c[1]+6+R0*1.5*Math.sin(z*1.571)):F(c[0]+R0*Math.sin(w*1.571)*(1+z*.35),c[1]+6+R0*.95*z+(i%2));s.line(...Q(q),...Q(q2),C.brass[w>0?1:2],Math.abs(a)===90?2:1)}
  if(k<.5){for(const z of[.38,.72]){const w=R0*Math.cos(z*1.571),y=c[1]+6+R0*1.5*Math.sin(z*1.571);s.line(...F(c[0]-w,y),...F(c[0]+w,y),C.brass[1])}
   for(const[a,b,e,g]of[[-13,54,-8,60],[-16,48,-6,60],[28,33,34,40],[31,32,35,37]])s.line(...F(a,b),...F(e,g),V.glass[2]);for(let i=0;i<arc.length-1;i++)s.line(...arc[i],...arc[i+1],C.brass[i<8?1:2],2);
   const cq=P(0);for(const g of[-1,1])s.line(cq[0]+g*7,cq[1]+3,cq[0]+g*6,cq[1]-6,C.brass[g>0?2:1]);s.poly([[cq[0]-7,cq[1]+2],[cq[0]+7,cq[1]+2],[cq[0]+6,cq[1]-6],[cq[0]-6,cq[1]-6]],F1(V.glass[0]));s.line(cq[0],cq[1]+2,cq[0],cq[1]-6,C.brass[1]);s.poly([[cq[0]-9,cq[1]-6],[cq[0]+9,cq[1]-6],[cq[0],cq[1]-13]],C.brass);const tp=[cq[0],cq[1]-10];s.cap(...tp,tp[0],tp[1]-5,2.6,1.6,C.brass);s.ell(tp[0],tp[1]-7,2.8,2.8,E2.gold);s.line(tp[0],tp[1]-9,tp[0],tp[1]-14,E2.gold[1]);s.ell(tp[0]-1,tp[1]-14,1.4,1.4,E2.gold)}
  else for(const[u,v,a]of[[-21,38,20],[45,42,-24],[-14,52,-10],[38,54,30]]){const q=F(u,v);s.poly([q,pt(q,a+180,9),pt(q,a+120,6)],[V.glass[0],V.glass[1],V.glass[2]])}
  s.poly([F(-25,20),F(49,20),F(47,28),F(-23,28)],R('#5a5a4c','#a3a084','#e4e0bc'));s.line(...F(-24,21),...F(48,21),hex('#5a5a4c'));for(let u=-16;u<46;u+=10)s.line(...F(u,21),...F(u,27),hex('#5a5a4c'));for(const[u,l]of[[-18,9],[-4,12],[20,8],[34,13],[42,7]]){const q=F(u,20);vine(s,curve(q,[q[0]-2,q[1]+l*.5],[q[0]+Math.sin(t*1.7+u)*2,q[1]+l],4),1.6,.8,V.vine,2,t)}
  /* a door in front: the head comes out of it, or it shuts */
  const dr=F(-19,24);s.ell(dr[0],dr[1]-3,9,11,C.brass);s.ell(dr[0]-1,dr[1]-3,7,9,[INK,INK,INK]);
  if(hide<.6){const hx=F(-47+p.ax+cr*.4,41+p.arm*.5+p.hd*-.2),n0=F(-21,14),N1=curve(n0,F(-46+p.ax*.4,10),hx,12);vine(s,N1,10.5,6.6,E2.slug);for(let i=1;i<12;i++){const q=N1[i];if(i%3===1&&i>2)s.ell(q[0]+1.5,q[1],1.7,1.4,on?V.water:E2.slug);if(i%2)s.line(q[0]-6,q[1]+3,q[0]-1,q[1]+5,E2.belly[1])}
   const H=frameAt(...hx,p.lean*.4+p.hd);s.ell(...H(-3,0),9.4,7.6,E2.slug);s.ell(...H(-9,-3),4.6,4,E2.belly);s.line(...H(-13,-3),...H(-6,-5),INK);for(const[u,v]of[[-10,-8],[-6,-9]])s.cap(...H(u,v+2),...H(u-3,v-3),1.4,1,E2.slug);
   /* eyes on stalks: two little lamps */
   for(const[u,a,l]of[[1,166,19],[-4,204,20]]){const q=H(u,5),e=pt(q,a-p.hd-p.lean*.4+Math.sin(t*1.8+u)*5,l*(on?1:.45));s.cap(...q,...e,2.2,1.4,E2.slug);s.ell(...e,4.4,4.4,C.brass);s.ell(...e,3.2,3.2,on?gl(f,V.sun):F1(INK));if(on){s.ell(e[0]-1.2,e[1]+.6,1,1.7,F1(INK));s.line(e[0]-4,e[1]-3,e[0]+3,e[1]-1.6,C.brass[0],2)}}
   leafAt(s,H(3,5),110,9,3);bloom(s,H(3,6),3,V.petal,5);return{tip:H(-12,0),hand:hx}}
  s.poly([[dr[0]-7,dr[1]-9],[dr[0]+5,dr[1]-9],[dr[0]+5,dr[1]+6],[dr[0]-7,dr[1]+6]],V.bark);s.line(dr[0]-1,dr[1]-9,dr[0]-1,dr[1]+6,V.bark[0]);for(const g of[-4,2])if(on)s.ell(dr[0]+g,dr[1]-3,1.6,1.8,gl(f,V.sun));return{tip:dr,hand:dr}},
 /* The Orchid: a mantis that posed among the flowers until it became the best one. ax/arm near blade reach, an blade unfolded 0..1, open: petals flared */
 orchid(s,p,t,f){const br=Math.sin(t*1.5)*.9,x=OX+12+p.dx,d=p.sq*24,F=frameAt(x,OY-p.y,p.lean),o=p.open,on=p.eye>.2,sw=Math.sin(t*1.3)*3;
  /* a petal with a coloured throat and veins */
  const pet=(q,a,l,w,m=E2.orch)=>{const L=[],K=[];for(let i=0;i<=10;i++){const k=i/10,c=pt(q,a,l*k),r=w*Math.sin(Math.PI*Math.pow(k,.7));L.push(pt(c,a+90,r));K.unshift(pt(c,a-90,r))}s.poly([...L,...K],m);for(const g of[-26,0,26])s.line(...pt(q,a,2),...pt(q,a+g*.5,l*.62),E2.throat[1]);s.line(...pt(q,a,l*.3),...pt(q,a,l*.85),m[2]);for(let i=1;i<10;i++)s.px(...K[i],E2.throat[2])};
  /* back petals: the flower everyone looks at */
  const bc=F(17,42-d+br);for(const[a,l,w]of[[118,38,10],[176,43,12],[147,47,13]])pet(bc,a-p.lean+sw*.5+(o*(a-147)*.4),l*(1+o*.16),w*(1+o*.12));
  /* walking legs, each with a petal for a thigh */
  const leg=(u,kx,ky,fx,far)=>{const h=F(u,30-d*.7),kn=F(kx,ky-d*.5),ft=[x+fx,OY-p.y];s.cap(...h,...kn,2.2,1.5,far?E2.stem:E2.orch);s.cap(...kn,...ft,1.5,1,far?E2.stem:E2.throat);const m=mid2(h,kn,.55);if(!far)pet(m,dir(h,kn)+68,15,6);s.ell(...kn,1.8,1.8,E2.throat);s.line(...ft,ft[0]-5,ft[1]+1,E2.throat[0])};
  leg(12,27,35,38,1);leg(-2,-11,31,-22,1);
  /* abdomen curled up like a bud */
  const ab=curve(F(5,29-d),F(36,18-d),F(41,45-d+sw*.4),10);vine(s,ab,7.4,3.4,E2.orch);for(let i=2;i<10;i++)s.line(ab[i][0]-5+i*.2,ab[i][1]+3,ab[i][0]+3,ab[i][1]-3,E2.throat[2]);for(const a of[150,195,120])leafAt(s,ab[10],a+sw,9,2.6,E2.stem);
  leg(9,34,30,49,0);leg(0,-4,26,-12,0);
  /* thorax, long and upright */
  const th=F(-9+p.hd*.1,64-d+br);vine(s,curve(F(6,30-d),F(3,54-d),th,10),6.4,4,E2.orch);for(let i=0;i<4;i++)s.line(...F(1-i*3.4,42+i*7-d),...F(6-i*3.4,43+i*7-d),E2.throat[1]);
  s.ell(...F(4,36-d),5,5,E2.throat);s.ell(...F(3,37-d),2.4,2.4,V.sun);
  /* a ruff of petals round the neck */
  for(const[a,l]of[[118,24],[88,19],[232,20]])pet(pt(th,0,3),a-p.lean+sw*.6+(a>180?o*14:-o*14),l*(1+o*.2),6.4);
  /* killing arm: upper arm, forearm at ay, then a blade at an, dark so it reads against the petals */
  const claw=(S,ax,ay,da,far)=>{const h0=F(S[0]+5,S[1]-d),e=F(S[0]+ax,S[1]+ay-d),m=far?R('#a56a8a','#d8aec4','#f6dce4'):E2.orch,k=pt(e,p.ay-p.lean*.5+da,20);s.cap(...h0,...e,3,2.6,m);pet(e,p.ay-150,13,5,m);s.cap(...e,...k,4,2.8,m);for(let i=1;i<5;i++){const q=mid2(e,k,i/5);s.line(...q,...pt(q,p.ay-60,3.6),E2.throat[1])}
   const ta=p.an-p.lean*.5+da,bm=f.glint?gl(f,C.steel):far?R('#4a1040','#7a1c5a','#c23a88'):R('#6a1650','#b8286f','#ff9ac4'),L=38,A=[],B0=[];for(let i=0;i<=12;i++){const z=i/12,c=pt(pt(k,ta,L*z),ta-90,-Math.sin(z*2.7)*L*.24),w=5.6*(1-z**1.7);A.push(pt(c,ta+90,w*.6));B0.unshift(pt(c,ta-90,w*.8))}s.poly([...A,...B0],F1(bm[1]));for(let i=1;i<12;i++){s.line(...A[i-1],...A[i],bm[2]);s.line(...B0[i],...B0[i+1],bm[0]);if(i%2&&i<9)s.line(...A[i],...pt(A[i],ta+70,2.4),bm[2])}s.ell(...k,3.2,3.2,E2.gold);return A[11]};
  claw([-6,55],-8+p.ax,-6+p.arm,14,1);
  /* head: a heart of a face, two huge eyes */
  const H=frameAt(...F(-13+p.hd*.1,73-d+br),p.lean*.4+p.hd);for(const[a,l]of[[196,24],[158,30]]){const q=H(a>190?-3:3,7),c=curve(q,pt(q,a,l*.7),pt(pt(q,a,l),a-80,12),8);for(let i=1;i<9;i++)s.line(...c[i-1],...c[i],E2.throat[1]);s.ell(...c[8],1.6,1.6,V.sun)}
  s.poly([H(-9,8),H(-3,6),H(3,6),H(9,8),H(8,1),H(1,-10),H(-3,-10),H(-8,0)],E2.orch);s.poly([H(-3,6),H(0,13),H(3,6)],E2.throat);for(const g of[-1,1]){const E=(z,m)=>s.poly([H(g*3-1,1-z),H(g*(8+z)-1,4),H(g*(11+z)-1,11+z),H(g*5-1,8+z)],m);E(1.2,F1(INK));E(0,on?gl(f,V.hot):F1(E2.throat[0]));if(on)s.px(...H(g*7-1,7),WHITE)}s.line(...H(-3,-7),...H(1,-7),E2.throat[0]);s.px(...H(-1,2),V.sun[1]);
  const tp=claw([-8,53],-13+p.ax,-13+p.arm,0,0);
  return{tip:tp,hand:H(0,0)}}});
/* the Vivarium's 'b' poses are the ones after its glass breaks. An 'h' pose is the shell shut */
Object.assign(FP,{
 founder:{idle:fp({}),wind:fp({lean:-12,arm:78,ax:6,an:-58,open:.3,hd:-4}),strike:fp({lean:15,arm:-10,ax:-10,an:28,dx:-6,hd:6}),cast:fp({lean:-3,arm:44,ax:-2,open:1,hd:-6}),hit:fp({lean:-9,dx:6,arm:10,an:-14,hd:-8}),falter:fp({lean:14,sq:.7,arm:-12,ax:2,an:14,hd:16,eye:0}),dead:fp({lean:22,sq:1.1,arm:-26,ax:2,an:40,hd:30,eye:0})},
 winder:{idle:fp({}),wind:fp({lean:-10,arm:14,ax:-10,an:122,hd:-6}),strike:fp({lean:14,arm:8,ax:-9,an:50,dx:-4,hd:6}),cast:fp({lean:-4,arm:16,ax:-14,an:128,open:1,hd:-4}),hit:fp({lean:-14,dx:6,an:20,hd:-14}),falter:fp({lean:18,sq:.8,arm:0,ax:-6,an:36,hd:26,eye:0}),dead:fp({lean:44,sq:1,arm:-30,an:90,hd:34,eye:0})},
 vivarium:{idle:fp({}),wind:fp({lean:-14,arm:42,ax:12,hd:-18}),strike:fp({lean:14,arm:-34,ax:-16,dx:-6,hd:14}),cast:fp({open:1}),hidle:fp({open:1}),hhit:fp({open:1,lean:-7,dx:4}),bstrike:fp({an:1,arm:-26,ax:-20,dx:-10,hd:10}),hit:fp({lean:-10,dx:6,hd:-12}),falter:fp({arm:-52,ax:-8,hd:12,eye:0}),dead:fp({an:1,arm:-60,ax:-2,hd:26,eye:0})},
 orchid:{idle:fp({ay:214,an:8}),wind:fp({lean:-8,arm:6,ax:3,open:.8,ay:226,an:196,hd:-6}),strike:fp({lean:13,arm:4,ax:-3,ay:262,an:288,dx:-3,open:.2,hd:4}),cast:fp({lean:-4,open:1.4,arm:-2,ax:-2,ay:240,an:172,hd:-8}),chit:fp({lean:-12,dx:5,open:1,arm:-2,ax:-2,ay:236,an:168,hd:-14}),hit:fp({lean:-14,dx:6,ay:220,an:10,hd:-14}),falter:fp({lean:16,sq:.8,arm:2,ax:0,ay:276,an:318,hd:24,eye:0,open:-.6}),dead:fp({lean:40,sq:1,arm:-10,ay:290,an:330,hd:40,eye:0,open:-.8})}});

const HOURS=[0,{n:"One O'Clock",h:[[.95,0,1]]},{n:"Two O'Clock",h:[[.7,0,.6],[.6,0,.6]]},{n:"Three O'Clock",h:[[.65,0,.46],[.55,0,.46],[.55,0,.46]]},{n:"Four O'Clock",h:[[.6,0,.38],[.5,0,.38],[.5,0,.38],[.7,0,.44,1]]},{n:"Five O'Clock",h:[[.6,0,.33],[.46,0,.33],[.46,0,.33],[.46,0,.33],[.9,0,.6,1]]}];
/* how much sooner the Orchid strikes when a move hits it while it poses: part of a turn */
const STING=.15,sting=f=>{if(f.posed&&f.stung!==G.act){f.stung=G.act;f.dist=Math.max(0,f.dist-1e4*STING)}};
/* everything that makes one foe hit harder than its table says */
const might=f=>(1+.2*f.rage)*(f.fire>1?1+.12*(f.fire-1):1);
Object.assign(FOE,{
 founder:{name:'The Bellfounder',el:'flame',rig:'forge',elite:1,col:'#ff9a45',hp:2600,cad:105,atk:240,def:75,dr:.85,spd:88,slam:.27,tall:92,reach:62,wide:28,bits:['#ff7a45','#8a3d34','#ffe9a6'],
  info:'Cast every bell in this tower. The furnace gets hotter with every turn it takes, and it hits harder for it. Make it Falter and the fire goes out.',
  tip(f){f.fire=0;const x=f.x-8,y=f.y-30;SFX.douse&&SFX.douse();sol(1.1,(s,k)=>{for(let i=0;i<16;i++){const u=(k*1.5+i*.06)%1;s.ell(x+Math.sin(i*5+k*6)*(8+u*20),y-u*66,(1-u)*7+1,(1-u)*5+1,E2.soot)}})},
  plan(f,short){const n=f.mv++;f.fire=Math.min(6,(f.fire||0)+1);return n%3===2?{n:'The Pour',team:1,h:[[1.15,0,.62,1]]}:n%3===1?{n:'Two Moulds',h:[[.7,0,.6],[.95,0,.7]]}:{n:'Ladle Swing',splash:1,h:[[1,0,.95]]}}},
 winder:{name:'The Clockwinder',el:'echo',rig:'hands',elite:1,col:'#e8a838',hp:2450,cad:95,atk:228,def:60,dr:.85,spd:100,slam:.22,tall:100,reach:50,wide:16,bits:['#e8a838','#5f5090','#fff3dc'],
  info:'Strikes the hour: one hit, then two, then three, up to five, and then it starts again. Make it Falter and it goes back to one.',
  tip(f){f.hour=0},
  plan(f){f.mv++;f.hour=(f.hour||0)%5+1;return HOURS[f.hour]}},
 vivarium:{name:'The Vivarium',el:'tide',rig:'snail',elite:1,col:'#6fdcec',hp:1900,cad:80,atk:215,def:60,spd:92,slam:.28,tall:84,reach:62,wide:36,bits:['#b0f0d8','#5fa286','#ffd2d8'],
  info:'Hides in the first glasshouse ever built here, and the shell soaks up half of the damage until its Cadence is drained. At half health the glass breaks: it gets faster and lashes out at everyone.',
  soak:f=>f.bare?.85:.5,look1:(f,n)=>f.bare||f.falter?n:n==='idle'?'hidle':n==='hit'&&f.po.open>.5?'hhit':n,
  hurt(f){if(f.bare||f.hp>f.max/2)return;f.bare=true;f.spd*=1.25;f.mv=0;f.po.an=1;SFX.falter();quake(10);whiteout=.35;say('The glass breaks. The garden is out',1.8);panesFly(f.x+12,f.y-54,22,210,110,GC);fxAdd('ring',{x:f.x+8,y:f.y-46,c:'#b0f0d8',d:.6,r:110});burst(f.x+8,f.y-46,['#b0f0d8','#9ee065','#ffd2d8'],50,180);if(!f.falter)rest(f)},
  plan(f){const n=f.mv++;if(f.bare)return n%2===0?{n:'Overgrowth',team:1,h:[[.9,0,.4],[.6,0,.45,1]]}:{n:'Runners',h:[[.5,0,.48],[.36,0,.48],[.9,0,.66]]};return n%3===0?{n:'Slow Lunge',splash:1,h:[[1.05,0,.95]]}:n%3===1?{n:'Feelers',h:[[.6,0,.55],[.95,0,.85,2]]}:{n:'Broken Gutter',team:1,h:[[1.1,0,.55]]}}},
 orchid:{name:'The Orchid',el:'storm',rig:'mantis',elite:1,col:'#ff9ac4',hp:2500,cad:100,atk:172,def:60,dr:.85,spd:132,slam:.2,tall:90,reach:50,wide:20,bits:['#f6dce4','#d83f8c','#cfe88c'],
  info:'Poses as a flower for one turn and strikes on the next. Each move that hits it while it poses brings the strike closer, so sometimes it pays to leave it alone.',
  look1:(f,n)=>f.posed&&!f.falter?n==='idle'?'cast':n==='hit'?'chit':n:n,
  tip(f){f.posed=0},
  plan(f){if(!f.posed)return doing('Hits make it strike sooner',async()=>{f.posed=1;f.stung=-1;look(f.x-26,126,1.2,.3);SFX.cast();pose(f,'cast',.5);fxAdd('ring',{x:f.x+4,y:f.y-48,c:'#ff9ac4',d:.7,r:70});petalFall(16,1.6);await wait(1)});
   f.posed=0;const n=f.mv++;return n%3===0?{n:'Snap Shut',h:[[.5,0,.72],[.32,0,.72]]}:n%3===1?{n:'Long Reach',splash:1,h:[[1,0,1.2,2]]}:{n:'Petal Storm',team:1,h:[[.95,0,.5],[.6,0,.5,1]]}}}});
const MELT=['#8a2a1c','#c9342f','#ff7a45','#ff9a45','#ffc93c','#ffe9a6','#fffbe6'].map(hex),PINK=['#4a1040','#6a1650','#b8286f','#d83f8c','#ff9ac4','#ffd2e4','#ffffff'].map(hex);
Object.assign(RIG,{
 /* the ladle; or the furnace door opens and the floor runs hot */
 forge:{...RIG.melee,slam:(f,h)=>h[3]===1?.36:f.d.slam,
  wind(f,h,tg){if(tg.length<2||h[3]!==1)return RIG.melee.wind(f,h,tg);pose(f,'cast',h[0]*.5);SFX.cast();fxAdd('dark',{d:h[0]+1.3});tween(f,{x:f.hx-34},h[0]*.7,'io')},
  hit(f,h,tg,team,sl){if(!team)return RIG.melee.hit(f,h,tg,team,sl);SFX.whoosh();const x0=f.tip.x;sol(1.3,(s,k,t)=>{const g=Math.min(1,t/sl),x1=lerp(x0,16,g),low=k>.7?(1-k)/.3:1;for(let x=x1;x<x0;x+=2){const y=193+Math.sin(x*.13+t*7)*1.6,r=(4.5+Math.sin(x*.31+t*4)*1.6)*low*Math.min(1,(x-x1)/14+.3);if(r<.6)continue;s.ell(x,y,3,r,F1(MELT[2]));s.ell(x,y-r*.3,2.4,r*.55,F1(MELT[4]));if((x|0)%9===0)s.ell(x,y-r*.5,2,r*.3,F1(MELT[6]))}if(g<1)s.ell(x1,190,9*low,8*low,F1(MELT[5]))})},
  land(f,h,tg,r,team){if(!team)return void(chop(...hitAt(tg[0]),60,74,MELT),burst(...hitAt(tg[0]),['#ff7a45','#ffe9a6','#fffbe6'],18,150));SFX.heavy();quake(8);whiteout=.2;for(let i=0;i<7;i++)burst(36+i*22,188,['#ff7a45','#ffc93c','#fffbe6'],9,150)}},
 /* clock hands: every blow comes from the next hour round the dial */
 hands:{...RIG.melee,wind(f,h,tg){RIG.melee.wind(f,h,tg);const c=tg[0],a=(f.beat=((f.beat||0)+1)%12)*30;sol(h[0]+.1,(s,k)=>{const X=c.x+2,Y=c.y-26,R0=30;for(let i=0;i<12;i++){const q=pt([X,Y],180-i*30,R0);s.ell(...q,1.2,1.2,E2.gold)}s.line(X,Y,...pt([X,Y],180-lerp(a-30,a,EZ.out(Math.min(1,k*2))),R0-5),E2.gold[2],2)})},
  land(f,h,tg){chop(...hitAt(tg[0]),(f.beat||0)*30+15,h[3]===1?86:64,h[3]===1?MELT:SK)}},
 /* a long neck; or runners out of the floor under everyone */
 snail:{...RIG.melee,wind(f,h,tg){if(tg.length<2||!this.wide(f,h))return RIG.melee.wind(f,h,tg);pose(f,'wind',h[0]*.5);if(h[0]>.8)SFX.cast()},
  wide:(f,h)=>f.bare?h[2]<.47&&h[0]>.55:h[2]===.55&&h[0]>1,
  hit(f,h,tg,team,sl){if(!team)return RIG.melee.hit(f,h,tg,team,sl);pose(f,'strike',sl,'in');SFX.whoosh();if(f.bare)for(const c of tg)vineRun(f.x-24,f.y+2,c.x+4,c.y+4);else for(const c of tg)pour([f.x+10,f.y-70],[c.x,c.y-20],sl+.2,16)},
  land(f,h,tg,r,team){for(const c of tg)if(team&&f.bare)grow(c.x+6,c.y+4,5,44,14,.8,1);else if(team)fxAdd('spray',{x:c.x+4,y:c.y-22,c:'#6fdcec',c2:'#e8ffff',d:.45,r:26});else chop(...hitAt(c),h[2]*170,68,h[3]===2?SK:GK)}},
 mantis:{...RIG.melee,wind(f,h,tg){if(tg.length<2||h[2]!==.5)return RIG.melee.wind(f,h,tg);pose(f,'wind',h[0]*.5);if(h[0]>.8)petalFall(26,1.9)},
  hit(f,h,tg,team,sl){if(!team)return RIG.melee.hit(f,h,tg,team,sl);pose(f,'strike',sl,'in');SFX.whoosh();sol(sl+.1,(s,k)=>{for(let i=0;i<24;i++){const u=clamp(k*1.3-(i%6)*.05,0,1);leafAt(s,[lerp(f.x-20,30+(i*41%130),u),lerp(f.y-70+(i*13%40),150+(i*17%44),u)],i*50+k*500,7+i%3,2.6,V.petal)}})},
  land(f,h,tg,r,team){for(const c of tg)for(const a of team?[h[3]===1?130:40]:[60,120])chop(...hitAt(c),a,team?56:72,h[3]===2?SK:PINK);if(!team)burst(...hitAt(tg[0]),['#ff9ac4','#ffd2e4','#ffffff'],14,130)}}});
