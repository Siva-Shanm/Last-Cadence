/* The moves of the parry hero and the Falter archer, as clips with the game's own foes. Loaded after heroes.js, signature.js, loops.js.
   KIT.clips[name](T) describes one moment, KIT.frame(name, T, Z) paints it. World 400x225, floor at 186 */
(()=>{const N=NH,{K,SW,SH,GY,X0,M,add,curve}=N,{at,bit,on,E}=LP,W=400,H=225,FL=186,SKY=200,PI=Math.PI;
const [,PP]=N.heroes.parry,[,AP]=N.heroes.archer,WHT=WHITE,V=K.fire,L=K.lil,GOLD=R('#d98a2c','#ffc95a','#fff0b8');for(const c of GOLD)EM.add(c);
const world=()=>new Spr(W,H),polar=(p,a,l)=>pt(p,a,l);
/* Her braid is a rope: pinned to the head, pulled by its own weight and the wind, and kept off her back. The whole clip is played once
   without it to learn how her head moves, then the rope is worked out in small steps, so any moment can be painted on its own */
let PROBE=0,CUR=null,CURT=0;const ropes={},turn=(p,c,a)=>{const x=p[0]-c[0],y=p[1]-c[1],k=Math.cos(a),z=Math.sin(a);return[c[0]+x*k-y*z,c[1]+x*z+y*k]};
const ropeOf=name=>{if(ropes[name])return ropes[name];const F=60,n=Math.ceil(LEN[name]*F)+2,tr=[];PROBE=1;for(let i=0;i<n;i++){const a=clips[name](i/F).l.find(q=>q.who==='archer'&&q.echo==null);tr.push({c:[a.dx+a.px,a.dy+a.py],d:[a.dx,a.dy],a:a.rot||0,sx:a.sx??1,h:a.h,ch:a.ch,hip:a.hip,w:a.wind})}PROBE=0;
 const J=13,SEG=3.9,out=[],q=[],old=[],SUB=6,dt=1/F/SUB,g=430;
 const put=(k,p)=>{const v=turn(p,k.c,k.a);return k.sx<0?v:v},root=k=>[put(k,add(k.h,-4,-1)),put(k,add(k.h,-7.6,.4))];
 for(let j=0;j<J;j++){q.push(add(tr[0].h,-7.6,j*SEG));old.push([...q[j]])}
 for(let i=-90;i<n;i++){const k0=tr[Math.max(0,i-1)],k1=tr[Math.max(0,i)];for(let u=1;u<=SUB;u++){const m=u/SUB,mx=(a,b)=>[lerp(a[0],b[0],m),lerp(a[1],b[1],m)],k={c:mx(k0.c,k1.c),a:lerp(k0.a,k1.a,m),sx:k1.sx,h:mx(k0.h,k1.h),ch:mx(k0.ch,k1.ch),hip:mx(k0.hip,k1.hip),w:lerp(k0.w,k1.w,m)},t=(i+m)/F,R=root(k);
   for(let j=0;j<J;j++){const v=[(q[j][0]-old[j][0])*.9875,(q[j][1]-old[j][1])*.9875],f=j/J,gust=Math.sin(t*2.1-j*.32)*16+Math.sin(t*3.7-j*.5+1)*9;old[j]=[...q[j]];q[j][0]+=v[0]+(-k.w*42*(.55+.45*f)+gust*(1+k.w*.35))*dt*dt;q[j][1]+=v[1]+(g-Math.abs(k.w)*9)*dt*dt}
   for(let e=0;e<9;e++){q[0]=[...R[0]];q[1]=[...R[1]];for(let j=1;j<J;j++){const a=q[j-1],b=q[j],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,z=(d-SEG)/d,wa=j<=2?0:.5;if(j>1){a[0]+=dx*z*wa;a[1]+=dy*z*wa;b[0]-=dx*z*(1-wa);b[1]-=dy*z*(1-wa)}}
    /* it is thick: no sharp bends */for(let j=2;j<J;j++){const a=q[j-2],b=q[j],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,min=SEG*1.88;if(d<min){const z=(d-min)/d*.5;if(j>3){a[0]+=dx*z;a[1]+=dy*z}b[0]-=dx*z;b[1]-=dy*z}}
    for(let j=2;j<J;j++){/* her back */const p=turn(q[j],k.c,-k.a);if(p[1]>k.h[1]+3&&p[1]<k.hip[1]+22){const f=clamp((p[1]-k.ch[1])/(k.hip[1]-k.ch[1]),-.6,1.4),lim=lerp(k.ch[0]-7,k.hip[0]-8,f);if(p[0]>lim){p[0]=lerp(p[0],lim,.5);q[j]=turn(p,k.c,k.a)}}if(q[j][1]>FL-6)q[j][1]=FL-6}}}
  if(i>=0)out.push(q.map(p=>{const v=turn(p,k1.c,-k1.a);return[v[0]-k1.d[0],v[1]-k1.d[1]]}))}
 return ropes[name]=out};
const ropeAt=(name,T)=>{const o=ropeOf(name),x=clamp(T*60,0,o.length-1),i=Math.floor(x),a=o[i],b=o[Math.min(o.length-1,i+1)];return a.map((p,j)=>[lerp(p[0],b[j][0],x-i),lerp(p[1],b[j][1],x-i)])};
/* a fighter at x (feet), y above the floor */
const hero=(who,x,p,t,o={})=>{if(who==='archer'&&!PROBE&&CUR)o={...o,rope:ropeAt(CUR,CURT)};const s=new Spr(SW,SH),J=N.heroes[who][0](s,p,t,o);s.done();const dx=x-X0,dy=FL-GY-(o.y||0),w=q=>[q[0]+dx,q[1]+dy];return{who,wind:p.wind||0,s,dx,dy,px:X0,py:GY-40,hand:w(J.hand),tip:w(J.tip),h:w(J.h),ch:w(J.ch),hip:w(J.hip),x}};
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
/* the path a swung blade has just covered: hand, where it pointed a moment ago, where it points now */
const sweep=(s,h,w0,w1,r1=61,th=17,m=L)=>{const d=clamp(w1-w0,-210,210);if(Math.abs(d)<9)return;const A=[],B=[],n=18;for(let i=0;i<=n;i++){const u=i/n,w=w1-d*(1-u);A.push(polar(h,w,r1));B.push(polar(h,w,r1-th*Math.pow(u,.8)))}s.poly([...A,...[...B].reverse()],M(m[0]));for(let i=0;i<n;i++){s.line(...A[i],...A[i+1],m[i>n*.45?2:1]);if(i>n*.3)s.line(...L3(A[i],B[i],.45),...L3(A[i+1],B[i+1],.45),m[1])}};
/* sparks thrown one way */
const cone=(s,x,y,T,t0,dir,spread,n,cols=[WHT,L[2],L[1],L[0]],sp=190,life=.4,len=11)=>{const u=T-t0;if(u<0||u>life)return;const k=u/life;for(let i=0;i<n;i++){const a=dir+((i*.618%1)-.5)*spread,v=sp*(.35+(i*37%10)/11),q=polar([x,y],a,v*u*(1.6-k*.8)),e=polar(q,a+180,len*(1-k)*(.5+(i%3)*.4));s.line(q[0],q[1]+70*u*u,e[0],e[1]+70*u*u,cols[Math.min(cols.length-1,Math.floor(k*cols.length))])}};
const DUST=R('#6a5a94','#9a8ac0','#d2c6ea'),dust=(s,x,T,t0,dir,n=9,col=DUST)=>{const u=T-t0;if(u<0||u>.55)return;const k=u/.55;for(let i=0;i<n;i++){const v=(20+i*37%40)*E.out(k),r=(1.4+i%3)*(1-k)*(k<.15?k/.15:1);if(r>.3)s.ell(x+dir*v,FL-1.5-(i%4)*5*k-r*.5,r,r*.8,col)}};
const L3=N.L3;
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
const cold={lean:-4,hd:-5,lF:7,kF:0,lB:-11,kB:-12,w:674,hF:[-7,8],hB:[9,-6.5],bF:-1,bB:1,wind:3};
const eyeO=(n,open,hot=0)=>({v:1,sig:'eye',n,open,hot});
const HX=112;
/* pose with the weapon on his back until `a`, and again from `b` */
const pose=(keys,T,a,b)=>{const p=at(keys,T);if(T<a||T>=b){p.back=1;p.w=I1.w;delete p.two}else delete p.back;return p};
 /* where the ten shards wait, and when each one flies */
const SHN=[[146,132,.95],[384,66,.9],[150,72,1.1],[338,90,.8],[190,100,.75],[350,56,.7],[204,58,.9],[306,62,1.1],[236,88,1],[266,54,.8]],shT=i=>7.82+i*.055;
const clips={
 /* basic: one long thrust, and his echo lands the same one a beat later */
 'parry-basic'(T){const Fx=274,h1=.72,h2=1.02,x=lerp(HX,190,E.out(bit(T,.5,.7))-E.io(bit(T,1.55,2))),p=pose([[0,I1],[.35,I1],[.5,{...R1,lean:-10,w:96,hF:[6,5],wind:-3}],[.68,{...thrust,hF:[14,3]},'out'],[h1,thrust,'out'],[1.3,{...thrust,wind:7}],[1.6,{...R1,w:120}],[2,I1],[2.6,I1]],T,.36,1.9);
  const s=world(),a=hero('parry',x,p,T,eyeO(3+(T>h1?1:0),.35*bit(T,.6,.7)*(1-bit(T,1.2,1.4)))),l=[foeAt('ringer',Fx,T,T,[[h1],[h2]])];
  if(on(T,h1-.05,h1+.18)){const k=bit(T,h1-.05,h1+.18);for(let i=0;i<7;i++)s.line(lerp(150,230,k)+i*3,FL-58+i*5,a.tip[0]-18+k*20,FL-46+(i-3)*1.4,L[i%3])}
  for(const h of[h1,h2]){burst(s,Fx-10,FL-42,T,h,22,[WHT,L[2],L[1],L[0]],100,.4,8);if(on(T,h,h+.1))star(s,Fx-10,FL-42,12+(T-h)*80,L[2])}
  const g=[];if(on(T,.86,1.4)){const k=T-.86,e=hero('parry',lerp(150,196,E.out(bit(k,0,.14))),at([[0,{...R1,lean:-10}],[.14,thrust,'out'],[.5,thrust]],k),T,eyeO(0,.6));g.push({...e,echo:.75*(1-bit(T,1.2,1.4))})}
  s.done();return{l:[...l,...g,a],s,cam:{x:lerp(200,225,bit(T,.4,.7)-bit(T,1.5,2)),y:118,z:1+.12*(E.io(bit(T,.4,.7))-E.io(bit(T,1.5,2)))},shake:on(T,h1,h1+.12)||on(T,h2,h2+.1)?1.5:0}},

 /* a combo of three, parried three ways: beaten up, turned over in the air, and bitten. Then the counter */
 'parry-counter'(T){const h1=.95,h2=1.62,h3=2.36,fz=2.95,wr=3.2,go=3.62,snap=4.4,P=FP.ringer,Z0=T>=h3&&T<fz;
  const up1={...P.wind,lean:-26,ax:26,ay:88,an:210,sq:-.08},low={...P.strike,ax:-50,ay:26,an:60},mid={...P.strike,lean:26,ax:-46,ay:40,an:86,arm:20},down={...P.strike,lean:38,sq:.25,ax:-44,ay:-4,an:10,arm:-30};
  const f=at([[0,P.idle],[.5,P.idle],[.8,P.wind],[h1-.05,P.wind],[h1,low,'in'],[h1+.04,low],[h1+.16,up1,'out'],[h2-.24,up1],[h2-.05,P.wind],[h2,mid,'in'],[h2+.03,mid],[h2+.14,down,'out'],[h2+.34,down],[h3-.2,P.wind],[h3-.05,{...P.wind,lean:-18}],[h3,mid,'in'],[fz,mid],[wr,{...down,lean:46},'in'],[wr+.2,{...P.falter,lean:-20,sq:-.1}],[snap,{...P.falter,lean:-16}],[snap+.05,P.hit],[snap+.3,P.falter],[5.3,P.falter],[5.7,P.idle]],T);
  const Fx=226+lerp(60,0,E.io(bit(T,.25,.7)))+14*E.out(bit(T,h1,h1+.2))-14*E.io(bit(T,h2-.25,h2-.05))+4*E.out(bit(T,h2,h2+.2))-4*bit(T,h3-.2,h3)-16*E.in(bit(T,fz,wr))+34*E.out(bit(T,wr,wr+.3))+42*E.io(bit(T,5.1,5.6));
  const g0={...G,w:52,lean:6,hF:[11,9],hB:[8,16],wind:2},u1={...G,w:158,lean:-13,hF:[13,-7],hB:[10,2],lF:40,wind:-5},u2={...G,w:248,lean:-9,hF:[6,-6],hB:[9,4],wind:6},
   v0={...G,w:330,lean:-6,hF:[6,2],hB:[0,10],lF:30,kF:-24,lB:-24,kB:-70,wind:10},v1={...G,w:448,lean:16,hd:-8,hF:[17,3],hB:[8,9],lF:44,kF:-4,lB:-40,kB:-62,wind:13},v2={...G,w:424,lean:20,hd:-10,hF:[14,8],hB:[4,13],lF:48,wind:6},
   c0={...G,w:470,lean:-10,hF:[3,3],hB:[7,9],wind:3},c1={...thrust,w:449,hF:[17,0],hB:[3,8],two:1,lean:10,hd:-6,wind:-7},c2={...c1,lean:4,wind:3,lB:-46},wz={...C1,w:398,lean:26,hF:[13,10],hB:[2,14],wind:14},wa={...R1,w:540,lean:-14,hF:[4,-4],wind:4};
  const K1=[[0,I1],[.5,I1],[.72,{...g0,wind:0}],[h1-.06,g0],[h1,u1,'out'],[h1+.24,u2,'out'],[h2-.3,{...u2,w:262}],[h2-.17,v0],[h2,v1,'in'],[h2+.2,v2,'out'],[h3-.2,v2],[h3-.08,c0],[h3,c1,'out'],[fz,c2],[wr,wz,'in'],[go-.04,wa,'out'],[go,wa]],K2=[[go,{...past,w:644}],[snap-.08,{...past,w:644,wind:4}],[snap,{...past,w:644,lean:8,wind:3}],[snap+.32,{...stand,w:884,wind:7},'out'],[5.05,{...stand,w:900,wind:2}],[5.35,I1],[6.2,I1]];
  const p=T<go?pose(K1,T,.56,9):pose(K2,T,0,5.18),ws=t=>T<go?at(K1,Math.max(.72,t)).w:at(K2,Math.max(go,t)).w;
  const y=20*Math.sin(PI*bit(T,h2-.24,h2+.1)),sx=on(T,h2-.24,h2-.02)?Math.cos(2*PI*bit(T,h2-.24,h2-.02)):1;
  const x=T<go?HX-20*E.out(bit(T,h1,h1+.26))+24*E.io(bit(T,h2-.28,h2))-8*E.out(bit(T,h2+.02,h2+.22))+10*E.out(bit(T,h3-.09,h3))-15*E.out(bit(T,h3,h3+.34))+4*bit(T,fz,wr):T<5.1?330:HX,vis=on(T,go-.05,go)||on(T,5.08,5.14)?0:1;
  const bite=on(T,h3-.1,wr)?lerp(1,.5,E.out(bit(T,h3,h3+.07))):0,open=Math.max(bit(T,h1-.04,h1)*(1-bit(T,h1+.18,h1+.36)),bit(T,h2-.08,h2)*(1-bit(T,h2+.2,h2+.36)),bite,bit(T,wr,go)*(1-E.in(bit(T,snap-.1,snap))));
  const s=world(),a={...hero('parry',x,p,T,{...eyeO(T<h1?3:T<h2?4:T<h3?5:7,open,on(T,h3,snap)||on(T,h1,h1+.12)||on(T,h2,h2+.12)?1:0),y}),sx},fo=foe('ringer',Fx,f,Z0?h3+(T-h3)*.1:T,{flash:on(T,snap,snap+.05),sh:Z0?Math.sin(T*70)*.8*(1-bit(T,h3,fz)):0}),w1=ws(T);
  if(vis&&sx>.9)sweep(s,a.hand,ws(T-.05),w1);
  /* 1: the anchor is beaten up into the air and he slides back */
  const c1p=[156,FL-34];cone(s,...c1p,T,h1,150,70,34);if(on(T,h1,h1+.12))star(s,...c1p,18+(T-h1)*140,WHT);for(const w of[0,.05])if(on(T,h1+w,h1+.3))ring(s,...c1p,6+(T-h1-w)*210,L[w?0:2],1,w?1:2);dust(s,x-6,T,h1,-1,14);if(on(T,h1,h1+.5))s.line(x+8,FL-1,HX+14,FL-1,L[1]);
  /* 2: a turn in the air, the blade comes round and knocks it into the floor */
  const c2p=[172,FL-44];cone(s,...c2p,T,h2,35,80,40);if(on(T,h2,h2+.12))star(s,...c2p,20+(T-h2)*150,WHT);if(on(T,h2,h2+.3))ring(s,...c2p,6+(T-h2)*230,L[2],1,2);if(on(T,h2+.1,h2+.6)){cone(s,178,FL-3,T,h2+.12,180,150,26,[GOLD[2],GOLD[1],GOLD[0]],130,.4,7);dust(s,178,T,h2+.12,-1,10);dust(s,182,T,h2+.12,1,10)}
  /* 3: the lids close on it. Everything stops */
  const c3p=add(polar(a.hand,p.w,39),0,0);if(Z0){const u=T-h3;cone(s,...c3p,h3+.05+u*.09,h3,90,200,46,[WHT,L[2]],230,.5,15);if(u<.1)star(s,...c3p,44-u*200,WHT);ring(s,...c3p,16+u*50,L[2],1,2);ring(s,...c3p,30+u*90,L[0]);for(let i=0;i<5;i++)s.line(x-30-i*3+u*6,FL-30-i*9,x-52-i*7,FL-30-i*9,L[i%3])}dust(s,x-8,T,h3,-1,16);
  if(on(T,wr-.02,wr+.6)){cone(s,186,FL-3,T,wr,180,170,50,[WHT,L[2],L[1],L[0]],210,.45,10);dust(s,184,T,wr,-1,13);dust(s,190,T,wr,1,13);if(on(T,wr,wr+.25))ring(s,186,FL-2,(T-wr)*330,L[2],.28,2)}
  if(on(T,wr+.05,go))for(let i=0;i<26;i++){const k=(T*2+i*.37)%1,q=polar(polar(a.hand,p.w,40),i*47,lerp(44,3,k));s.line(...q,...polar(q,i*47,6*(1-k)),L[k>.6?2:1])}
  /* the counter: one line through everything. The hit comes late */
  let lines=[];if(T>=go-.05&&T<snap+.25)lines.push({a:[0,FL-41],b:[W,FL-47],k:T<go+.1?1:.34*(1-bit(T,snap,snap+.25)),w:T<go+.1?1:.35});
  if(T>=snap){burst(s,Fx-2,FL-42,T,snap,70,[WHT,L[2],L[1],L[0]],210,.6,14);if(T<snap+.3)for(let i=0;i<4;i++)slash(s,Fx-2,FL-42,[70,118,20,150][i],170,5,(T-snap-i*.03)/.22,L);if(on(T,snap,snap+.4))ring(s,Fx-2,FL-42,(T-snap)*240,L[1],1,2)}
  s.done();const g=[];if(on(T,go,go+.4))for(let i=0;i<5;i++){const e=hero('parry',140+i*42,{...thrust,wind:12},T+i,eyeO(0,1));g.push({...e,echo:.6*(1-bit(T,go+i*.05,go+.4))})}
  /* echoes: each parry leaves the pose of its own moment behind */
  for(const[h,q,X,yy]of[[h1,u1,HX,0],[h2-.09,v0,HX-12,18],[h3,c1,HX+10,0]])if(on(T,h+.03,h+.5))g.push({...hero('parry',X,q,h,{...eyeO(0,.8),y:yy}),echo:.55*(1-bit(T,h+.1,h+.5))});
  const z=bit(T,h3-.02,h3+.05)*(1-E.io(bit(T,fz,wr))),zz=.16*bit(T,.6,.9)*(1-bit(T,go-.1,go)),pk=[h1,h2].reduce((q,h)=>q+.14*bit(T,h-.02,h+.02)*(1-E.io(bit(T,h+.05,h+.35))),0);
  return{l:[fo,...g,...(vis?[a]:[])],s,lines,sil:on(T,h3,h3+.16)?1:on(T,go+.1,snap)?.75:0,cam:{x:lerp(lerp(200,170,Math.max(zz/.16,pk/.14)),160,z),y:lerp(lerp(118,124,zz/.16),134,z),z:1+zz+pk+z*.72+.1*bit(T,go,snap)*(1-bit(T,snap,snap+.4))},flash:on(T,h3,h3+.04)||on(T,go-.02,go+.03)||on(T,snap,snap+.05)?.7:on(T,h1,h1+.035)||on(T,h2,h2+.035)?.42:0,shake:on(T,snap,snap+.25)||on(T,h1,h1+.12)||on(T,h2,h2+.14)||on(T,wr,wr+.18)?3:0,dark:T>go&&T<snap+.2?.5:Z0?.35:.18*bit(T,.6,.9)*(1-bit(T,5,5.3))}},

 /* skill: he lets go of the weapon. It stands behind him by itself with its eye open and parries on its own. Then, on his turn, the release:
    two cuts are the lids of a great eye, it opens round them all, and shuts */
 'parry-skill'(T){const P=[2.15,2.75,3.3],grab=3.75,cut=4.75,lid=cut+.16,opn=cut+.32,shut=5.55,EX=296,EY=FL-46,foes=[['cantor',252,.4],['ringer',302,1.2],['clapper',352,2]];
  const ST={lean:-3,hd:5,lF:8,kF:0,lB:-13,kB:-15,hF:[8,-4],hB:[-8,10],bF:1,bB:1,wind:11,lift:16,back:1,grip:[-4,-7],w:180},WU={lean:-14,hd:10,lF:38,kF:-2,lB:-30,kB:-40,w:256,hF:[-3,3],hB:[9,9],bF:1,bB:1,wind:5,lift:6},CT={...C1,w:92,wind:15,lift:0},
   I0={...I1,lift:0},AF={...past,w:300,lean:4,hd:-6,lF:30,lB:-24,kB:-34,wind:8,lift:0};
  /* what his body does: almost nothing. He tilts his head, turns a shoulder */
  const body=[[0,I0],[.4,I0],[.62,{...stand,w:240,hF:[13,-6],wind:3,lift:0},'out'],[.95,{...stand,w:540,hF:[9,-12],wind:3,lift:6}],[1.25,ST,'out'],[P[0]-.1,ST],[P[0],{...ST,lean:-7,hd:-6,wind:15},'out'],[P[0]+.35,ST],[P[1]-.1,ST],[P[1],{...ST,lean:4,hd:10,wind:6,hF:[11,-7]},'out'],[P[1]+.35,ST],[P[2]-.1,ST],[P[2],{...ST,lean:-8,hd:0,wind:16},'out'],[grab-.12,ST],[grab,{...ST,hF:[4,-14]},'out'],[grab+.3,WU,'out'],[cut-.12,{...WU,lean:-18,wind:9,lift:12}],[cut,CT,'out'],[lid-.03,{...CT,w:60,wind:12}],[lid+.03,{...CT,w:112,hF:[17,0],wind:15},'out'],[shut-.12,{...CT,w:112,hF:[17,0],wind:8},'lin'],[shut,AF,'out'],[6.2,{...AF,wind:3}],[6.6,{...stand,w:574,wind:2,lift:0}],[6.8,I0],[7.6,I0]],p=at(body,T);
  /* where the weapon is while nobody holds it: over his head, or wherever the next blow comes from */
  const HV=[-4,-7,180],W0=[[.95,-4,-7,180],[P[0]-.1,...HV],[P[0],24,8,140],[P[0]+.12,24,2,150],[P[0]+.42,-4,-7,540],[P[0]+.421,...HV],[P[1]-.12,...HV],[P[1],22,-4,56],[P[1]+.1,24,0,40],[P[1]+.42,-4,-7,-180],[P[1]+.421,...HV],[P[2]-.09,...HV],[P[2],24,4,215],[P[2]+.1,24,2,205],[P[2]+.38,-4,-7,540],[P[2]+.381,...HV],[9,...HV]],fl=t=>{let i=0;while(i+1<W0.length&&W0[i+1][0]<=t)i++;const a=W0[i],b=W0[Math.min(W0.length-1,i+1)],k=a===b?0:E.out((t-a[0])/(b[0]-a[0]));return[1,2,3].map(j=>lerp(a[j],b[j],clamp(k,0,1)))};
  const free=on(T,.95,grab),near=P.some(h=>on(T,h-.08,h+.2));if(free){const q=fl(T);p.grip=[q[0],q[1]+(near?0:Math.sin(T*2.4)*1.6)];p.w=q[2];if(near)delete p.back;else p.back=1}else{delete p.grip;if(T<.44||T>=6.72){p.back=1;p.w=I1.w}else delete p.back;if(on(T,cut-.02,shut-.05))p.two=1;else delete p.two}
  const k0=E.out(bit(T,1.1,1.45))*(1-bit(T,grab,grab+.2)),n=3+P.filter(h=>T>=h).length*2,open=T<shut-.06?Math.max(.8*E.out(bit(T,1.05,1.4))*(1-bit(T,grab,grab+.1)),...P.map(h=>bit(T,h-.06,h)*(1-bit(T,h+.2,h+.4))),E.out(bit(T,grab+.75,cut))):0;
  const x=HX+lerp(0,44,E.out(bit(T,cut-.1,cut+.03)))+lerp(0,16,E.out(bit(T,lid-.03,lid+.05)))-60*E.io(bit(T,6.25,6.6)),s=world(),b=world(),a=hero('parry',x,p,T,eyeO(Math.min(10,n),open,free||on(T,grab,shut)?1:0)),gw=free?add(a.ch,...p.grip):a.hand;
  /* smear of the blade, held or not */
  if(free&&near)sweep(s,gw,fl(T-.045)[2],p.w);else if(!free&&on(T,.5,6.7)){const q=at(body,T-.045);if(Math.abs(q.w-p.w)<200)sweep(s,a.hand,q.w,p.w,61,on(T,cut-.1,cut+.1)?26:15)}
  /* an eye opens on the floor under him, slivers turn round him */
  if(k0>.02){const cy=FL+13,rx=62*k0,lx=i=>HX-rx+i/30*2*rx,oy=i=>Math.sin(PI*i/30)*10*k0;for(let i=0;i<30;i++){s.line(lx(i),cy-oy(i),lx(i+1),cy-oy(i+1),L[2]);s.line(lx(i),cy+oy(i),lx(i+1),cy+oy(i+1),L[1])}for(let i=3;i<28;i+=3){const d=(i-15)*.5;s.line(lx(i),cy-oy(i)-1,lx(i)+d,cy-oy(i)-5*k0,L[0]);s.line(lx(i),cy+oy(i)+1,lx(i)+d,cy+oy(i)+4*k0,L[0])}ring(s,HX,cy,17*k0,L[1],.42);ring(s,HX,cy,(9+Math.sin(T*3))*k0,L[2],.42);
   for(let i=0;i<10;i++){const an=i*36+T*70,q=[HX+Math.sin(an*.01745)*34*k0,FL-34+Math.cos(an*.01745)*9-(i%2)*6],lit=i<n;if(Math.cos(an*.01745)>-.2)s.poly([[q[0],q[1]-4],[q[0]+1.6,q[1]],[q[0],q[1]+4],[q[0]-1.6,q[1]]],lit?L:K.lildeep)}
   for(let i=0;i<16;i++){const k=(T*.55+i*.31)%1;s.px(HX+Math.sin(i*2.4)*46,FL-2-k*70,L[k<.4?1:0])}}
  for(const w of[0,.1])if(on(T,1.1+w,1.6+w))ring(s,HX,FL-46,(T-1.1-w)*330,L[w?0:2],1,w?1:2);if(on(T,1.08,1.2))star(s,a.ch[0]-4,a.ch[1]-46,26-(T-1.08)*120,WHT);
  /* threads: everyone is looking at him now */const thr=[];
  if(on(T,1.35,3.5)){const k=E.out(bit(T,1.35,1.6))*(1-bit(T,3.35,3.5)),e=[a.ch[0]-4,a.ch[1]-46];for(const[id,fx,ph]of foes){const q=[fx-6,FL-(id==='cantor'?66:id==='ringer'?56:42)];thr.push({a:e,b:q,k:.3*k*(.8+.2*Math.sin(T*9+ph)),w:.22,grow:k});if(k>.8){const yy=q[1]-26+Math.sin(T*4+ph)*1.5;s.poly([[q[0]+4,yy-4],[q[0]+7,yy],[q[0]+4,yy+4],[q[0]+1,yy]],L)}}}
  /* what comes at him: a note, the clapper itself, two notes at once */
  const note=(h,y0,y1,i)=>{if(on(T,h-.4,h)){const u=bit(T,h-.4,h);for(let k=0;k<9;k++){const v=Math.max(0,u-k*.03);s.ell(lerp(236,144,v),lerp(y0,y1,v)-Math.sin(v*PI)*8*i,3.4-k*.35,3.4-k*.35,k<3?GOLD:K.blood)}}if(on(T,h,h+.35)){const u=(T-h)/.35,q=polar([146,y1],i>0?152:118,u*170);for(let k=0;k<5;k++)s.ell(...polar(q,i>0?152:118,-k*5),(2.6-k*.4)*(1-u*.6),(2.6-k*.4)*(1-u*.6),GOLD)}};
  note(P[0],FL-64,FL-42,1);note(P[2],FL-70,FL-52,1);note(P[2]+.05,FL-58,FL-34,-1);
  P.forEach((h,i)=>{const q=[146,FL-[42,46,44][i]];cone(s,...q,T,h,[95,95,95][i],150,34);if(on(T,h,h+.11))star(s,...q,20+(T-h)*160,WHT);if(on(T,h,h+.3))ring(s,...q,6+(T-h)*230,L[2],1,2)});
  /* the release */
  if(on(T,grab,cut-.05))for(let i=0;i<44;i++){const k=(T*1.7+i*.37)%1,q=polar(polar(a.hand,p.w,40),i*47,lerp(62,3,k));s.line(...q,...polar(q,i*47,8*(1-k)),L[k>.6?2:1])}
  if(on(T,grab,grab+.14))star(s,...a.hand,24-(T-grab)*120,WHT);
  dust(s,HX,T,cut-.06,-1,16);dust(s,x-10,T,lid,-1,12);
  const R0=99,oh=e=>k=>Math.sin(PI*k)*(1.5+45*e),eo=E.out(bit(T,opn,opn+.18))*(1-E.in(bit(T,shut-.07,shut)));
  const lidline=(u,from,k,al)=>{const A=[],B=[],h=oh(eo);for(let i=0;i<=40*k;i++){const j=from>0?i/40:1-i/40,X=EX-R0+j*2*R0,Y=EY+u*h(j)-(j-.5)*8,th=(2+Math.sin(PI*j)*9)*al;A.push([X,Y]);B.push([X+(j-.5)*8*al,Y+u*th])}if(A.length>1){s.poly([...A,...[...B].reverse()],L);for(let i=0;i+1<A.length;i++)s.line(...A[i],...A[i+1],L[2]);for(let i=4;i<A.length;i+=4){const d=(A[i][0]-EX)*.16;s.poly([add(B[i],-3,0),add(B[i],d,u*(5+9*eo)*al),add(B[i],3,0)],L)}}};
  if(on(T,opn,shut))sky(b,EX,EY,eo*1.12,T,1.29);
  if(on(T,cut,shut+.02))lidline(-1,1,E.out(bit(T,cut,cut+.1)),lerp(1.5,.55,bit(T,cut+.05,opn)));if(on(T,lid,shut+.02))lidline(1,-1,E.out(bit(T,lid,lid+.1)),lerp(1.5,.55,bit(T,lid+.05,opn+.05)));
  const lines=[...thr];if(on(T,shut-.01,shut+.4)){const u=bit(T,shut+.06,shut+.4);lines.push({a:[EX-190,EY+7],b:[EX+190,EY-7],k:1-u,w:1.5*(1-u)+.2})}
  if(T>=shut){foes.forEach(([,X],i)=>{burst(s,X-2,FL-42,T,shut+i*.03,46,[WHT,L[2],L[1],L[0]],190,.55,13);if(on(T,shut,shut+.3))slash(s,X-2,FL-42,[60,120,75][i],120,4,(T-shut-i*.04)/.2,L)});for(const w of[0,.08])if(on(T,shut+w,shut+.5))ring(s,EX,EY,(T-shut-w)*420,L[w?0:2],.5,2);dust(s,EX-60,T,shut,-1,14);dust(s,EX+40,T,shut,1,14)}
  /* the foes. The clapper jumps at him and gets sent home */
  const h1=P[1],l=foes.map(([id,X,ph])=>{let x2=X,yy=0,rot=0,pp=null;if(id==='clapper'){if(on(T,h1-.55,h1)){const u=bit(T,h1-.5,h1);x2=lerp(X,172,u);yy=Math.sin(PI*Math.min(1,u*.86))*58;pp=u<.6?FP.clapper.wind:FP.clapper.strike}else if(on(T,h1,h1+.6)){const u=E.out(bit(T,h1,h1+.5));x2=lerp(172,X,u);yy=Math.sin(PI*(.14+.86*u))*46;rot=PI*4*u;pp=FP.clapper.hit}}const q=pp?foe(id,x2,pp,T,{flash:on(T,h1,h1+.05)}):foeAt(id,X,on(T,opn,shut)?opn:T,T+ph,[[shut,1]],{up:6.7});return{...q,dy:q.dy-yy,rot}});
  s.done();b.done();
  /* every parry leaves an echo standing. On his turn they step into him, one after the other */
  const g=[],EP=[{...G,w:150},{...R1,w:96,lean:-6},{...stand,w:206,hF:[12,-6]}];P.forEach((h,i)=>{const back=[-30,-52,-74][i],t1=grab+.22+i*.17;if(on(T,h,t1+.14)){const k=bit(T,t1,t1+.14);g.push({...hero('parry',HX+back*(1-E.in(k)),{...EP[i],wind:lerp(4,14,k),lift:8},T+i*2,eyeO(0,.6)),echo:.62*bit(T,h,h+.12)*(.8+.2*Math.sin(T*3+i))})}});
  /* and swing with him */if(on(T,cut,cut+.5))[0,1,2].forEach(i=>g.push({...hero('parry',x-20-i*22,{...CT,w:[120,92,64][i]},T+i,eyeO(0,1)),echo:.6*(1-bit(T,cut+.08+i*.05,cut+.5))}));
  const mg=[0,1,2].map(i=>grab+.36+i*.17),z=E.io(bit(T,.95,1.3))*(1-E.io(bit(T,1.7,2.0))),z2=E.io(bit(T,grab-.05,grab+.3))*(1-E.out(bit(T,cut-.1,cut+.02))),z3=E.io(bit(T,opn,shut-.05))*(1-E.out(bit(T,shut,shut+.12)));
  return{b,lines,l:[...l,...g,a],s,sil:on(T,opn+.1,shut)?.0:0,cam:{x:lerp(lerp(lerp(200,HX+34,z),HX+16,z2),EX-40,z3),y:lerp(lerp(lerp(114,FL-52,z),FL-46,z2),FL-50,z3),z:1+.52*z+.8*z2+.06*z3},dark:Math.max(.42*bit(T,1,1.3)*(1-bit(T,grab,grab+.2)),.66*bit(T,grab,grab+.3)*(1-bit(T,shut+.1,6.2))),flash:on(T,shut,shut+.05)?.95:on(T,cut,cut+.04)?.6:on(T,lid,lid+.03)?.4:mg.some(h=>on(T,h,h+.04))?.3:P.some(h=>on(T,h,h+.03))?.35:on(T,1.08,1.12)?.4:0,shake:on(T,shut,shut+.32)?5:on(T,cut,cut+.1)||on(T,lid,lid+.1)||P.some(h=>on(T,h,h+.1))?2.6:0}},

 /* ultimate: a cut for every stored parry, each by an echo of himself. The cuts stay. Then the eye shuts */
 'parry-ultimate':T=>ult(T,0),
 /* the same ultimate, told another way. While the eye is open the world is dark and you only see what a sound has just passed over.
    The ten biggest shards do not fall: each keeps one of his echoes, waits through the cold stance, and goes in when he flicks the blade */
 'parry-ultimate-echo':T=>ult(T,1),

/* ================= Falter archer ================= */
 'archer-basic'(T){const Fx=290,sh=[.78,1.14];return volley(T,{sh,foes:[['ringer',Fx,0]],to:()=>[Fx-8,FL-44],cad:[[.86,.72],[1.22,.48]],end:1.7,fr:.08})},
 /* skill: five arrows. One flat, one over the top, one out of a turn: that one empties its Cadence. The three stay stuck in it.
    Then she jumps and sends the last two off together, wound round each other, and everything goes off at once */
 'archer-skill'(T){const Fx=292,sh=[.72,1.02,1.58],fr=[.08,.2,.08],brk=1.66,jp=1.9,go=2.72,hit=go+.15,end=3.9,D=AP.draw,I=AP.idle,A={...AP.air,up:0},rl=d=>({...d,pull:0,lean:d.lean-5,wind:14});
  const d1=D,d2={...D,w:122,lean:-13,hd:12,hB:[14,-8],lF:22,lB:-30},d3={...D,w:90,lean:7,hd:-4,lF:50,kF:4,lB:-40,kB:-54,hB:[17,0]},aim={...A,w:70,lean:-14,lF:46,kF:-24,lB:-10,kB:-74};
  const p=at([[0,I],[.35,I],[sh[0]-.1,d1,'out'],[sh[0],d1],[sh[0]+.03,rl(d1),'out'],[sh[1]-.07,d2],[sh[1],d2],[sh[1]+.03,rl(d2),'out'],[1.24,{...I,lF:20,kF:-20,lB:-10,kB:-40,wind:9}],[1.46,{...d3,pull:.6}],[sh[2]-.02,d3,'out'],[sh[2]+.03,rl(d3),'out'],[jp-.08,{...I,lean:9,lF:36,kF:-18,lB:-20,kB:-46,wind:4}],[jp+.2,{...aim,pull:.2},'out'],[2.4,aim],[go,{...aim,lean:-18}],[go+.03,{...aim,pull:0,lean:-24,wind:15}],[3.12,{...D,pull:0,lF:44,lB:-36,kB:-50,wind:9},'in'],[3.5,I],[5,I]],T);
  p.arrow=on(T,.5,sh[0])||on(T,sh[0]+.1,sh[1])||on(T,1.3,sh[2])||on(T,2.15,go)?1:0;
  const tw=bit(T,1.16,1.46),y=50*E.out(bit(T,jp,jp+.42))*(1-E.in(bit(T,go+.1,3.12)))+9*Math.sin(PI*tw)+(on(T,2.3,go)?Math.sin(T*5):0),x=HX+6*E.out(bit(T,.86,1))+18*E.out(bit(T,1.2,1.5))-34*E.out(bit(T,jp,jp+.42))-8*E.out(bit(T,go,go+.12))+18*E.io(bit(T,3.12,3.5)),s=world(),a={...hero('archer',x,p,T,{v:0,y,hot:on(T,2.3,go+.05)?1:0}),sx:tw>0&&tw<1?Math.cos(2*PI*tw):1};
  if(tw>0&&tw<1){for(let i=0;i<26;i++){const an=i*14+T*1100,c=Math.cos(an*.01745);s.px(x+Math.sin(an*.01745)*(26+i%3*3),FL-40-y+c*7+(i%4-1.5)*9,V[i%3])}ring(s,x,FL-3,14+tw*26,V[1],.22)}
  dust(s,x-6,T,sh[2]-.08,-1,9);dust(s,x,T,jp,-1,9);dust(s,x,T,jp,1,7);dust(s,x-4,T,3.12,-1,14);
  const st=[[Fx-14,FL-50],[Fx-2,FL-66],[Fx-10,FL-36]],br=T>=brk&&T<end-.3;
  sh.forEach((h,i)=>shot(s,i===1?[x+30,FL-60]:[lerp(HX+34,HX+58,i/2),FL-46],st[i],T,h,fr[i],{bow:i===1?44:0,big:i===2?1.8:1.1,fat:i===2?1.8:1.2}));
  /* the arrows that stay in it */const f=foeAt('ringer',Fx,T,T,[[sh[0]+fr[0]],[sh[1]+fr[1]],[brk,1],[hit,1],[hit+.1,1],[hit+.18,1]],{up:end}),sq=T<brk?1:lerp(1,.62,E.out(bit(T,brk,brk+.3)));
  sh.forEach((h,i)=>{const h2=h+fr[i],off=hit+.06+i*.06,q=[st[i][0]+4,FL-(FL-st[i][1])*sq];if(on(T,h2,off)){const an=[90,40,96][i],pl=.5+.5*Math.sin(T*14+i),e=polar(q,an+180,17);s.line(...q,...e,V[2]);s.line(q[0],q[1]+1,e[0],e[1]+1,V[1]);s.poly([e,polar(e,an+150,5),polar(e,an+180,2),polar(e,an+210,5)],V);if(T>brk)ring(s,...q,2+pl*4,V[pl>.5?2:1])}if(T>=off){burst(s,...q,T,off,20,[WHT,V[2],V[1]],130,.4,9);if(T<off+.09)star(s,...q,20,WHT)}});
  /* she gathers light for the last two */
  if(on(T,2.15,go)){const k=bit(T,2.15,go),q0=add(a.hand,6,2);for(let i=0;i<46;i++){const u=(T*1.7+i*.37)%1,q=polar(q0,i*37,lerp(54,2,u));s.line(...q,...polar(q,i*37,7*(1-u)),V[u>.6?2:1])}ring(s,...q0,34*(1-k)+4,V[2]);ring(s,...q0,52*(1-k)+4,V[0]);for(const g of[-1,1]){const q=N.Q(add(a.hand,0,0),p.w),e=q(16,g*5*k);s.line(...q(-8,g*2),...e,V[2]);arrow(s,...e,p.w,6)}}
  /* the pair */const A0=[HX-2,FL-92],B0=[Fx-4,FL-34],ax=Math.atan2(B0[0]-A0[0],B0[1]-A0[1])/.01745;if(on(T,go,go+.42)){const u=bit(T,go,hit),fade=bit(T,hit,go+.42);for(const g of[-1,1]){let e=null;for(let i=0;i<=70;i++){const k=i/70;if(k>u)break;if(k<fade)continue;const q=polar([lerp(A0[0],B0[0],k),lerp(A0[1],B0[1],k)],ax+90,g*Math.sin(k*PI*5)*11*(1-k*.6));if(e){s.line(...e,...q,V[g>0?2:1]);s.line(e[0],e[1]+1,q[0],q[1]+1,V[g>0?1:0])}e=q}if(u<1&&e)arrow(s,...e,ax,14,2)}}
  if(on(T,go,go+.25))ring(s,...A0,(T-go)*230,V[2],1,2);
  if(T>=hit){burst(s,...B0,T,hit,80,[WHT,V[2],V[1],V[0]],250,.6,15);if(T<hit+.14)star(s,...B0,58-(T-hit)*220,WHT);for(const w of[0,.09,.18])if(on(T,hit+w,hit+.6))ring(s,...B0,(T-hit-w)*270,V[w?0:2],1,2);for(let i=-3;i<4;i++){const u=T-hit,k=Math.max(0,1-u/.45);if(k)s.poly([[Fx+i*13-4*k,FL],[Fx+i*17,FL-(96-Math.abs(i)*20)*k*Math.min(1,u*16)],[Fx+i*13+4*k,FL]],V)}dust(s,Fx-20,T,hit,-1,12);dust(s,Fx+20,T,hit,1,12)}
  bar(s,Fx,FL-88,T<sh[0]+fr[0]?1:T<sh[1]+fr[1]?.7:T<brk?.36:T<end?0:1,T,brk);s.done();
  const z=E.io(bit(T,jp,2.4))*(1-E.out(bit(T,go,go+.1))),z2=E.out(bit(T,go,hit))*(1-E.io(bit(T,3.1,3.6)));
  return{l:[f,a],s,cam:{x:lerp(lerp(200,140,z),206,z2),y:lerp(lerp(118,96,z),122,z2),z:1+.55*z+.08*z2},dark:br?.6*bit(T,brk,brk+.15)*(1-bit(T,3.2,3.6)):0,flash:on(T,hit,hit+.05)?.85:on(T,go,go+.03)?.4:on(T,brk,brk+.04)?.4:0,shake:on(T,hit,hit+.35)?4.5:sh.some((h,i)=>on(T,h+fr[i],h+fr[i]+.08))?1.6:0}},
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
  return{l:[f,...g,a],s,cam:{x:200,y:118,z:1.06},dark:.42,flash:sh.some(h=>on(T,h+.2,h+.24))?.25:0,shake:sh.some(h=>on(T,h+.2,h+.4))?1.6:0}},
 /* her skill while the mask is shut: she flies over it, and the arrows stop in the air and wait, all of them aimed at it. When she draws the last one, they go in */
 'archer-after-skill'(T){const Fx=290,C=[Fx,FL-44],sh=[.62,.86,1.1,1.34],full=2.05,go=2.7,hit=go+.09,s=world(),D={...AP.draw,lF:30,kF:-14,lB:-14,kB:-50},rl={...D,pull:.05,wind:14};
  const pos=t=>{const K0=[[0,HX,5],[.4,HX,5],[sh[0],142,48],[sh[1],168,76],[sh[2],192,92],[sh[3],212,100],[1.7,206,106],[go,204,104],[go+.12,192,112],[3.1,190,108],[3.9,HX,5],[9,HX,5]];let i=0;while(i+1<K0.length&&K0[i+1][0]<=t)i++;const a=K0[i],b=K0[Math.min(i+1,K0.length-1)],k=a===b?0:(t-a[0])/(b[0]-a[0]),e=i===1||i===8||i===9?E.io(k):k;return[lerp(a[1],b[1],e),lerp(a[2],b[2],e)]};
  const[x,y0]=pos(T),y=y0+Math.sin(T*3)*1.5,aim=t=>{const q=pos(t);return Math.atan2(C[0]-q[0]-16,C[1]-(FL-q[1]-46))/.01745},ks=[[0,hover],[.38,hover]];sh.forEach(h=>ks.push([h-.05,{...D,w:aim(h),wind:10},'out'],[h,{...D,w:aim(h),wind:10}],[h+.03,{...rl,w:aim(h)},'out']));ks.push([1.75,{...hover,w:aim(1.7),wind:3}],[full,{...D,w:aim(go),lean:4,wind:2},'out'],[go,{...D,w:aim(go),lean:8,wind:2}],[go+.03,{...rl,w:aim(go),lean:-10,wind:12},'out'],[3.2,{...hover,wind:4}],[3.9,{...hover,wind:7}],[5,hover]);
  const p=at(ks,T);p.arrow=sh.some(h=>on(T,h-.14,h))||on(T,1.85,go)?1:0;const a=hero('archer',x,p,T,{v:0,y,mask:2,hot:1}),g=[];if(on(T,.42,1.7)||on(T,3.2,3.9))for(const d of[.07,.14,.21]){const q=pos(T-d);if(Math.hypot(q[0]-x,q[1]-y0)>5)g.push({...hero('archer',q[0],p,T,{v:0,y:q[1],mask:2,hot:1}),echo:.42-d*1.3})}
  /* twelve arrows, three a shot, stop round it */
  const N2=12,brk=full+.2+5*.045+.07;for(let i=0;i<N2;i++){const h=sh[Math.floor(i/3)]+(i%3)*.03,an=(i*5%12)*(206/11)+77,slot=polar(C,an,70+3*Math.sin(T*5+i)),q0=pos(h),A=[q0[0]+18,FL-q0[1]-44],t1=full+.2+i*.045;/* angle 180 is up */
   if(T<h)continue;if(T<t1){const u=E.out(bit(T,h,h+.24)),q=[lerp(A[0],slot[0],u),lerp(A[1],slot[1],u)-Math.sin(u*PI)*14],ta=u<1?Math.atan2(slot[0]-A[0],slot[1]-A[1])/.01745:0,tq=E.out(bit(T,h+.2,h+.4)),want=an+180,cur=u<1||tq<1?lerp(want+(((ta-want)%360+540)%360-180),want,tq):want;arrow(s,...q,cur,u<1?34:19,1.5);if(on(T,h+.24,h+.36))ring(s,...slot,(T-h-.24)*90,V[2])}
   else if(T<t1+.07){const u=(T-t1)/.07;arrow(s,...polar(C,an,lerp(70,6,u)),an+180,58,1.7)}else{const z=t1+.07>=brk?1.7:1;burst(s,...polar(C,an,8),T,t1+.07,10*z,[WHT,V[2],V[1],V[0]],90*z,.35,7*z);if(T<t1+.14)star(s,...polar(C,an,8),13*z,V[2])}}
  /* the circle that holds them */if(on(T,1.3,full+.75)){const k=E.out(bit(T,1.3,1.7)),o=1-bit(T,full+.2,full+.75);for(let i=0;i<360*k;i+=2)if((i+Math.floor(T*40))%12<7)s.px(...polar(C,i,70*o+4),V[0]);for(let i=0;i<360*k;i+=3)s.px(...polar(C,-i,84*o+4),V[i%2])}
  /* the last one */
  if(on(T,full,go)){const q0=polar(a.hand,p.w,14),k=bit(T,full,go);for(let i=0;i<46;i++){const u=(T*1.7+i*.37)%1,q=polar(q0,i*37,lerp(58,2,u));s.line(...q,...polar(q,i*37,7*(1-u)),V[u>.6?2:1])}ring(s,...q0,40*(1-k)+4,V[2],1,2)}
  if(on(T,go,go+.4)){const q=a.hand,k=1-bit(T,hit,go+.4);for(let j=-3;j<=3;j++)if(Math.abs(j)<=3*k)s.line(q[0]+j,q[1],C[0]+j,C[1],V[Math.abs(j)<1.5?2:Math.abs(j)<2.5?1:0]);if(T<hit)arrow(s,...N.L3(q,C,bit(T,go,hit)),aim(go),60,3.4)}
  if(T>=hit){burst(s,...C,T,hit,100,[WHT,V[2],V[1],V[0]],290,.65,16);if(T<hit+.16)star(s,...C,74-(T-hit)*240,WHT);for(const w of[0,.08,.17])if(on(T,hit+w,hit+.65))ring(s,...C,(T-hit-w)*310,V[w?0:2],1,2);for(let i=-6;i<7;i++){const u=T-hit,k=Math.max(0,1-u/.55);if(k)s.poly([[Fx+i*11-4*k,FL],[Fx+i*15,FL-(124-Math.abs(i)*15)*k*Math.min(1,u*16)],[Fx+i*11+4*k,FL]],V)}dust(s,Fx-30,T,hit,-1,14);dust(s,Fx+30,T,hit,1,14)}
  for(let i=0;i<14;i++){const k=(T*.7+i*.31)%1;s.px(x-16+(i*23%34),FL-1-y0-k*26+6,V[k<.4?1:0])}if(y0<14)ring(s,x,FL-1,12+Math.sin(T*3),V[0],.2);
  const hs=Array.from({length:N2},(_,i)=>[full+.27+i*.045,full+.27+i*.045>=brk-.001?1:0]).concat([[hit,1]]),f=foeAt('ringer',Fx,T,T,hs,{up:4.1,dim:T<hit});let c=1;for(const q of hs)if(T>=q[0])c-=1/6;bar(s,Fx,FL-88,T>4.1?1:Math.max(0,c<.02?0:c),T,brk);s.done();
  const z=E.io(bit(T,1.6,full))*(1-E.out(bit(T,go,go+.1)));
  return{l:[f,...g,a],s,cam:{x:lerp(200,236,z),y:lerp(112.5,104,z),z:1+.2*z},dark:.45+.2*bit(T,1.5,2)*(1-bit(T,3,3.5)),flash:on(T,hit,hit+.06)?.95:on(T,go,go+.03)?.4:on(T,brk,brk+.04)?.4:0,shake:on(T,hit,hit+.4)?5:on(T,full+.27,full+.85)?1.8:0}}
};
/* ultimate of the parry hero. neu: the version with the blind view and the echo shards */
function ult(T,neu){const q9=neu?.9:0,fin=neu?8.5:7.72;const N0=10,t0=2.35,tm=i=>t0+2.3*(1-Math.pow(1-i/N0,1.35)),end=t0+2.45,shut=5.62,fall=7.72,CX=370,foes=[['cantor',224,.4],['ringer',268,1.2],['clapper',312,2]];
  const LN=[[-10,150,410,96],[40,235,300,-10],[-10,70,410,176],[110,-10,250,235],[-10,196,410,120],[330,-10,150,235],[-10,30,410,140],[250,-10,380,235],[-10,120,410,60],[60,-10,120,235]];
  const p=T<4.75?pose([[0,I1],[.35,I1],[.7,stand,'out'],[1.5,stand],[t0,{...stand,wind:5}],[end,{...stand,wind:8}],[4.75,stand]],T,.4,9):pose([[4.75,past],[shut-.1,{...past,wind:4}],[shut,{...past,lean:8,wind:2}],[6.1,{...past,lean:6,wind:3}],[6.5,{...cold,w:662,wind:9},'out'],[6.72,{...cold,w:664,wind:6}],[7.4,{...cold,w:664,wind:3}],[fall-.02,{...cold,w:664,wind:2}],[fall+.08,{...cold,w:648,wind:-3},'out'],[fall+.5,{...cold,w:662,wind:6}],[9.3+q9,{...cold,w:662,wind:2}],[9.301+q9,I1],[10.2+q9,I1]],T,0,9.31+q9);
  const x=T<4.75?HX:T<9.32+q9?358+19*E.io(bit(T,6,6.4)):HX,open=Math.max(0,E.out(bit(T,1.25,1.6))*(1-E.in(bit(T,shut-.1,shut)))),n=T<t0?10:T<end?10-LN.filter((_,i)=>T>=tm(i)).length:0;
  const s=world(),b=world(),vis=on(T,t0-.05,4.75)||on(T,9.29+q9,9.36+q9)?0:1,a=hero('parry',x,p,T,eyeO(n,open,on(T,1.25,shut)?1:0));
  const sk=E.out(bit(T,1.35,1.8))*(1-E.in(bit(T,shut-.16,shut)));if(T>1.25&&T<shut+.02)sky(b,200,58,sk,T,1,bit(T,t0,end));
  const hits=LN.map((_,i)=>[tm(i)+.05]);const l=foes.map(([id,X,ph],j)=>T<shut?foeAt(id,X,T<t0?T:t0+(T-t0)*.3,T*.3+ph,[],{sh:hits.some(h=>on(T,h[0],h[0]+.07))?2:0}):foe(id,X+at([[shut,{v:0}],[shut+.2,{v:6},'out'],[99,{v:6}]],T).v,at([[shut,FP[id].hit],[fin,FP[id].hit],[fin+.22,FP[id].falter,'in'],[9.4+q9,FP[id].falter],[9.8+q9,FP[id].idle],[99,FP[id].idle]],T),T<fin?shut+(T-shut)*.04+ph:T+ph,{flash:on(T,shut+.12,shut+.16)||on(T,fin,fin+.04),sh:neu&&SHN.some((_,k)=>k%3===j&&on(T,shT(k)+.12,shT(k)+.2))?3:0}));
  const lines=[],g=[];LN.forEach((q,i)=>{const h=tm(i);if(T<h||T>=shut+.02)return;const u=T-h;lines.push({a:[q[0],q[1]],b:[q[2],q[3]],k:u<.1?1:lerp(.42,.3,bit(u,.1,.6)),w:u<.1?1.1:.32,grow:E.out(bit(u,0,.07))});
   if(u<.36){const k=[.46,.62,.7,.55,.42,.6,.76,.7,.5,.4][i],X=lerp(q[0],q[2],k),Y=lerp(q[1],q[3],k),f=q[2]<q[0]?1:0,ang=Math.atan2(q[3]-q[1],Math.abs(q[2]-q[0])),e=hero('parry',X,{...[thrust,C1,past][i%3],wind:14},i*1.7,eyeO(0,1));g.push({...e,dy:e.dy+Math.min(20,Y+40-FL),flip:f,rot:Math.max(-.7,Math.min(.7,ang)),echo:.95*(1-bit(u,.1,.36))})}});
  if(on(T,t0,end+.2))LN.forEach((q,i)=>foes.forEach(([,X],j)=>burst(s,X-4,FL-44+j*3,T,tm(i)+.04,7,[WHT,L[2],L[1]],110,.25,7)));
  if(on(T,.7,1.3))for(let i=0;i<30;i++){const k=(T*1.1+i*.37)%1,q=polar([a.hand[0],a.hand[1]-40],i*47,lerp(50,3,k));s.line(...q,...polar(q,i*47,5*(1-k)),L[k>.6?2:1])}
  /* cold: he has his back to them, two fingers on the blindfold, the blade down along his side. They fall when it moves */
  if(on(T,6.1,6.6)&&vis)sweep(s,a.hand,at([[6.1,{w:644}],[6.5,{w:674}]],T-.05).w-140*(1-bit(T,6.1,6.45)),p.w,61,14);
  if(T>6.3&&T<9.2+q9)for(let i=0;i<(neu?9:22);i++){const u=(T*.16+i*.137)%1,X=205+(i*61.8)%190+Math.sin(T+i)*4,Y=FL-125+u*122,q=i+T*(1+i%3),f=Math.abs(Math.cos(q)),r=1.2+i%3;s.poly([[X-r*f,Y],[X,Y-r*1.7],[X+r*f,Y],[X,Y+r*1.3]],[L[0],L[1],L[2]])}
  if(on(T,6.62,6.85)){const e=polar(a.hand,p.w,58);star(s,...e,14*Math.sin(PI*bit(T,6.62,6.85)),WHT)}
  if(T>=fin){foes.forEach(([,X],j)=>{burst(s,X+4,FL-40,T,fin+j*.04,44,[WHT,L[2],L[1],L[0]],190,.6,13);if(on(T,fin,fin+.3))slash(s,X+4,FL-42,[118,62,100][j],150,4,(T-fin-j*.04)/.22,L);dust(s,X,T,fin+.15,j%2?1:-1,9)});dust(s,CX,T,fall,1,12)}
  if(T>=shut){foes.forEach(([,X],j)=>burst(s,X-2,FL-42,T,shut+.12+j*.05,neu?10:40,[WHT,L[2],L[1],L[0]],180,.6,12))}
  const rip=[];if(neu){/* sound goes out from him, and from every cut */[[1.55,HX+14,FL-84],[1.95,HX+14,FL-84],...LN.map((_,i)=>[tm(i),foes[i%3][1],FL-46]),[4.75,300,FL-46],[5.05,358,FL-46],[5.32,358,FL-46]].forEach(([h,X,Y])=>{const u=T-h;if(u>=0&&u<1.35&&T<shut){rip.push({x:X,y:Y,r:u*235,a:1-u/1.35});if(u<.75)ring(s,X,Y,u*235,K.lildeep[u<.4?2:1]);if(u<.9)for(let a=0;a<900;a++){const x=X+Math.cos(a*.00698)*u*190,y=FL+15+Math.sin(a*.00698)*u*34;if(y>FL+1)s.px(x,y,K.lildeep[u<.45?2:1])}}});
   /* the shards go in, and each lets its echo out for one blow */SHN.forEach(([sx,sy],i)=>{const h=shT(i),X=foes[i%3][1],Y=FL-36-(i*17%30),hit=h+.12;if(on(T,h,hit+.12)){const k=E.in(bit(T,h,hit));lines.push({a:[sx,sy],b:[lerp(sx,X,k),lerp(sy,Y,k)],k:1-bit(T,hit,hit+.12),w:.5})}
    if(T>=hit){burst(s,X,Y,T,hit,26,[WHT,L[2],L[1],L[0]],170,.42,11);if(T<hit+.09)star(s,X,Y,24-(T-hit)*120,WHT);if(on(T,hit,hit+.4))slash(s,X,Y,Math.atan2(X-sx,Y-sy)/.01745,120,4,(T-hit)/.24,L)}
    if(on(T,hit-.02,hit+.34)){const f=sx>X?1:0;g.push({...hero('parry',X+(f?34:-34),{...[thrust,C1,past][i%3],wind:13},i,eyeO(0,1)),flip:f,echo:.85*(1-bit(T,hit+.08,hit+.34))})}});
   if(on(T,fin,fin+.6))for(const w of[0,.09])if(T>fin+w)ring(s,268,FL-40,(T-fin-w)*380,L[w?0:2],.6,2)}
  s.done();b.done();const z1=E.io(bit(T,.45,.8))*(1-E.io(bit(T,1.2,1.5))),z2=E.io(bit(T,4.8,5.5))*(1-bit(T,shut,shut+.01)),z3=E.io(bit(T,6.25,6.95))*(1-E.io(bit(T,8.9+q9,9.3+q9))),z4=E.io(bit(T,6.95,fall));
  return{b,l:[...l,...g,...(vis?[a]:[])],s,lines,sil:!neu&&on(T,t0-.1,shut)?1:0,blind:neu&&on(T,1.5,shut)?{k:E.out(bit(T,1.5,2)),rip}:0,shards:neu&&T>=shut&&T<fin?{T,shut,fall,X:{at:shut-.012,LN},foes}:0,cam:{x:lerp(lerp(lerp(200,HX+10,z1),236,z2),neu?262:318,z3),y:lerp(lerp(lerp(112.5,FL-58,z1),126,z2),neu?112:FL-46,z3),z:1+1.7*z1+.18*z2+(neu?.4:.75)*z3+(neu?.06:.12)*z3*z4},dark:Math.max(.72*bit(T,.6,1.3)*(1-bit(T,shut+.3,6.4)),.6*bit(T,5.9,6.5)*(1-bit(T,8.9+q9,9.3+q9))),flash:LN.some((_,i)=>on(T,tm(i),tm(i)+.03))?.22:on(T,1.25,1.3)?.4:on(T,shut,shut+.05)?.9:on(T,fin,fin+.05)?(neu?.6:.32):0,shake:on(T,shut,shut+.45)?4:on(T,t0,end)?1:on(T,fin,fin+.25)?(neu?4.5:2.5):neu&&on(T,fall+.2,fin)?1.6:0,shatter:on(T,shut,shut+1.25)?{keep:neu,at:shut-.012,u:T-shut,LN}:0}};
const hover={...AP.idle,lean:-4,hd:2,lF:20,kF:-16,lB:-8,kB:-40,w:62,hB:[14,9],hF:[-8,12],bF:-1,wind:5,braid:[[-9,-5],[-18,2],[-27,-3],[-37,5],[-47,1]]};
/* her shots from the ground */
function volley(T,o){const s=world(),D=AP.draw,I=AP.idle,rl={...D,pull:0,lean:-9,wind:13},keys=[[0,I],[.4,I]];let last=.4;
 o.sh.forEach((h,i)=>{const d=o.hop?{...D,lean:-5+[0,-6,4,-10,0][i],hB:[17,-1+[2,-4,0,-3,1][i]],w:90+[-6,10,2,8,-2][i]}:D;keys.push([Math.max(last+.02,h-.06),d,'out'],[h,d],[h+.03,{...rl,w:d.w,hB:d.hB},'out']);last=h+.05});keys.push([last+.3,{...rl,wind:7}],[o.end,I],[9,I]);
 const p=at(keys,T);p.arrow=o.sh.some((h,i)=>on(T,Math.max(i?o.sh[i-1]+.06:.55,h-.22),h))?1:0;const st=o.hop?[0,7,-5,10,0]:[],k=o.sh.filter(h=>T>=h-.12).length-1,x=HX+(k>=0&&T<o.end-.3?lerp(k?st[k-1]||0:0,st[k]||0,E.out(bit(T,o.sh[k]-.12,o.sh[k]))):0),a=hero('archer',x,p,T,{v:0});
 o.sh.forEach((h,i)=>shot(s,[HX+34+(st[i]||0),FL-47+(o.hop?[2,-4,0,-3,1][i]:0)],o.to(i),T,h,o.fr,{big:o.big?o.big(i):1,fat:o.big&&o.big(i)>1?1.8:1}));
 const fl=o.foes.map(([id,X,ph])=>foeAt(id,X,T,T+ph,o.sh.map(h=>[h+o.fr,o.brk&&h+o.fr>=o.brk-.01?1:0]),{up:o.up}));let c=1;for(const[h,v]of o.cad)if(T>=h)c=v;if(o.up&&T>o.up)c=1;bar(s,o.foes[0][1],FL-88,c,T,o.brk);s.done();
 const br=o.brk?bit(T,o.brk,o.brk+.1)*(1-bit(T,o.end,o.end+.4)):0;return{l:[...fl,a],s,cam:{x:200+br*12,y:118,z:1+.12*br},dark:.45*br,flash:o.brk&&on(T,o.brk,o.brk+.04)?.4:0,shake:o.sh.some((h,i)=>on(T,h+o.fr,h+o.fr+.08))?(br?2.4:1):0}}

const LEN={'parry-basic':2.6,'parry-counter':6.2,'parry-skill':7.6,'parry-ultimate':10.2,'parry-ultimate-echo':11.1,'archer-basic':2.6,'archer-skill':4.6,'archer-after-skill':4.8,'archer-free':3.2,'archer-ultimate':8.2,'archer-after':4.2};
/* ================= painting ================= */
const mk=(a,b)=>{const c=document.createElement('canvas');c.width=a;c.height=b;return c},BG={},TI={parry:['#1a1438','#5a3f8c','#d9a5c8'],archer:['#160c30','#46225f','#c8745a'],warden:['#1c1526','#5e3038','#e0924e'],jelly:['#0a1f30','#1b5a66','#9fd2b4']};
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
/* only the lines of a drawing: its outer edge, and where light meets dark inside it */
const edges=(c,col)=>{const w=c.width,h=c.height,o=mk(w,h),g=o.getContext('2d'),q=c.getContext('2d').getImageData(0,0,w,h).data,d=g.createImageData(w,h),z=d.data,A=i=>q[i+3]>60,Y=i=>q[i]*.3+q[i+1]*.59+q[i+2]*.11;for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=(y*w+x)*4;if(!A(i))continue;const out=!A(i-4)||!A(i+4)||!A(i-w*4)||!A(i+w*4),v=Y(i),inn=!out&&(v-Y(i+4)>46||v-Y(i-4)>46||v-Y(i+w*4)>46);if(out||inn){z[i]=col[0];z[i+1]=col[1];z[i+2]=col[2];z[i+3]=out?255:120}}g.putImageData(d,0,0);return o};
let SCN=null;const scenery=()=>{if(SCN)return SCN;const s=new Spr(W,H),c=[150,120,225],C='#9678e1';for(const[x,w,h]of[[-4,20,60],[34,14,84],[70,22,52],[120,12,72],[150,26,46],[196,16,92],[236,12,58],[262,22,40],[338,18,78],[372,24,56],[10,14,40],[52,18,58],[100,12,30],[176,14,38],[286,12,28],[312,14,44]]){s.line(x,FL,x,FL-h,L[0]);s.line(x,FL-h,x+w/2,FL-h-w*1.1,L[0]);s.line(x+w/2,FL-h-w*1.1,x+w,FL-h,L[0]);s.line(x+w,FL-h,x+w,FL,L[0])}s.line(0,FL,W,FL,L[1]);s.done();return SCN=s.c};
/* what the ripples show: bright where the sound is, fading behind it, and never quite gone where it matters */
const heard=(c,rip,faint)=>{const o=mk(c.width,c.height),g=o.getContext('2d');g.drawImage(c,0,0);const d=g.getImageData(0,0,W,H),q=d.data;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4+3;if(!q[i])continue;let b=faint;for(const p of rip){const e=p.r-Math.hypot(x-p.x,y-p.y);if(e>-2)b+=Math.exp(-Math.max(0,e)/46)*p.a}q[i]*=Math.min(1,b)}g.putImageData(d,0,0);return o};
function paint(name,T,Z,skipShatter){CUR=name;CURT=T;const F=clips[name](T),id=name.split('-')[0],w=W*Z,h=H*Z,o=mk(w,h),g=o.getContext('2d');BG[id]=BG[id]||paintBg(id);
 const c=F.cam,z=c.z,sx=F.shake?Math.sin(T*97)*F.shake:0,sy=F.shake?Math.cos(T*83)*F.shake*.6:0,vw=W/z,vh=H/z,cx=Math.max(vw/2,Math.min(W-vw/2,c.x)),cy=Math.max(-SKY+vh/2,Math.min(H-vh/2,c.y)),S=Z*z,ox=w/2-(cx+sx)*S,oy=h/2-(cy+sy)*S,cam=(q=g)=>q.setTransform(S,0,0,S,Math.round(ox),Math.round(oy)),un=(q=g)=>q.setTransform(1,0,0,1,0,0);
 g.imageSmoothingEnabled=false;cam();g.drawImage(BG[id],0,-SKY);un();if(F.dark){g.fillStyle=`rgba(8,4,18,${F.dark})`;g.fillRect(0,0,w,h)}
 if(F.blind){g.fillStyle=`rgba(6,3,14,${F.blind.k*.97})`;g.fillRect(0,0,w,h)}
 if(F.sil){const l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,`rgba(38,20,76,${F.sil*.9})`);l.addColorStop(1,`rgba(150,112,214,${F.sil*.85})`);g.fillStyle=l;g.fillRect(0,0,w,h);cam();g.fillStyle=`rgba(13,7,24,${F.sil})`;g.fillRect(-20,FL,W+40,60);un()}
 const glow=[],lay=(C,L0,al)=>{g.save();cam();g.globalAlpha=al;g.translate(L0.dx+L0.px,L0.dy+L0.py);if(L0.rot)g.rotate(L0.rot);if(L0.flip)g.scale(-1,1);if(L0.sx!=null)g.scale(L0.sx,1);g.drawImage(C,-L0.px,-L0.py);g.restore()};
 if(F.pre){cam();F.pre(g);un()}
 if(F.b){cam();g.drawImage(F.b.c,0,0);un();glow.push([F.b.e,{dx:0,dy:0,px:0,py:0},.8])}if(F.sX){cam();g.drawImage(F.sX.c,0,-SKY);un();glow.push([F.sX.e,{dx:0,dy:-SKY,px:0,py:0},1])}
 if(F.blind){const B=F.blind,k=B.k;
  const add1=(c,al)=>{cam();g.globalAlpha=al;g.drawImage(c,0,0);g.globalAlpha=1;un();glow.push([c,{dx:0,dy:0,px:0,py:0},al*.9])};add1(heard(scenery(),B.rip,.05),k*.7);
  for(const me of[0,1]){const o2=mk(W,H),q2=o2.getContext('2d');for(const q of F.l)if(q.echo==null&&!!q.hand===!!me){q2.save();q2.translate(q.dx+q.px,q.dy+q.py);if(q.rot)q2.rotate(q.rot);q2.drawImage(edges(q.s.c,me?[214,190,255]:[255,214,140]),-q.px,-q.py);q2.restore()}add1(heard(o2,B.rip,me?.45:.55),k)}}
 for(const q of F.l){if(F.blind&&q.echo==null){lay(q.s.c,q,1-F.blind.k);const e=q.hand?1:1-F.blind.k*.35;lay(q.s.e,q,e);glow.push([q.s.e,q,e]);continue}if(q.echo!=null){lay(tint(q.s.c),q,q.echo);glow.push([q.s.e,q,q.echo*.7])}else{lay(q.s.c,q,q.al??1);if(F.sil){lay(sil(q.s.c),q,F.sil);if(q.hand)lay(q.s.e,q,1)}glow.push([q.s.e,q,(q.hand||!F.sil?1:0)*(q.al??1)])}}
 cam();g.drawImage(F.s.c,0,0);un();glow.push([F.s.e,{dx:0,dy:0,px:0,py:0},1]);
 g.globalCompositeOperation='lighter';const gl=mk(w,h),gg=gl.getContext('2d');gg.imageSmoothingEnabled=false;for(const[C,L0,al]of glow){if(!al)continue;gg.save();cam(gg);gg.globalAlpha=al;gg.translate(L0.dx+L0.px,L0.dy+L0.py);if(L0.rot)gg.rotate(L0.rot);if(L0.flip)gg.scale(-1,1);if(L0.sx!=null)gg.scale(L0.sx,1);gg.drawImage(C,-L0.px,-L0.py);gg.restore()}
 for(const[b,a]of[[1.8,.5],[6,.65]]){g.filter=`blur(${b*S}px)`;g.globalAlpha=a;g.drawImage(gl,0,0)}g.filter='none';g.globalAlpha=1;
 cam();for(const q of F.lines||[]){const e=q.grow??1,bx=lerp(q.a[0],q.b[0],e),by=lerp(q.a[1],q.b[1],e);for(const[lw,a,col]of[[13,.22,'#8d6be0'],[4.6,.6,'#c9a8ff'],[1.5,1,'#ffffff']]){g.globalAlpha=Math.min(1,a*q.k*(lw<2?1.6:1));g.strokeStyle=col;g.lineWidth=lw*q.w;g.beginPath();g.moveTo(...q.a);g.lineTo(bx,by);g.stroke()}}un();g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(F.post){cam();F.post(g);un()}
 const copy=()=>{const s=mk(w,h);s.getContext('2d').drawImage(o,0,0);return s};
 if(F.split){const k=F.split.k,m=.2,Y=x=>(FL-66+(x-W/2)*m)*Z,s=copy();g.fillStyle='#0a0614';g.fillRect(0,0,w,h);for(const u of[-1,1]){g.save();const X=u*Math.round(k*17)*Z,D=u*Math.round(k*4)*Z;g.beginPath();g.moveTo(X-30*Z,Y(-30)+D);g.lineTo(X+w+30*Z,Y(W+30)+D);g.lineTo(w+40*Z,u<0?-40*Z:h+40*Z);g.lineTo(-40*Z,u<0?-40*Z:h+40*Z);g.clip();g.drawImage(s,X,D);g.restore()}
  g.globalCompositeOperation='lighter';for(const[lw,a,col]of[[20,.25,'#8d6be0'],[7,.6,'#c9a8ff'],[2.2,1,'#ffffff']]){g.globalAlpha=a*F.split.a;g.strokeStyle=col;g.lineWidth=lw*Z*(.25+F.split.a*.75);g.beginPath();g.moveTo(-10,Y(-2));g.lineTo(w+10,Y(W+2));g.stroke()}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
 if(F.shatter&&!skipShatter)pieces(g,name,F.shatter,Z,w,h);if(F.shards&&!skipShatter)waiting(g,name,F.shards,Z,w,h,(x,y)=>[ox+x*S,oy+y*S],S);
 if(F.flash){g.globalCompositeOperation='lighter';g.fillStyle=`rgba(${F.tone||'205,185,235'},${F.flash*.75})`;g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over'}return o}
/* the picture, cut into every piece the lines make, falls apart and shows the real one behind */
let held=null;function hold(name,X,Z,w,h){const key=name+Z;if(!held||held.key!==key){const F=clips[name](X.at),c=F.cam,vw=W/c.z,vh=H/c.z,cx=Math.max(vw/2,Math.min(W-vw/2,c.x)),cy=Math.max(-SKY+vh/2,Math.min(H-vh/2,c.y)),S=Z*c.z,sc=(x,y)=>[w/2+(x-cx)*S,h/2+(y-cy)*S];let P=[[[0,0],[w,0],[w,h],[0,h]]];
  for(const q of X.LN){const a=sc(q[0],q[1]),b=sc(q[2],q[3]),sd=p=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]),out=[];for(const poly of P){const A=[],B=[];poly.forEach((p,i)=>{const n=poly[(i+1)%poly.length],u=sd(p),v=sd(n);if(u>=0)A.push(p);if(u<=0)B.push(p);if(u*v<0){const k=u/(u-v),m=[lerp(p[0],n[0],k),lerp(p[1],n[1],k)];A.push(m);B.push(m)}});for(const z of[A,B])if(z.length>2)out.push(z)}P=out}const area=p=>Math.abs(p.reduce((a,q,i)=>{const n=p[(i+1)%p.length];return a+q[0]*n[1]-n[0]*q[1]},0))/2,big=P.map((p,i)=>[area(p),i]).sort((a,b)=>b[0]-a[0]).slice(0,10).map(q=>q[1]).sort((a,b)=>P[a][0][0]-P[b][0][0]),order=SHN.map((q,i)=>[q[0],i]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]),mine={};big.forEach((p,k)=>mine[order[k]]=p);
 held={key,P,area,mine,big,img:paint(name,X.at,Z,1)}}}
/* the shards that wait: from their place in the broken picture to their place in the air */
function waiting(g,name,o,Z,w,h,at2,S){hold(name,o.X,Z,w,h);const{T,shut,foes}=o,u=T-shut,mv=E.io(bit(u,.2,1.05)),dim=bit(u,.35,.9);SHN.forEach(([sx,sy,big],i)=>{const h0=shT(i);if(T>=h0+.12)return;const p=held.P[held.mine[i]],mx=p.reduce((a,b)=>a+b[0],0)/p.length,my=p.reduce((a,b)=>a+b[1],0)/p.length,A=held.area(p),k=E.in(bit(T,h0,h0+.12)),X=foes[i%3][1],Y=FL-36-(i*17%30),bob=Math.sin(T*1.7+i*1.9)*2.2,to=at2(lerp(sx,X,k),lerp(sy+bob,Y,k)),d=i*2.399,j=E.out(Math.min(1,u/.16)),fx=mx+((mx-w/2)*.045+Math.cos(d)*4*Z)*j,fy=my+((my-h/2)*.045+Math.sin(d)*4*Z)*j;
  const sc=lerp(1,Math.sqrt(1080*S*S/A)*big,mv),shake=bit(T,o.fall+.03,h0)*(1-k)*Math.sin(T*90+i)*Z*.8,rot=Math.sin(T*.9+i*2)*.09*mv,dir=Math.atan2(Y-sy,X-sx);
  const P=EPS[i%EPS.length],e=hero('parry',0,at([[0,P[0]],[.14,P[1],'out'],[1.1,P[1]],[1.7,P[0]]],(T+i*.37)%1.7),T+i,eyeO(0,.9)),img=tint(e.s.c);
  g.save();g.translate(lerp(fx,to[0],mv)+shake,lerp(fy,to[1],mv));if(k>0){g.rotate(dir);g.scale(1+k*1.1,1-k*.6);g.rotate(-dir)}g.rotate(rot);g.scale(sc,sc);const path=()=>{g.beginPath();p.forEach((q,n)=>g[n?'lineTo':'moveTo'](q[0]-mx,q[1]-my));g.closePath()};
  path();g.save();g.clip();if(dim<1)g.drawImage(held.img,-mx,-my);if(dim>0){g.globalAlpha=dim;const r=Math.sqrt(A),l=g.createLinearGradient(0,-r*.7,0,r*.7);l.addColorStop(0,'#3a2a78');l.addColorStop(.55,'#8a66d8');l.addColorStop(1,'#1c1240');g.fillStyle=l;g.fillRect(-w,-h,w*2,h*2);const z=S*.62*big/sc;g.imageSmoothingEnabled=false;g.drawImage(img,-X0*z,-(GY-41)*z,SW*z,SH*z);g.globalAlpha=dim*.16;g.fillStyle='#fff';const gx=((T*.35+i*.21)%1.6-.3)*r*2-r;g.beginPath();g.moveTo(gx,-r*1.5);g.lineTo(gx+r*.35,-r*1.5);g.lineTo(gx-r*.65,r*1.5);g.lineTo(gx-r,r*1.5);g.fill()}g.restore();
  g.globalCompositeOperation='lighter';const f=1+bit(T,o.fall,o.fall+.08)*1.2;for(const[lw,a,c]of[[7,.16,'#8d6be0'],[3,.38,'#c9a8ff'],[.95,1,'#ffffff']]){path();g.globalAlpha=Math.min(1,a*(lw>1?dim*f:1));g.strokeStyle=c;g.lineWidth=lw*Z/sc;g.stroke()}g.restore()})}
const EPS=[[{...G,w:52,lean:6,hF:[11,9]},{...G,w:158,lean:-13,hF:[13,-7],hB:[10,2],wind:-3}],[{...G,w:186},{...thrust,w:92,wind:9}],[{...R1,w:200},{...C1,w:98}],[{...stand,w:240},{...G,w:118,lean:8,wind:10}],[{...past,w:300},{...G,w:205,lean:-9,wind:5}]];
function pieces(g,name,X,Z,w,h){hold(name,X,Z,w,h);
 const u=X.u,sl=E.out(Math.min(1,u/.16)),fall=Math.max(0,u-.34);held.P.forEach((p,i)=>{if(X.keep&&held.big.includes(i))return;const mx=p.reduce((a,b)=>a+b[0],0)/p.length,my=p.reduce((a,b)=>a+b[1],0)/p.length,d=i*2.399,dx=((mx-w/2)*.045+Math.cos(d)*4*Z)*sl+(mx-w/2)*fall*.55,dy=((my-h/2)*.045+Math.sin(d)*4*Z)*sl+fall*fall*(900+i%5*260)*Z/3-fall*(i%4)*22*Z,r=(Math.sin(d*3)*.03)*sl+fall*Math.sin(d*5)*1.6;
  g.save();g.globalAlpha=1-Math.max(0,(u-.85)/.4);g.translate(mx+dx,my+dy);g.rotate(r);g.beginPath();p.forEach((q,j)=>g[j?'lineTo':'moveTo'](q[0]-mx,q[1]-my));g.closePath();g.save();g.clip();g.drawImage(held.img,-mx,-my);g.restore();g.strokeStyle=i%3?'#c9a8ff':'#ffffff';g.lineWidth=Z*.9;g.stroke();g.restore()})}
window.KIT={clips,LEN,frame:paint,T:{world,polar,hero,foe,foeAt,ring,burst,star,slash,sweep,cone,dust,bar,GOLD,HX,FL,W,H}}})();
