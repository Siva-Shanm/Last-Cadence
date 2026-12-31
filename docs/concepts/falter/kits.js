/* The moves of the parry hero and the Falter archer, as clips with the game's own foes. Loaded after heroes.js, signature.js, loops.js.
   KIT.clips[name](T) describes one moment, KIT.frame(name, T, Z) paints it. World 400x225, floor at 186 */
(()=>{const N=NH,{K,SW,SH,GY,X0,M,add,curve}=N,{at,bit,on,E}=LP,W=400,H=225,FL=186,SKY=200,PI=Math.PI;
const [,PP]=N.heroes.parry,[,AP]=N.heroes.archer,WHT=WHITE,V=K.fire,L=K.lil,GOLD=R('#d98a2c','#ffc95a','#fff0b8');for(const c of GOLD)EM.add(c);
const world=()=>new Spr(W,H),polar=(p,a,l)=>pt(p,a,l);
/* a fighter at x (feet), y above the floor */
const hero=(who,x,p,t,o={})=>{const s=new Spr(SW,SH),J=N.heroes[who][0](s,p,t,o);s.done();const dx=x-X0,dy=FL-GY-(o.y||0),w=q=>[q[0]+dx,q[1]+dy];return{s,dx,dy,px:X0,py:GY-40,hand:w(J.hand),tip:w(J.tip),h:w(J.h),ch:w(J.ch),x}};
const foe=(id,x,p,t,o={})=>{const s=new Spr(170,130);FDRAW[id](s,p,t,{seed:o.seed||0,v:o.v||0,slot:0});s.done(o.flash);return{s,dx:x-88+(o.sh||0),dy:FL-116,px:88,py:80,x}};
/* foe pose over time: hits = [[time, falter]] */
const foeAt=(id,x,T,t,hits,o={})=>{let u=9,f=0;for(const[h,fl]of hits)if(T>=h){u=T-h;f=fl||f}const P=FP[id],rest=f&&T<(o.up||99)?P.falter:P.idle;let p=rest;if(u<.34)p=at([[0,P.hit],[.12,P.hit],[.34,rest]],u);return foe(id,x+(u<.2?(1-u/.2)*6:0),p,t,{...o,flash:u<.045&&!o.dim})};
/* effects, drawn in the world */
const ring=(s,x,y,r,c,sq=1,w=1)=>{const n=Math.ceil(r*7);for(let i=0;i<n;i++){const a=i/n*6.283;for(let k=0;k<w;k++)s.px(x+Math.cos(a)*(r-k),y+Math.sin(a)*(r-k)*sq,c)}};
const burst=(s,x,y,T,t0,n,cols,sp=90,life=.45,len=6)=>{const u=T-t0;if(u<0||u>life)return;const k=u/life;for(let i=0;i<n;i++){const a=i*2.399,v=sp*(.4+(i*37%10)/12),d=v*u*(1.7-k),px=x+Math.cos(a)*d,py=y+Math.sin(a)*d+40*u*u,z=len*(1-k);s.line(px,py,px-Math.cos(a)*z,py-Math.sin(a)*z,cols[Math.min(cols.length-1,Math.floor(k*cols.length))])}};
const star=(s,x,y,r,c)=>{for(const a of[0,90,180,270])s.poly([polar([x,y],a-90,r*.16),polar([x,y],a,r),polar([x,y],a+90,r*.16)],M(c));for(const a of[45,135,225,315])s.line(x,y,...polar([x,y],a,r*.5),c)};
const slash=(s,x,y,a,l,w,k,m)=>{/* thin crescent that opens then dies */const g=Math.sin(Math.min(1,k)*PI),A=[],B=[];for(let i=0;i<=16;i++){const u=i/16,q=polar([x,y],a,(u-.5)*l*Math.min(1,k*3)),b=Math.sin(u*PI)*w*g;A.push(polar(q,a+90,b));B.push(polar(q,a-90,b*.35))}s.poly([...A,...B.reverse()],m)};
const arrow=(s,x,y,a,l,fat=1)=>{const q=N.Q([x,y],a);for(let i=0;i<4;i++)s.line(...q(-l*(1-i*.2)),...q(0),V[Math.min(2,i)]);if(fat>1){s.line(...q(-l*.6,-1),...q(-2,-1),V[1]);s.line(...q(-l*.6,1),...q(-2,1),V[1])}s.poly([q(-4*fat,-2*fat),q(5*fat,0),q(-4*fat,2*fat),q(-2*fat,0)],V)};
/* arrow that flies from A to B between t0 and t0+d, then bursts. bow = how far it curves */
const shot=(s,A,B,T,t0,d,o={})=>{const u=(T-t0)/d;if(u>=0&&u<1){const f=k=>[lerp(A[0],B[0],k),lerp(A[1],B[1],k)-Math.sin(k*PI)*(o.bow||0)],p=f(u),q=f(Math.max(0,u-.05)),a=Math.atan2(p[0]-q[0]||B[0]-A[0],p[1]-q[1]||.001)*180/PI;if(o.bow){for(let i=0;i<16;i++){const k=u-i*.018;if(k>0){const z=f(k);s.ell(...z,1.6-i*.09,1.6-i*.09,M(V[i<4?2:i<9?1:0]))}}}arrow(s,...p,a,o.bow?6:46,o.fat||1)}
 if(T>=t0&&T<t0+.16&&!o.quiet){const k=(T-t0)/.16;for(const g of[-1,1])for(let i=0;i<4;i++)s.line(A[0]+4-i*3,A[1]+g*(5+k*13+i),A[0]-2-i*3-k*5,A[1]+g*(7+k*16+i),V[2])}
 const h=T-t0-d;if(h>=0){const z=o.big||1;burst(s,...B,T,t0+d,14*z,[WHT,V[2],V[1],V[0]],70*z,.4,5*z);if(h<.1)star(s,...B,(9+h*60)*z,V[2]);if(z>1&&h<.35)for(const w of[0,.07])if(h>w)ring(s,...B,(h-w)*150,V[w?0:1],1,2)}};
/* a small Cadence bar over an enemy: this is what she empties */
const bar=(s,x,y,k,T,brk)=>{for(let i=-16;i<=16;i++)for(let j=0;j<3;j++)s.px(x+i,y+j,k<=0?(Math.floor(T*10)%2?GOLD[2]:GOLD[0]):(i+16)/32<=k?GOLD[1]:hex('#3a2233'));if(brk!=null&&T>brk&&T<brk+.45){const u=T-brk;ring(s,x,y+30,u*130,GOLD[1],1,2);burst(s,x,y+30,T,brk,26,[WHT,GOLD[2],GOLD[1],GOLD[0]],120,.45,8)}};
/* the great eye in the sky. e: open 0-1 */
const sky=(s,x,y,e,t,z=1,blink=0)=>{const R0=76*z,h=k=>Math.sin(PI*k)*(1.2+30*z*e),A=[],B=[];for(let i=0;i<=40;i++){const k=i/40,X=x-R0+k*R0*2;A.push([X,y-h(k)-(k-.5)*5]);B.push([X,y+h(k)*.8-(k-.5)*5])}
 for(let i=1;i<10;i++){const k=i/10,g=Math.sin(PI*k),l=(9+17*g)*z*(.35+.65*e);for(const[u,P]of[[-1,A],[1,B]]){const q=P[Math.round(k*40)],lean=(k-.5)*26;s.poly([[q[0]-3.4*z,q[1]],[q[0]+lean*z,q[1]+u*l*(u>0?.7:1)],[q[0]+3.4*z,q[1]]],K.lildeep)}}
 if(e>.04){s.poly([...A,...[...B].reverse()],M(hex('#150b26')));const r=21*z*Math.min(1,e*1.1),cy=y-1;const clip=(X,Y)=>{const k=(X-x+R0)/(R0*2);return k>0&&k<1&&Y>y-h(k)-(k-.5)*5&&Y<y+h(k)*.8-(k-.5)*5};
  for(let j=-Math.ceil(r);j<=r;j++)for(let i=-Math.ceil(r);i<=r;i++){const d=Math.hypot(i,j)/r;if(d>1||!clip(x+i,cy+j))continue;const a=Math.atan2(j,i),sp=Math.sin(a*13+Math.sin(d*7)*1.4+t*.7);s.px(x+i,cy+j,Math.abs(i)<(1-Math.abs(j)/r)*4.6*z*(1-blink*.5)?hex('#0a0514'):d>.92?K.lildeep[2]:d>.7?L[0]:sp>.25?L[2]:L[1])}}
 for(let i=0;i<40;i++){s.line(...A[i],...A[i+1],L[2]);s.line(...B[i],...B[i+1],L[1]);s.line(A[i][0],A[i][1]-1,A[i+1][0],A[i+1][1]-1,L[0])}};

/* ================= parry hero ================= */
const G=PP.guard,R1=PP.release,C1=PP.cut,I1=PP.idle,stand={lean:0,hd:-2,lF:14,kF:0,lB:-14,kB:-18,w:180,hF:[12,0],hB:[-6,14.6],bF:1,bB:1,wind:2},
 thrust={lean:18,hd:-12,lF:52,kF:2,lB:-42,kB:-56,w:92,hF:[18,2],hB:[-9,9],bF:1,bB:1,wind:12},past={lean:14,hd:-16,lF:48,kF:4,lB:-40,kB:-56,w:284,hF:[9,11],hB:[-8,12],bF:1,bB:1,wind:11};
const eyeO=(n,open,hot=0)=>({v:1,sig:'eye',n,open,hot});
const HX=112;
/* pose with the weapon on his back until `a`, and again from `b` */
const pose=(keys,T,a,b)=>{const p=at(keys,T);if(T<a||T>=b){p.back=1;p.w=I1.w;delete p.two}else delete p.back;return p};
const clips={
 /* basic: one long thrust, and his echo lands the same one a beat later */
 'parry-basic'(T){const Fx=274,h1=.72,h2=1.02,x=lerp(HX,190,E.out(bit(T,.5,.7))-E.io(bit(T,1.55,2))),p=pose([[0,I1],[.35,I1],[.5,{...R1,lean:-10,w:96,hF:[6,5],wind:-3}],[.68,{...thrust,hF:[14,3]},'out'],[h1,thrust,'out'],[1.3,{...thrust,wind:7}],[1.6,{...R1,w:120}],[2,I1],[2.6,I1]],T,.36,1.9);
  const s=world(),a=hero('parry',x,p,T,eyeO(3+(T>h1?1:0),.35*bit(T,.6,.7)*(1-bit(T,1.2,1.4)))),l=[foeAt('ringer',Fx,T,T,[[h1],[h2]])];
  if(on(T,h1-.05,h1+.18)){const k=bit(T,h1-.05,h1+.18);for(let i=0;i<7;i++)s.line(lerp(150,230,k)+i*3,FL-58+i*5,a.tip[0]-18+k*20,FL-46+(i-3)*1.4,L[i%3])}
  for(const h of[h1,h2]){burst(s,Fx-10,FL-42,T,h,22,[WHT,L[2],L[1],L[0]],100,.4,8);if(on(T,h,h+.1))star(s,Fx-10,FL-42,12+(T-h)*80,L[2])}
  const g=[];if(on(T,.86,1.4)){const k=T-.86,e=hero('parry',lerp(150,196,E.out(bit(k,0,.14))),at([[0,{...R1,lean:-10}],[.14,thrust,'out'],[.5,thrust]],k),T,eyeO(0,.6));g.push({...e,echo:.75*(1-bit(T,1.2,1.4))})}
  s.done();return{l:[...l,...g,a],s,cam:{x:lerp(200,225,bit(T,.4,.7)-bit(T,1.5,2)),y:118,z:1+.12*(E.io(bit(T,.4,.7))-E.io(bit(T,1.5,2)))},shake:on(T,h1,h1+.12)||on(T,h2,h2+.1)?1.5:0}},

 /* the last parry of a combo, and the counter */
 'parry-counter'(T){const h1=.86,h2=1.6,fz=2.05,go=2.5,snap=3.25,t=T<h2?T:T<fz?h2+(T-h2)*.06:h2+.03+(T-fz),P=FP.ringer;
  const f=at([[0,P.idle],[.35,P.idle],[.72,P.wind],[h1-.04,P.wind],[h1,P.strike,'in'],[1,P.strike],[1.3,P.wind],[h2-.04,P.wind],[h2,P.strike,'in'],[fz,P.strike],[fz+.3,{...P.falter,lean:-16}],[snap,{...P.falter,lean:-16}],[snap+.05,P.hit],[snap+.3,P.falter],[4.3,P.falter],[4.7,P.idle]],T),Fx=lerp(290,198,E.io(bit(T,.2,.6)))+lerp(0,18,E.out(bit(T,fz,fz+.25)))+lerp(0,74,E.io(bit(T,4.1,4.6)));
  const p=T<go?pose([[0,I1],[.6,I1],[.75,{...G,wind:0}],[h1-.03,{...G,w:172,lean:3}],[h1,{...G,w:150,hF:[14,6]},'out'],[1.05,{...G,w:158}],[h2-.05,{...G,w:186,lean:-7}],[h2,{...G,w:158,lean:4,hF:[14,3]},'out'],[fz,{...G,w:156,lean:5,hF:[14,3]}],[fz+.2,{...thrust,w:112,wind:9},'out'],[go,{...G,w:200,lean:-10,wind:3}]],T,.62,9):pose([[go,past],[snap-.1,{...past,wind:4}],[snap,{...past,lean:8,wind:3}],[3.9,stand],[4.2,I1],[5,I1]],T,0,4.05);
  const x=T<go?HX+lerp(0,16,bit(T,fz,fz+.2)):T<4?322:HX,open=Math.max(bit(T,h1,h1+.05)*(1-bit(T,h1+.15,h1+.3))*.6,bit(T,h2,h2+.1)*(1-E.in(bit(T,snap-.12,snap)))),fade=T<go-.06?1:T<go?.0:T<3.95?1:T<4.03?0:1;
  const s=world(),a=hero('parry',x,p,t,eyeO(T<h1?3:T<h2?4:T<snap?6:6,open,T>=h2&&T<snap?1:0)),fo=foe('ringer',Fx,f,t,{v:0,flash:on(T,snap,snap+.05)}),c1=[a.hand[0]+16,a.hand[1]-20];
  if(on(T,h1,h1+.4)){burst(s,148,FL-60,T,h1,18,[WHT,L[2],L[1]],80,.3);if(T<h1+.12)ring(s,148,FL-60,4+(T-h1)*150,L[2])}
  /* the held moment: sparks stand still, then run down the shaft */
  if(on(T,h2,fz)){const k=.05+(T-h2)*.05;burst(s,146,FL-62,h2+k*1.5,h2,46,[WHT,L[2],L[1]],150,.6,12);star(s,146,FL-62,14+Math.sin(T*30)*2,WHT);ring(s,146,FL-62,30+(T-h2)*26,L[2]);ring(s,146,FL-62,46+(T-h2)*40,L[0])}
  if(on(T,fz,fz+.35)){const k=bit(T,fz,fz+.2);for(let i=0;i<40;i++){const u=k-i*.02;if(u<0)continue;const q=[lerp(140,186,u),lerp(FL-70,FL-38,u)];s.line(...q,q[0]-6-(i*7%13),q[1]-3-(i*5%19)*(.3+u),L[i%3])}}
  /* the counter: one line through everything. The hit comes late */
  let lines=[];if(T>=go-.05&&T<snap+.25)lines.push({a:[0,FL-41],b:[W,FL-47],k:T<go+.1?1:.34*(1-bit(T,snap,snap+.25)),w:T<go+.1?1:.35});
  if(T>=snap){burst(s,Fx-2,FL-42,T,snap,70,[WHT,L[2],L[1],L[0]],210,.6,14);if(T<snap+.3)for(let i=0;i<4;i++)slash(s,Fx-2,FL-42,[70,118,20,150][i],170,5,(T-snap-i*.03)/.22,L);if(on(T,snap,snap+.4))ring(s,Fx-2,FL-42,(T-snap)*240,L[1],1,2)}
  s.done();const g=[];if(on(T,go,go+.35))for(let i=0;i<4;i++){const e=hero('parry',150+i*46,{...thrust,wind:12},t+i,eyeO(0,1));g.push({...e,echo:.6*(1-bit(T,go+i*.05,go+.35))})}
  if(on(T,h1,h1+.35)||on(T,h2,fz)){const e=hero('parry',HX-13,{...G,w:200},t,eyeO(0,0));g.push({...e,echo:.45})}
  const z=bit(T,h2-.02,h2+.04)*(1-E.io(bit(T,go-.15,go)));return{l:[fo,...g,...(fade?[a]:[])],s,lines,sil:on(T,h2,fz)?1:on(T,go+.1,snap)?.75:0,cam:{x:lerp(200,152,z),y:lerp(118,130,z),z:1+z*.75+.1*bit(T,go,snap)*(1-bit(T,snap,snap+.4))},flash:on(T,h2,h2+.04)||on(T,go-.02,go+.03)||on(T,snap,snap+.05)?.7:on(T,h1,h1+.03)?.3:0,shake:on(T,snap,snap+.25)?3:0,dark:T>go&&T<snap+.2?.5:0}},

 /* skill: the stance. Then, on his turn, the release */
 'parry-skill'(T){const P=[1.7,2.1,2.5],cut=4.12,foes=[['cantor',252,.4],['ringer',300,1.2],['clapper',350,2]],dT=on(T,cut,cut+.9)?1:0;
  const keys=[[0,I1],[.45,I1],[.8,stand,'out'],[1.6,stand]];P.forEach((h,i)=>keys.push([h-.06,{...G,w:178,lean:-4}],[h,{...G,w:[150,206,158][i],lean:4,hF:[14,3]},'out'],[h+.2,{...stand,w:180}]));keys.push([3.05,{...R1,wind:1},'out'],[3.9,{...R1,lean:-6,wind:8},'lin'],[cut-.04,{...C1,wind:15},'out'],[5,{...C1,wind:7},'lin'],[5.35,I1],[6,I1]);
  const p=pose(keys,T,.5,5.25),n=3+P.filter(h=>T>=h).length*2,open=Math.max(.42*bit(T,.8,1)*(1-bit(T,2.7,2.85)),...P.map(h=>bit(T,h-.03,h)*(1-bit(T,h+.1,h+.25))),E.out(bit(T,3.05,3.3))*(1-E.io(bit(T,4.95,5.2))));
  const x=HX+lerp(0,16,E.out(bit(T,cut-.1,cut))-E.io(bit(T,5,5.3))),s=world(),a=hero('parry',x,p,T,eyeO(Math.min(10,n),open,on(T,3.05,5.1)?1:0));
  /* threads: everyone is looking at him now */const thr=[];
  if(on(T,.9,2.75)){const k=E.out(bit(T,.9,1.2))*(1-bit(T,2.6,2.75)),e=[a.hand[0]+1,a.hand[1]-39];for(const[id,fx,ph]of foes){const b=[fx-6,FL-(id==='cantor'?66:id==='ringer'?56:42)];thr.push({a:e,b:[b[0],b[1]],k:.3*k*(.8+.2*Math.sin(T*9+ph)),w:.22,grow:k});if(k>.8){const y=b[1]-26+Math.sin(T*4+ph)*1.5;s.poly([[b[0]+4,y-4],[b[0]+7,y],[b[0]+4,y+4],[b[0]+1,y]],L)}}if(T<1.35)ring(s,a.x,FL-40,(T-.9)*260,L[1])}
  /* what they throw at him */
  P.forEach((h,i)=>{const y=FL-[62,50,58][i];if(on(T,h-.42,h)){const u=bit(T,h-.42,h),X=lerp(250,142,u);for(let k=0;k<9;k++)s.ell(X+k*4,y+Math.sin(u*9+k)*1.4,3.2-k*.33,3.2-k*.33,k<3?GOLD:K.blood)}burst(s,142,y,T,h,30,[WHT,L[2],L[1],L[0]],130,.4,9);if(on(T,h,h+.16))ring(s,142,y,6+(T-h)*220,L[2]);if(on(T,h,h+.3)){const u=(T-h)/.3,q=polar([142,y],[130,165,110][i],u*130);s.ell(...q,2.4*(1-u),2.4*(1-u),GOLD)}});
  if(on(T,3.1,cut-.1))for(let i=0;i<34;i++){const k=(T*1.4+i*.37)%1,q=polar(polar(a.hand,90,lerp(-34,60,(i*.618)%1)),i%2?0:180,lerp(38,2,k));s.line(...q,...polar(q,i%2?0:180,4*(1-k)),L[k>.6?2:1])}
  const l=foes.map(([id,X,ph],i)=>foeAt(id,X,T,T+ph,[[cut+.62,1]],{up:5.6}));if(on(T,cut+.62,cut+1))foes.forEach(([id,X])=>burst(s,X,FL-40,T,cut+.62,20,[WHT,L[2],L[1],L[0]],110,.4,8));
  s.done();const g=[];P.forEach((h,i)=>{if(on(T,h,h+.4)){const e=hero('parry',HX+[-20,-34,-48][i],{...G,w:[206,150,200][i]},T+i,eyeO(0,.4));g.push({...e,echo:.6*(1-bit(T,h,h+.4))})}});if(on(T,3.05,cut)){const e=hero('parry',HX-8,{...C1,wind:9},T+2,eyeO(0,1));g.push({...e,echo:.4})}
  const z=E.io(bit(T,2.9,3.2))*(1-E.out(bit(T,cut-.1,cut)));return{lines:thr,l:[...l,...g,a],s,cam:{x:lerp(200,160,z),y:lerp(118,132,z),z:1+z*.55},dark:.6*bit(T,2.95,3.3)*(1-bit(T,4.8,5.1)),split:on(T,cut,5.05)?{k:E.out(bit(T,cut+.03,cut+.14))*(1-E.io(bit(T,4.75,4.95))),a:1-bit(T,4.8,5.05)}:0,flash:on(T,cut-.02,cut+.05)?.8:P.some(h=>on(T,h,h+.03))?.3:0,shake:on(T,cut,cut+.2)||on(T,cut+.62,cut+.75)?3:0}},

 /* ultimate: a cut for every stored parry, each by an echo of himself. The cuts stay. Then the eye shuts */
 'parry-ultimate'(T){const N0=10,t0=2.35,tm=i=>t0+2.3*(1-Math.pow(1-i/N0,1.35)),end=t0+2.45,shut=5.62,foes=[['cantor',224,.4],['ringer',268,1.2],['clapper',312,2]];
  const LN=[[-10,150,410,96],[40,235,300,-10],[-10,70,410,176],[110,-10,250,235],[-10,196,410,120],[330,-10,150,235],[-10,30,410,140],[250,-10,380,235],[-10,120,410,60],[60,-10,120,235]];
  const p=T<4.75?pose([[0,I1],[.35,I1],[.7,stand,'out'],[1.5,stand],[t0,{...stand,wind:5}],[end,{...stand,wind:8}],[4.75,stand]],T,.4,9):pose([[4.75,past],[shut-.1,{...past,wind:4}],[shut,{...past,lean:8,wind:2}],[6.9,{...stand,wind:3}],[7.3,stand],[7.6,I1],[8.6,I1]],T,0,7.45);
  const x=T<4.75?HX:T<7.05?358:HX,open=Math.max(0,E.out(bit(T,1.25,1.6))*(1-E.in(bit(T,shut-.1,shut)))),n=T<t0?10:T<end?10-LN.filter((_,i)=>T>=tm(i)).length:0;
  const s=world(),b=world(),vis=on(T,t0-.05,4.75)||on(T,6.98,7.08)?0:1,a=hero('parry',x,p,T,eyeO(n,open,on(T,1.25,shut)?1:0));
  const sk=E.out(bit(T,1.35,1.8))*(1-E.in(bit(T,shut-.16,shut)));if(T>1.25&&T<shut+.02)sky(b,200,58,sk,T,1,bit(T,t0,end));
  const hits=LN.map((_,i)=>[tm(i)+.05]);const l=foes.map(([id,X,ph])=>T<shut?foeAt(id,X,T<t0?T:t0+(T-t0)*.3,T*.3+ph,[],{sh:hits.some(h=>on(T,h[0],h[0]+.07))?2:0}):foeAt(id,X,T,T+ph,[[shut+.12,1]],{up:7.9}));
  const lines=[],g=[];LN.forEach((q,i)=>{const h=tm(i);if(T<h||T>=shut+.02)return;const u=T-h;lines.push({a:[q[0],q[1]],b:[q[2],q[3]],k:u<.1?1:lerp(.42,.3,bit(u,.1,.6)),w:u<.1?1.1:.32,grow:E.out(bit(u,0,.07))});
   if(u<.36){const k=[.46,.62,.7,.55,.42,.6,.76,.7,.5,.4][i],X=lerp(q[0],q[2],k),Y=lerp(q[1],q[3],k),f=q[2]<q[0]?1:0,ang=Math.atan2(q[3]-q[1],Math.abs(q[2]-q[0])),e=hero('parry',X,{...[thrust,C1,past][i%3],wind:14},i*1.7,eyeO(0,1));g.push({...e,dy:e.dy+Math.min(20,Y+40-FL),flip:f,rot:Math.max(-.7,Math.min(.7,ang)),echo:.95*(1-bit(u,.1,.36))})}});
  if(on(T,t0,end+.2))LN.forEach((q,i)=>foes.forEach(([,X],j)=>burst(s,X-4,FL-44+j*3,T,tm(i)+.04,7,[WHT,L[2],L[1]],110,.25,7)));
  if(on(T,.7,1.3))for(let i=0;i<30;i++){const k=(T*1.1+i*.37)%1,q=polar([a.hand[0],a.hand[1]-40],i*47,lerp(50,3,k));s.line(...q,...polar(q,i*47,5*(1-k)),L[k>.6?2:1])}
  if(T>=shut){foes.forEach(([,X],j)=>burst(s,X-2,FL-42,T,shut+.12+j*.05,40,[WHT,L[2],L[1],L[0]],180,.6,12))}
  s.done();b.done();const z1=E.io(bit(T,.45,.8))*(1-E.io(bit(T,1.2,1.5))),z2=E.io(bit(T,4.8,5.5))*(1-bit(T,shut,shut+.01));
  return{b,l:[...l,...g,...(vis?[a]:[])],s,lines,sil:on(T,t0-.1,shut)?1:0,cam:{x:lerp(lerp(200,HX+10,z1),236,z2),y:lerp(lerp(112.5,FL-58,z1),126,z2),z:1+1.7*z1+.18*z2},dark:.72*bit(T,.6,1.3)*(1-bit(T,shut+.3,6.4)),flash:LN.some((_,i)=>on(T,tm(i),tm(i)+.03))?.22:on(T,1.25,1.3)?.4:on(T,shut,shut+.05)?.9:0,shake:on(T,shut,shut+.45)?4:on(T,t0,end)?1:0,shatter:on(T,shut,shut+1.25)?{at:shut-.012,u:T-shut,LN}:0}},

/* ================= Falter archer ================= */
 'archer-basic'(T){const Fx=290,sh=[.78,1.14];return volley(T,{sh,foes:[['ringer',Fx,0]],to:()=>[Fx-8,FL-44],cad:[[.86,.72],[1.22,.48]],end:1.7,fr:.08})},
 /* skill: five arrows. The third one empties its Cadence, the rest already hit for more */
 'archer-skill'(T){const Fx=290,sh=[.85,1.1,1.35,1.75,2.05],y=[-30,-58,-44,-52,-40];return volley(T,{sh,foes:[['ringer',Fx,0]],to:i=>[Fx-6+(i%2)*6,FL+y[i]],cad:[[.93,.42],[1.18,.2],[1.43,0]],brk:1.43,big:i=>i>2?1.9:1,end:2.7,fr:.08,hop:1,up:3.7})},
 /* whoever makes an enemy Falter, she answers */
 'archer-free'(T){const Fx=296,brk=.75,go=1.62,hit=go+.08,sp=bit(T,.95,1.3),A=AP.air,D=AP.draw,p=at([[0,AP.idle],[.82,AP.idle],[.95,{...AP.idle,lean:6,lF:34,kF:-16,lB:-22,kB:-46,wind:3}],[1.15,{...A,up:0,pull:.2}],[1.36,{...A,up:0,w:72}],[go,{...A,up:0,w:72}],[go+.03,{...A,up:0,w:72,pull:.1,lean:-15,wind:13}],[2.05,{...D,pull:0,lF:40,lB:-34,kB:-46,wind:9},'in'],[2.4,AP.idle],[3.2,AP.idle]],T);
  p.arrow=on(T,1.3,go)?1:0;const y=46*E.out(bit(T,.95,1.3))*(1-E.in(bit(T,1.75,2.05))),s=world(),a={...hero('archer',HX+12*bit(T,.95,1.3)-12*bit(T,2.05,2.4),p,T,{v:0,y}),rot:-2*PI*E.io(sp)};
  const f=foeAt('ringer',Fx,T,T,[[.6],[brk,1],[hit,1]],{up:2.8});bar(s,Fx,FL-88,T<.6?.3:T<brk?.16:T<2.8?0:1,T,brk);
  /* someone else's hit */if(on(T,.55,.8)){slash(s,Fx-6,FL-44,60,70,4,(T-.55)/.22,K.wrap)}
  for(let i=0;i<20;i++)if(on(T,.95,1.35)){const an=i*18+T*900;s.px(...polar([a.x,FL-40-y],an,34+i%3*4),V[i%3])}
  shot(s,add(a.hand,5,0),[Fx-6,FL-46],T,go,.08,{big:2.4,fat:2});s.done();const z=bit(T,.95,1.2)*(1-E.io(bit(T,hit,hit+.3)));
  return{l:[f,a],s,cam:{x:lerp(200,185,z),y:lerp(118,108,z),z:1+.25*z},sil:0,dark:.55*bit(T,.9,1.1)*(1-bit(T,2,2.3)),flash:on(T,hit,hit+.04)?.6:on(T,brk,brk+.03)?.3:0,shake:on(T,hit,hit+.2)?3:0}},
 /* ultimate: the mask closes, one arrow goes up, dozens come down */
 'archer-ultimate'(T){const A=AP.air,D=AP.draw,mk=1.05,up=1.55,go=3.0,sp=3.62,r0=4.35,r1=6.05,foes=[['clapper',236,.4],['ringer',290,1.2],['cantor',346,2]],hot=T>=mk?1:0;
  const p=at([[0,AP.idle],[.6,AP.idle],[.95,{...AP.idle,hd:18,lean:2}],[mk,{...AP.idle,hd:-2,lean:-5,wind:8},'out'],[up-.12,{...AP.idle,lean:6,lF:34,kF:-16,lB:-22,kB:-46,wind:2}],[up+.3,{...A,up:0,pull:.1,w:120},'out'],[2.3,{...A,up:0,w:158,lean:-16,hd:-16,hB:[9,-12],pull:.3}],[2.7,{...A,up:0,w:160,lean:-18,hd:-18,hB:[9,-12]}],[go,{...A,up:0,w:160,lean:-18,hd:-18,hB:[9,-12]}],[go+.04,{...A,up:0,w:160,lean:-8,hd:-12,hB:[9,-12],pull:.05,wind:14}],[4.2,{...hover,wind:4}],[8.2,hover]],T);
  p.arrow=on(T,2.25,go)?1:0;const y=66*E.out(bit(T,up,2.2))-62*E.io(bit(T,4.3,5.9))+(T>5.9?Math.sin((T-5.9)*2.4)*1.6+3*bit(T,5.9,6.2):0)+(T>2.2&&T<4.3?Math.sin(T*3)*1.5:0),s=world(),b=world(),a=hero('archer',HX,p,T,{v:0,y,mask:hot?2:1,hot});
  if(on(T,mk,mk+.5)){ring(s,a.x,FL-46,(T-mk)*260,V[1],1,2);ring(s,a.x,FL-46,(T-mk)*180,V[0]);burst(s,...a.h,T,mk,34,[WHT,V[2],V[1],V[0]],120,.45,8)}
  if(on(T,up-.05,up+.4)){const k=bit(T,up-.05,up+.4);for(let i=0;i<24;i++){const d=(i%2?1:-1)*(3+(i*7%18)+k*46);s.line(HX+d,FL-2-Math.sin(k*PI)*(i%6),HX+d*.8,FL-2,V[k<.5?1:0])}}
  if(on(T,2.3,go)){const k=bit(T,2.3,go);for(let i=0;i<44;i++){const u=(T*1.6+i*.37)%1,q=polar(a.tip,i*37,lerp(56,2,u));s.line(...q,...polar(q,i*37,6*(1-u)),V[u>.6?2:1])}ring(s,...a.tip,30*(1-k)+3,V[2]);ring(s,...a.tip,46*(1-k)+3,V[0])}
  /* up it goes. y below 0 is the sky above the picture */
  const au=T-go,AX=152,AY=lerp(70,-118,E.out(bit(T,go,sp)));const sX=world();/* sky sheet, drawn 200 higher */
  if(on(T,go,sp)){const tgt=AY<20?sX:s,yy=AY<20?AY+SKY:AY;for(const q of[-3,0,3])tgt.line(AX+q,yy,AX+q-14*Math.min(1,au*5),yy+90*Math.min(1,au*5),V[q?0:2],1);arrow(tgt,AX,yy,172,60,2.4)}
  if(on(T,go,go+.3))for(let i=0;i<3;i++){const k=T-go-i*.05;if(k>0)ring(s,130-i*4,80-i*14,k*130,V[i?0:2],.45)}
  if(on(T,sp,4.5)){const u=T-sp,cx=AX,cy=SKY-118;star(sX,cx,cy,Math.max(0,60-u*110),WHT);for(let i=0;i<48;i++){const an=i*7.5,k=E.out(bit(u,0,.32)),r=k*(i%2?66:86),q=polar([cx,cy],an,r);if(u<.42)sX.line(...polar([cx,cy],an,r*.55),...q,V[i%3]);else{const d=(u-.42)*500;arrow(sX,q[0]+(q[0]-cx)*.8+d*.12,q[1]+d,14,18)}}ring(sX,cx,cy,Math.min(92,u*300),V[1],1,2);ring(sX,cx,cy,Math.min(60,u*190),V[2])}
  /* the rain */
  const RN=130;for(let i=0;i<RN;i++){const h=r0+.12+(r1-r0-.2)*(i/RN)+(i%3)*.02,X=212+(i*61.8)%162,Y=FL-2-(i*17%9),u=(T-h)/.24+1;if(u>0&&u<1){const d=(1-u)*230;arrow(s,X-d*.3,Y-d,16,44,1.1)}if(T>=h){burst(s,X,Y-2,T,h,8,[WHT,V[2],V[1],V[0]],70,.3,5);if(T<h+.09)star(s,X,Y-3,8,V[2]);if(T<h+.5){s.line(X,Y,X-3,Y-10,V[1]);s.line(X-3,Y-10,X-4,Y-13,V[0])}}}
  if(on(T,r1,r1+.14)){const u=bit(T,r1,r1+.14);arrow(s,290-(1-u)*70,FL-20-(1-u)*220,17,120,4)}const bg=r1+.14;if(T>=bg&&T<bg+.6){const u=T-bg;for(const w of[0,.07,.15])if(u>w)ring(s,290,FL-14,(u-w)*330,V[w?1:2],.42,2);for(let i=-7;i<8;i++){const k=Math.max(0,1-u/.5);s.poly([[290+i*11-4*k,FL],[290+i*13,FL-(130-Math.abs(i)*14)*k*Math.min(1,u*14)],[290+i*11+4*k,FL]],V)}burst(s,290,FL-24,T,bg,60,[WHT,V[2],V[1],V[0]],260,.55,14)}
  const hs=X=>Array.from({length:9},(_,i)=>[r0+.2+i*.18+(X%7)*.01]).concat([[bg,1]]);const l=foes.map(([id,X,ph])=>foeAt(id,X,T,T+ph,hs(X),{up:7.6,dim:T<bg}));s.done();sX.done();
  const z1=E.io(bit(T,.5,.85))*(1-E.io(bit(T,1.3,1.6))),pan=E.io(bit(T,go+.02,go+.34))*(1-E.in(bit(T,4.08,4.36))),z3=E.io(bit(T,6.5,6.9))*(1-E.io(bit(T,7.7,8.2)));
  return{l:[...l,a],s,sX,cam:{x:lerp(lerp(lerp(200,HX+8,z1),AX+10,pan),HX+34,z3),y:lerp(lerp(lerp(112.5,FL-58,z1),-100,pan),FL-50,z3),z:1+1.8*z1+.65*z3},dark:.6*bit(T,.9,1.2)*(1-.55*bit(T,6.6,7.2)),flash:on(T,mk,mk+.05)?.7:on(T,go,go+.04)?.4:on(T,sp,sp+.06)?.8:on(T,bg,bg+.07)?.9:0,shake:on(T,r0+.1,r1)?1.4:on(T,bg,bg+.4)?5:0}},
 /* the two turns after it: she never lands, the mask stays shut, every shot is three */
 'archer-after'(T){const Fx=290,sh=[.95,2.35],s=world(),D={...AP.draw,...{lF:30,kF:-14,lB:-14,kB:-50,braid:[[-10,-10],[-22,-16],[-34,-9],[-46,-18],[-58,-13]]}},rl={...D,pull:.05,lean:-13,wind:14},tw=bit(T,1.75,2.1);
  const p=at([[0,hover],[.55,hover],[.8,D,'out'],[sh[0],D],[sh[0]+.04,rl,'out'],[1.5,hover],[1.75,{...hover,wind:8}],[2.1,D],[sh[1],D],[sh[1]+.04,rl,'out'],[3.1,hover],[4.2,hover]],T);p.arrow=sh.some(h=>on(T,h-.3,h))?1:0;
  const y=5+Math.sin(T*3)*1.6+12*Math.sin(tw*PI),a=hero('archer',HX,p,T,{v:0,y,mask:2,hot:1}),g=[];a.rot=-2*PI*E.io(tw);if(tw>0&&tw<1)for(const k of[.12,.24]){const e=hero('archer',HX,p,T,{v:0,y,mask:2,hot:1});g.push({...e,rot:-2*PI*E.io(Math.max(0,tw-k)),echo:.35})}
  sh.forEach((h,i)=>{const A=[HX+40,FL-52];for(const[j,b]of[[0,0],[1,38],[2,-26]])shot(s,A,[Fx-6+j*4,FL-44+(j===1?-10:j===2?12:0)],T,h+j*.05,.2+j*.03,{bow:b||4,big:1.5,quiet:j>0})});
  for(let i=0;i<14;i++){const k=(T*.7+i*.31)%1;s.px(HX-16+(i*23%34),FL-1-k*26,V[k<.4?1:0])}ring(s,HX,FL-1,12+Math.sin(T*3),V[0],.2);
  const f=foeAt('ringer',Fx,T,T,sh.flatMap(h=>[[h+.2],[h+.28],[h+.36]]));let c=1;for(const h of sh)for(let j=0;j<3;j++)if(T>h+.2+j*.08)c-=.13;bar(s,Fx,FL-88,c,T);s.done();
  return{l:[f,...g,a],s,cam:{x:200,y:118,z:1.06},dark:.42,flash:sh.some(h=>on(T,h+.2,h+.24))?.25:0,shake:sh.some(h=>on(T,h+.2,h+.4))?1.6:0}}
};
const hover={...AP.idle,lean:-4,hd:2,lF:20,kF:-16,lB:-8,kB:-40,w:62,hB:[14,9],hF:[-8,12],bF:-1,wind:5,braid:[[-9,-5],[-18,2],[-27,-3],[-37,5],[-47,1]]};
/* her shots from the ground */
function volley(T,o){const s=world(),D=AP.draw,I=AP.idle,rl={...D,pull:0,lean:-9,wind:13,braid:[[-9,-8],[-20,-14],[-33,-10],[-43,-18],[-54,-14]]},keys=[[0,I],[.4,I]];let last=.4;
 o.sh.forEach((h,i)=>{const d=o.hop?{...D,lean:-5+[0,-6,4,-10,0][i],hB:[17,-1+[2,-4,0,-3,1][i]],w:90+[-6,10,2,8,-2][i]}:D;keys.push([Math.max(last+.02,h-.06),d,'out'],[h,d],[h+.03,{...rl,w:d.w,hB:d.hB},'out']);last=h+.05});keys.push([last+.3,{...rl,wind:7}],[o.end,I],[9,I]);
 const p=at(keys,T);p.arrow=o.sh.some((h,i)=>on(T,Math.max(i?o.sh[i-1]+.06:.55,h-.22),h))?1:0;const st=o.hop?[0,7,-5,10,0]:[],k=o.sh.filter(h=>T>=h-.12).length-1,x=HX+(k>=0&&T<o.end-.3?lerp(k?st[k-1]||0:0,st[k]||0,E.out(bit(T,o.sh[k]-.12,o.sh[k]))):0),a=hero('archer',x,p,T,{v:0});
 o.sh.forEach((h,i)=>shot(s,[HX+34+(st[i]||0),FL-47+(o.hop?[2,-4,0,-3,1][i]:0)],o.to(i),T,h,o.fr,{big:o.big?o.big(i):1,fat:o.big&&o.big(i)>1?1.8:1}));
 const fl=o.foes.map(([id,X,ph])=>foeAt(id,X,T,T+ph,o.sh.map(h=>[h+o.fr,o.brk&&h+o.fr>=o.brk-.01?1:0]),{up:o.up}));let c=1;for(const[h,v]of o.cad)if(T>=h)c=v;if(o.up&&T>o.up)c=1;bar(s,o.foes[0][1],FL-88,c,T,o.brk);s.done();
 const br=o.brk?bit(T,o.brk,o.brk+.1)*(1-bit(T,o.end,o.end+.4)):0;return{l:[...fl,a],s,cam:{x:200+br*12,y:118,z:1+.12*br},dark:.45*br,flash:o.brk&&on(T,o.brk,o.brk+.04)?.4:0,shake:o.sh.some((h,i)=>on(T,h+o.fr,h+o.fr+.08))?(br?2.4:1):0}}

const LEN={'parry-basic':2.6,'parry-counter':5,'parry-skill':6,'parry-ultimate':8.6,'archer-basic':2.6,'archer-skill':4.2,'archer-free':3.2,'archer-ultimate':8.2,'archer-after':4.2};
/* ================= painting ================= */
const mk=(a,b)=>{const c=document.createElement('canvas');c.width=a;c.height=b;return c},BG={},TI={parry:['#1a1438','#5a3f8c','#d9a5c8'],archer:['#160c30','#46225f','#c8745a']};
/* backdrop with a tall sky, for the arrow that goes up: 400 x (225+200) */
function paintBg(id){const c=TI[id],o=mk(W,H+SKY),g=o.getContext('2d',{willReadFrequently:true}),F=FL+SKY,l=g.createLinearGradient(0,0,0,F);l.addColorStop(0,'#0b0820');l.addColorStop(.42,c[0]);l.addColorStop(.78,c[1]);l.addColorStop(1,c[2]);g.fillStyle=l;g.fillRect(0,0,W,F);
 const im=g.getImageData(0,0,W,F),q=im.data,B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];for(let y=0;y<F;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4,b=(B[(y%4)*4+x%4]/16-.5)*13;for(let k=0;k<3;k++)q[i+k]=Math.round((q[i+k]+b)/13)*13}g.putImageData(im,0,0);
 for(let i=0;i<120;i++){g.fillStyle=`rgba(255,240,255,${.15+(i*7%10)/16})`;g.fillRect((i*97.3)%W|0,(i*i*13.7)%(F-130)|0,1,1)}
 g.fillStyle='rgba(255,240,210,.55)';g.beginPath();g.arc(318,F-70,25,0,7);g.fill();
 const sp=(x,w,h,col)=>{g.fillStyle=col;g.fillRect(x,F-h,w,h);g.beginPath();g.moveTo(x-1,F-h);g.lineTo(x+w/2,F-h-w*1.1);g.lineTo(x+w+1,F-h);g.fill()};
 for(const[x,w,h]of[[-4,20,60],[34,14,84],[70,22,52],[120,12,72],[150,26,46],[196,16,92],[236,12,58],[262,22,40],[338,18,78],[372,24,56]])sp(x,w,h,c[1]+'aa');for(const[x,w,h]of[[10,14,40],[52,18,58],[100,12,30],[176,14,38],[222,20,54],[286,12,28],[312,14,44],[358,12,36],[386,18,48]])sp(x,w,h,c[0]+'cc');
 g.fillStyle='#150d1c';g.fillRect(0,F,W,H-FL);g.fillStyle=c[1];g.fillRect(0,F,W,1);for(let i=0;i<26;i++){g.fillStyle=`rgba(255,255,255,${.03+(i%3)*.015})`;g.fillRect((i*53)%W,F+3+(i*7)%34,18+i%4*8,1)}return o}
/* the look of an echo: lilac or violet, darker inside */
const tint=(c,vio)=>{const o=mk(c.width,c.height),g=o.getContext('2d');g.drawImage(c,0,0);const d=g.getImageData(0,0,o.width,o.height),q=d.data;for(let i=0;i<q.length;i+=4)if(q[i+3]){const l=(q[i]*.3+q[i+1]*.59+q[i+2]*.11)/255;q[i]=110+l*145;q[i+1]=80+l*160;q[i+2]=225+l*30;if(l<.1)q[i+3]=170}g.putImageData(d,0,0);return o};
const sil=c=>{const o=mk(c.width,c.height),g=o.getContext('2d');g.drawImage(c,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#0d0718';g.fillRect(0,0,o.width,o.height);return o};
function paint(name,T,Z,skipShatter){const F=clips[name](T),id=name.split('-')[0],w=W*Z,h=H*Z,o=mk(w,h),g=o.getContext('2d');BG[id]=BG[id]||paintBg(id);
 const c=F.cam,z=c.z,sx=F.shake?Math.sin(T*97)*F.shake:0,sy=F.shake?Math.cos(T*83)*F.shake*.6:0,vw=W/z,vh=H/z,cx=Math.max(vw/2,Math.min(W-vw/2,c.x)),cy=Math.max(-SKY+vh/2,Math.min(H-vh/2,c.y)),S=Z*z,ox=w/2-(cx+sx)*S,oy=h/2-(cy+sy)*S,cam=(q=g)=>q.setTransform(S,0,0,S,Math.round(ox),Math.round(oy)),un=(q=g)=>q.setTransform(1,0,0,1,0,0);
 g.imageSmoothingEnabled=false;cam();g.drawImage(BG[id],0,-SKY);un();if(F.dark){g.fillStyle=`rgba(8,4,18,${F.dark})`;g.fillRect(0,0,w,h)}
 if(F.sil){const l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,`rgba(38,20,76,${F.sil*.9})`);l.addColorStop(1,`rgba(150,112,214,${F.sil*.85})`);g.fillStyle=l;g.fillRect(0,0,w,h);cam();g.fillStyle=`rgba(13,7,24,${F.sil})`;g.fillRect(-20,FL,W+40,60);un()}
 const glow=[],lay=(C,L0,al)=>{g.save();cam();g.globalAlpha=al;g.translate(L0.dx+L0.px,L0.dy+L0.py);if(L0.rot)g.rotate(L0.rot);if(L0.flip)g.scale(-1,1);g.drawImage(C,-L0.px,-L0.py);g.restore()};
 if(F.b){cam();g.drawImage(F.b.c,0,0);un();glow.push([F.b.e,{dx:0,dy:0,px:0,py:0},.8])}if(F.sX){cam();g.drawImage(F.sX.c,0,-SKY);un();glow.push([F.sX.e,{dx:0,dy:-SKY,px:0,py:0},1])}
 for(const q of F.l){if(q.echo!=null){lay(tint(q.s.c),q,q.echo);glow.push([q.s.e,q,q.echo*.7])}else{lay(q.s.c,q,1);if(F.sil){lay(sil(q.s.c),q,F.sil);if(q.hand)lay(q.s.e,q,1)}glow.push([q.s.e,q,q.hand||!F.sil?1:0])}}
 cam();g.drawImage(F.s.c,0,0);un();glow.push([F.s.e,{dx:0,dy:0,px:0,py:0},1]);
 g.globalCompositeOperation='lighter';const gl=mk(w,h),gg=gl.getContext('2d');gg.imageSmoothingEnabled=false;for(const[C,L0,al]of glow){if(!al)continue;gg.save();cam(gg);gg.globalAlpha=al;gg.translate(L0.dx+L0.px,L0.dy+L0.py);if(L0.rot)gg.rotate(L0.rot);if(L0.flip)gg.scale(-1,1);gg.drawImage(C,-L0.px,-L0.py);gg.restore()}
 for(const[b,a]of[[1.8,.5],[6,.65]]){g.filter=`blur(${b*S}px)`;g.globalAlpha=a;g.drawImage(gl,0,0)}g.filter='none';g.globalAlpha=1;
 cam();for(const q of F.lines||[]){const e=q.grow??1,bx=lerp(q.a[0],q.b[0],e),by=lerp(q.a[1],q.b[1],e);for(const[lw,a,col]of[[13,.22,'#8d6be0'],[4.6,.6,'#c9a8ff'],[1.5,1,'#ffffff']]){g.globalAlpha=Math.min(1,a*q.k*(lw<2?1.6:1));g.strokeStyle=col;g.lineWidth=lw*q.w;g.beginPath();g.moveTo(...q.a);g.lineTo(bx,by);g.stroke()}}un();g.globalAlpha=1;g.globalCompositeOperation='source-over';
 const copy=()=>{const s=mk(w,h);s.getContext('2d').drawImage(o,0,0);return s};
 if(F.split){const k=F.split.k,m=.2,Y=x=>(FL-66+(x-W/2)*m)*Z,s=copy();g.fillStyle='#0a0614';g.fillRect(0,0,w,h);for(const u of[-1,1]){g.save();const X=u*Math.round(k*17)*Z,D=u*Math.round(k*4)*Z;g.beginPath();g.moveTo(X-30*Z,Y(-30)+D);g.lineTo(X+w+30*Z,Y(W+30)+D);g.lineTo(w+40*Z,u<0?-40*Z:h+40*Z);g.lineTo(-40*Z,u<0?-40*Z:h+40*Z);g.clip();g.drawImage(s,X,D);g.restore()}
  g.globalCompositeOperation='lighter';for(const[lw,a,col]of[[20,.25,'#8d6be0'],[7,.6,'#c9a8ff'],[2.2,1,'#ffffff']]){g.globalAlpha=a*F.split.a;g.strokeStyle=col;g.lineWidth=lw*Z*(.25+F.split.a*.75);g.beginPath();g.moveTo(-10,Y(-2));g.lineTo(w+10,Y(W+2));g.stroke()}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
 if(F.shatter&&!skipShatter)pieces(g,name,F.shatter,Z,w,h);
 if(F.flash){g.globalCompositeOperation='lighter';g.fillStyle=`rgba(205,185,235,${F.flash*.75})`;g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over'}return o}
/* the picture, cut into every piece the lines make, falls apart and shows the real one behind */
let held=null;function pieces(g,name,X,Z,w,h){const key=name+Z;if(!held||held.key!==key){const F=clips[name](X.at),c=F.cam,vw=W/c.z,vh=H/c.z,cx=Math.max(vw/2,Math.min(W-vw/2,c.x)),cy=Math.max(-SKY+vh/2,Math.min(H-vh/2,c.y)),S=Z*c.z,sc=(x,y)=>[w/2+(x-cx)*S,h/2+(y-cy)*S];let P=[[[0,0],[w,0],[w,h],[0,h]]];
  for(const q of X.LN){const a=sc(q[0],q[1]),b=sc(q[2],q[3]),sd=p=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]),out=[];for(const poly of P){const A=[],B=[];poly.forEach((p,i)=>{const n=poly[(i+1)%poly.length],u=sd(p),v=sd(n);if(u>=0)A.push(p);if(u<=0)B.push(p);if(u*v<0){const k=u/(u-v),m=[lerp(p[0],n[0],k),lerp(p[1],n[1],k)];A.push(m);B.push(m)}});for(const z of[A,B])if(z.length>2)out.push(z)}P=out}held={key,P,img:paint(name,X.at,Z,1)}}
 const u=X.u,sl=E.out(Math.min(1,u/.16)),fall=Math.max(0,u-.34);held.P.forEach((p,i)=>{const mx=p.reduce((a,b)=>a+b[0],0)/p.length,my=p.reduce((a,b)=>a+b[1],0)/p.length,d=i*2.399,dx=((mx-w/2)*.045+Math.cos(d)*4*Z)*sl+(mx-w/2)*fall*.55,dy=((my-h/2)*.045+Math.sin(d)*4*Z)*sl+fall*fall*(900+i%5*260)*Z/3-fall*(i%4)*22*Z,r=(Math.sin(d*3)*.03)*sl+fall*Math.sin(d*5)*1.6;
  g.save();g.globalAlpha=1-Math.max(0,(u-.85)/.4);g.translate(mx+dx,my+dy);g.rotate(r);g.beginPath();p.forEach((q,j)=>g[j?'lineTo':'moveTo'](q[0]-mx,q[1]-my));g.closePath();g.save();g.clip();g.drawImage(held.img,-mx,-my);g.restore();g.strokeStyle=i%3?'#c9a8ff':'#ffffff';g.lineWidth=Z*.9;g.stroke();g.restore()})}
window.KIT={clips,LEN,frame:paint}})();
