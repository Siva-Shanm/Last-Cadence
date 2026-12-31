/* Drawings for the four heroes of the next version. Not used by the game. Loaded after the game's own page, see draw.py */
(()=>{
const SW=240,SH=176,X0=112,GY=156,rad=.01745,M=c=>[c,c,c];
const K={ivory:R('#bfae9b','#ece1cd','#fffaf0'),ink:R('#12101a','#262231','#494259'),inkhair:R('#0e0c18','#211d33','#544c80'),lil:R('#8d6be0','#c9a8ff','#f7ecff'),lildeep:R('#2f2152','#4d3a86','#7d63c4'),hw:R('#8f8abf','#d5d2ee','#f7f5fe'),hwt:R('#6f58ac','#a78fdc','#ddcfff'),band:R('#160f26','#241a3e','#3d2f63'),skin:R('#b8796a','#eebb9f','#ffe3cd'),wrap:R('#8d8398','#cdc4d2','#f6f0f4'),steel:R('#565e7c','#a3aecb','#eef3ff'),
 vio:R('#1c1030','#35205a','#5f3e94'),viod:R('#120a20','#21143a','#3d2866'),plum:R('#3a1c5c','#6a3aa0','#a06be0'),cop:R('#8a5230','#dba26c','#ffe6bf'),hair:R('#6e2320','#b84a2c','#f08a4e'),fire:R('#8a3cff','#c07bff','#f6e2ff'),mask:R('#160d22','#2b1b40','#5a3f7e'),horn:R('#4a2a20','#a8683c','#ffd2a0'),
 sil:R('#59627a','#a9b4c9','#f2f6ff'),plate:R('#4b546e','#8e9ab4','#e2e9fa'),sild:R('#363c50','#69738c','#a5b0c6'),org:R('#8a3212','#d9642a','#ffa562'),cloth:R('#1d1a24','#35303d','#575062'),grey:R('#15131b','#2c2933','#5b5665'),greyl:hex('#a5a1b0'),tan:R('#95553f','#d3936f','#f8c69c'),wood:R('#2a1c1c','#523530','#8a5f4c'),leather:R('#3a211a','#6b3f2c','#a36a48'),fur:R('#6d6470','#b0a6ae','#eee6ea'),
 pearl:R('#a79fc0','#e6e0f0','#ffffff'),sea:R('#0f4a50','#1f8a88','#6fdcc8'),seal:R('#3aa89e','#8ceadb','#e6fff8'),cor:R('#b23a4c','#ff7f78','#ffd0bd'),glass:R('#5fb8c4','#b6f2ef','#ffffff'),blood:R('#c02a4c','#ff5f74','#ffd3cf'),hairs:R('#5fa8a6','#b9ece0','#f8fffb'),
 wine:R('#2a0a1e','#541634','#8a2c54'),wined:R('#17060f','#2f0d20','#541a38'),bone:R('#a08f8c','#e6d8cf','#fffaf4'),silk:R('#7f7fa6','#c3c6e2','#f6f6ff'),pale:R('#b893a0','#efd6d4','#fff4ee')};
for(const c of[K.lil[0],K.lil[1],K.lil[2],K.fire[0],K.fire[1],K.fire[2],K.glass[1],K.blood[0],K.blood[1],K.seal[2],K.org[2]])EM.add(c);
const L3=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)],add=(p,x,y)=>[p[0]+x,p[1]+y];
/* two bones from a to b, bending to one side */
const ik=(a,b,l1,l2,dir)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.hypot(dx,dy)||1,l1+l2-.05),k=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-k*k)),ux=dx/Math.hypot(dx,dy),uy=dy/Math.hypot(dx,dy);return{e:[a[0]+ux*k-uy*h*dir,a[1]+uy*k+ux*h*dir],h:[a[0]+ux*d,a[1]+uy*d]}};
/* a strand: points to pass through, thickness, colours. Smooth */
const curve=(P,n=10)=>{const o=[],g=i=>P[Math.max(0,Math.min(P.length-1,i))];for(let i=0;i<P.length-1;i++)for(let j=0;j<n;j++){const t=j/n,a=g(i-1),b=g(i),c=g(i+1),d=g(i+2),f=k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t);o.push([f(0),f(1)])}o.push(P[P.length-1]);return o};
const strand=(s,P,r0,r1,m,pw=1)=>{const c=curve(P,12);for(let i=0;i+1<c.length;i++){const k=i/(c.length-1),r=lerp(r0,r1,Math.pow(k,pw));s.cap(...c[i],...c[i+1],Math.max(.4,r),Math.max(.4,r),m)}return c};
const cloth=(s,P,r0,r1,m,notch=5)=>{const c=curve(P,12),n=c.length,A=[],B=[];for(let i=0;i<n;i++){const k=i/(n-1),d=c[Math.min(n-1,i+1)],e=c[Math.max(0,i-1)],a=Math.atan2(d[0]-e[0],d[1]-e[1])/rad,r=lerp(r0,r1,k);A.push(pt(c[i],a+90,r));B.push(pt(c[i],a-90,r))}const z=c[n-1-Math.min(n-2,notch)];s.poly([...A,z,...[...B].reverse()],M(m[1]));
 for(let i=0;i+1<n;i++){s.line(...A[i],...A[i+1],A[i][1]<B[i][1]?m[2]:m[0]);s.line(...B[i],...B[i+1],A[i][1]<B[i][1]?m[0]:m[2]);if(i>3&&i<n-8&&i%12>4)s.line(...L3(A[i],B[i],.6),...L3(A[i+1],B[i+1],.62),m[0])}};
const thread=(s,P,c)=>{const q=curve(P,12);for(let i=0;i+1<q.length;i++)s.line(...q[i],...q[i+1],typeof c==='function'?c(i/q.length):c)};
/* cloth between two curves */
const sheet=(s,A,B,m)=>{const a=curve(A,8),b=curve(B,8);s.poly([...a,...b.reverse()],m)};
const body=(p,o)=>{const L=o.leg,dr=Math.max(Math.cos(p.lF*rad)*L+Math.cos(p.kF*rad)*L,Math.cos(p.lB*rad)*L+Math.cos(p.kB*rad)*L),hip=[X0+(p.x||0),GY-1-dr-(p.up||0)],ch=pt(hip,180-p.lean,o.torso+Math.sin(o.t*2)*.5),nk=pt(ch,180-p.lean,o.neck||3.4),hd=pt(nk,180-p.lean-(p.hd||0),o.head||5.8);return{hip,ch,nk,hd,X:hip[0],Y:hip[1]}};
const legs=(s,b,p,L,fn)=>{const g=(a,k,f)=>{const n=pt(b.hip,a,L),e=pt(n,k,L);fn(b.hip,n,e,k,f)};return{B:()=>g(p.lB,p.kB,0),F:()=>g(p.lF,p.kF,1)}};
const face=(s,h,m,eye,o={})=>{const c=[m[1],m[1],m[2]];s.ell(h[0]+.8,h[1],4.3,4.9,c);s.poly([[h[0]+1,h[1]+2],[h[0]+5,h[1]+1],[h[0]+3.2,h[1]+5.6],[h[0]+1,h[1]+5]],c);s.px(h[0]+5,h[1]+2,m[2]);if(o.blind)return;
 if(o.shut){s.px(h[0]+2,h[1]+1,INK);s.px(h[0]+3,h[1]+2,INK);s.px(h[0]+4,h[1]+1,INK)}else{s.px(h[0]+2,h[1]-1,INK);s.px(h[0]+3,h[1],INK);s.px(h[0]+4,h[1],INK);s.px(h[0]+3,h[1]+1,eye);s.px(h[0]+3,h[1]+2,eye);s.px(h[0]+4,h[1]+1,m[2])}
 if(o.lip!==undefined){s.px(h[0]+3,h[1]+4,o.lip);s.px(h[0]+4,h[1]+4,o.lip)}else s.px(h[0]+3,h[1]+4,m[0])};
const Q=(h,a)=>(l,o=0)=>pt(pt(h,a,l),a+90,o);

/* ================= the parry DPS: Echo, polearm ================= */
/* the glaive. n marks lit of ten, hot: the release, the whole thing lights up */
function glaive(s,h,a,t,n=5,hot=0,v=0,o={}){if(o.arm)return o.arm(s,h,a,t);if(o.sig)return NH.sig[o.sig](s,h,a,t,n,hot,o.open??(hot?1:0));const q=Q(h,a),sh=hot?K.lildeep:K.ink,I=K.ivory;
 s.cap(...q(-34),...q(25),1.15,1.15,sh);
 s.cap(...q(-37),...q(-33),.6,1.8,K.steel);s.cap(...q(-33,-1.6),...q(-33,1.6),.9,.9,I);
 for(let i=0;i<10;i++){const l=-29+i*5.1;if(i<n||hot){s.line(...q(l,-1.3),...q(l,1.3),K.lil[2]);s.line(...q(l+1,-1.3),...q(l+1,1.3),K.lil[1])}else s.line(...q(l,-1.2),...q(l,1.2),K.lildeep[2])}
 s.cap(...q(24,-2.6),...q(24,2.6),1.3,1.3,I);s.cap(...q(26,-1.5),...q(26,1.5),1,1,K.ink);
 /* blade: long, slim, sweeping back at the tip, a split near the root */
 const B=v?[[27,-1.6],[33,-4.6],[42,-5],[52,-2.4],[61,3.4],[52,2.2],[42,1.6],[33,2.6],[30,5.4],[28,2]]:[[27,-1.8],[31,-3.8],[40,-4.8],[51,-3.6],[63,2.6],[52,2],[41,1.2],[34,1.8],[27,1.8]];
 s.poly(B.map(p=>q(...p)),hot?[K.lil[0],K.lil[1],K.lil[2]]:K.steel);
 const ed=v?[[28,-2.4],[33,-4.6],[42,-5],[52,-2.4],[61,3.4]]:[[28,-2.4],[31,-3.8],[40,-4.8],[51,-3.6],[63,2.6]];for(let i=0;i+1<ed.length;i++)s.line(...q(...ed[i]),...q(...ed[i+1]),K.lil[2]);
 s.line(...q(30,-.4),...q(50,-.8),hot?WHITE:K.lildeep[1]);if(!v)s.poly([q(29,2),q(34,6.4),q(37,5.6),q(34,1.8)],hot?K.lil:K.steel);
 /* a short tassel under the blade */const r=q(23,2);thread(s,[r,add(r,-2,5),add(r,-3+Math.sin(t*2.4),10)],K.lil[1]);thread(s,[r,add(r,-1,4),add(r,-5+Math.sin(t*2.4+.6),8)],K.lil[0]);return q(63,2)}
function parry(s,p,t,o={}){const v=o.v||0,L=13,b=body(p,{leg:L,torso:16.5,t,neck:3.6}),{hip,ch,nk,hd:h,X,Y}=b,sw=Math.sin(t*1.8)*2,w=p.wind||0,N=o.n??5;
 const T=(x,y,k=1)=>[x-w*k,y-w*k*.5-(p.lift||0)*k*k];
 const sB=add(ch,-3,0),sF=add(ch,3,.4),hF=add(ch,...p.hF),hB=add(ch,...p.hB);
 if(p.back)glaive(s,p.grip?add(ch,...p.grip):add(ch,-2,8),p.w,t,N,o.hot,v,o);
 /* hair: a high tail that falls to the hip */
 const hc=v?K.hw:K.inkhair,r0=[h[0]-4,h[1]-6.5];
 if(!v){strand(s,[r0,T(h[0]-12,h[1]-9,.3),T(h[0]-19+sw*.4,h[1]+3,.7),T(h[0]-18+sw,h[1]+19),T(h[0]-25+sw*1.5,h[1]+33,1.2)],3.2,.5,hc,2);strand(s,[r0,T(h[0]-10,h[1]-7,.3),T(h[0]-15+sw*.4,h[1]+5,.7),T(h[0]-13+sw,h[1]+17),T(h[0]-16+sw*1.4,h[1]+27,1.2)],2.4,.4,hc,2)}
 /* B: hair to the ankles. A full fall from the crown that swings out behind and splits into long pointed locks */
 const fall=()=>{const G=[/* start x,y; bow out; end x,y; width; tone */[-4,-4,-14,-35,42,2.3,0],[-3,-3,-11,-17,51,2.5,0],[-4.6,-5,-16,-34,46,2.9,1],[-2.6,-1,-7,-8,45,2.1,1],[-3.6,-3,-12,-25,51,3.1,1]];
  G.forEach(([x,y,o,ex,ey,r,m],i)=>{const q=sw*(.8+i%3*.3),P=[[h[0]+x,h[1]+y],T(h[0]+o*.62,h[1]+7,.25),T(h[0]+o-1+q*.4,h[1]+ey*.4,.6),T(h[0]+o*.62+ex*.3+q*.9,h[1]+ey*.7,1),T(h[0]+ex+q*1.5,h[1]+ey,1.4)],c=curve(P,14),n=c.length,W=k=>k<.5?lerp(r*.75,r,k*2):r*(1-((k-.5)/.5)**1.7)+.25;
   if(m)for(let j=4;j+1<n*.97;j++)s.cap(c[j][0]-.9,c[j][1]+.5,c[j+1][0]-.9,c[j+1][1]+.5,W(j/n)+.5,W(j/n)+.5,M(j/n>.8?K.hwt[0]:K.hw[0]));
   for(let j=0;j+1<n;j++){const k=j/n,a=k>.84?K.hwt:K.hw,t=m?a[1]:a[0];s.cap(...c[j],...c[j+1],W(k),W(k),[t,t,t])}
   if(m)for(let j=2;j<n*.9;j++){const k=j/n;s.px(c[j][0]+W(k)*.35,c[j][1],k>.82?K.hwt[2]:K.hw[2])}})};
 /* blindfold tails */
 for(const[k,l]of[[0,25],[1,19]])cloth(s,[[h[0]-5,h[1]],T(h[0]-12,h[1]+1+k*3+sw*.3,.5),T(h[0]-l+3,h[1]-1+k*6-sw*.6,.9),T(h[0]-l-(v?8:3),h[1]+4+k*7+sw,1.2)],1.1,v?2:1.7,v?[K.band[1],K.band[1],K.lil[0]]:K.ivory,3);
 /* the coat, off the near shoulder: long tails, dark lining */
 if(!v){s.poly([[ch[0]-4,ch[1]-3],T(ch[0]-10,ch[1]+6,.3),T(X-13+sw*.4,Y-4,.6),T(X-19+sw*.8,Y+9),T(X-29+sw*1.4,Y+23,1.2),T(X-21+sw,Y+20),T(X-19+sw,Y+27),T(X-11+sw*.6,Y+18),T(X-7+sw*.4,Y+22,.8),[X-1,Y+4]],K.ivory);
  s.poly([[ch[0]-3,ch[1]+6],T(X-10+sw*.4,Y+1,.5),T(X-15+sw*.8,Y+13),T(X-19+sw,Y+27),T(X-11+sw*.6,Y+18),T(X-7+sw*.4,Y+22,.8),[X,Y+4]],K.lildeep);
  s.line(...T(X-9,Y-4,.4),...T(X-19+sw,Y+15),K.ivory[0]);s.line(...T(X-13,Y-2,.5),...T(X-24+sw*1.2,Y+19,1.1),K.ivory[0])}
 else{for(const[a,l,m]of[[-21,20,K.band],[-15,27,K.band],[-8,24,K.lildeep]])s.poly([[X-3,Y-3],T(X+a*.7-3+sw*.5,Y+l*.5,.7),T(X+a-4+sw,Y+l,1.2),T(X+a+1+sw,Y+l-3,1.1),T(X+a*.6+4+sw*.4,Y+l*.6,.6),[X+1,Y]],m);fall()}
 /* far arm */
 const eB=ik(sB,hB,9,9,p.bB||1);const armB=()=>{s.cap(...sB,...eB.e,2.8,2.4,v?K.skin:K.ivory);if(!v)s.cap(...L3(sB,eB.e,.6),...L3(eB.e,eB.h,.7),3.4,4.2,K.ivory);s.cap(...L3(eB.e,eB.h,v?0:.6),...eB.h,2.2,1.8,K.wrap);s.ell(...eB.h,1.9,1.9,K.skin)};
 if(!p.two)armB();
 const g=legs(s,b,p,L,(H,n,e,k,f)=>{s.cap(...H,...n,3.6,2.9,K.ink);s.cap(...n,...e,2.7,1.7,K.ink);for(let i=0;i<3;i++){const c=pt(n,k,4+i*2.6);s.line(...pt(c,k+78,2.7-i*.2),...pt(c,k-78,2.7-i*.2),K.wrap[f?2:1])}s.cap(e[0]-.4,e[1]+.4,e[0]+4.6,e[1]+1.1,1.7,1,K.ink);s.line(e[0]-1,e[1]+2,e[0]+5,e[1]+2,K.lil[0])});g.B();g.F();
 /* torso: fitted, high collar, crossed front */
 s.cap(...hip,...ch,3.7,5.3,K.ink);s.poly([[ch[0]+1,ch[1]-3],[ch[0]+5.6,ch[1]-1],[ch[0]+5.4,ch[1]+5],[X+3.6,Y-3],[X,Y-3]],[K.ink[1],K.ink[1],K.ink[2]]);
 s.line(ch[0]+5,ch[1]-1,X-1,Y-6,K.ivory[1]);s.line(ch[0]+5,ch[1],X-1,Y-5,K.ivory[0]);
 if(!v){/* the coat's near side: slipped to the elbow */s.poly([[ch[0]-5,ch[1]-4],[ch[0]-1,ch[1]-3.4],[ch[0]-1,ch[1]+5],[X-2,Y-1],[X-4,Y+6],[X-8,Y+4],[ch[0]-7,ch[1]+6]],K.ivory);s.line(ch[0]-1,ch[1]-3,X-3,Y+3,K.lil[1])}
 else{s.line(ch[0]-4,ch[1]+2,X+4,Y-7,K.lil[1]);s.line(ch[0]-3,ch[1]+6,X+4,Y-4,K.lil[0])}
 s.cap(X-4,Y-1.6,X+4,Y-1.6,1.7,1.7,K.ivory);s.line(X-4,Y-1,X+5,Y-1,K.lil[0]);
 s.poly([[X+1,Y],[X+5,Y],[X+8+sw*.3-w*.4,Y+11],[X+5,Y+16],[X+3+sw*.2-w*.4,Y+10]],K.ivory);s.poly([[X-1,Y],[X+2,Y],[X+3+sw*.3-w*.4,Y+13],[X-1-w*.4,Y+18],[X-2,Y+8]],K.ink);s.line(X+5,Y+1,X+8+sw*.3-w*.4,Y+11,K.lil[1]);
 /* neck, head, blindfold */
 s.cap(...ch,...nk,2,1.9,K.skin);s.poly([[nk[0]-4,nk[1]+4],[nk[0]-4,nk[1]-1.6],[nk[0]+1,nk[1]+1],[nk[0]+4,nk[1]+.4],[nk[0]+4,nk[1]+4]],K.ink);s.line(nk[0]-4,nk[1]-1,nk[0]+4,nk[1]+1,K.ivory[1]);
 s.ell(h[0]-1.4,h[1]-1.2,5.3,5.7,hc);face(s,h,K.skin,0,{blind:1});s.px(h[0]+3,h[1]+4,K.skin[0]);s.px(h[0]+4,h[1]+4,K.skin[0]);
 if(!v){s.poly([[h[0]-6,h[1]-1.4],[h[0]+5.6,h[1]-2],[h[0]+5.8,h[1]+1.6],[h[0]-6,h[1]+2]],K.ivory);s.line(h[0]-4,h[1]+2,h[0]+5,h[1]+1,K.ivory[0]);s.px(h[0]+3,h[1],K.lil[1]);s.px(h[0]+4,h[1],K.lil[1])}
 if(!v){const f0=w*.15;s.poly([[h[0]-6,h[1]-1],[h[0]-4,h[1]-6.6],[h[0]+1,h[1]-8],[h[0]+5,h[1]-6],[h[0]+6-f0,h[1]-2.6],[h[0]+4.6-f0,h[1]-3.6],[h[0]+3,h[1]-2.6],[h[0]+1.6,h[1]-3.6],[h[0]-.6,h[1]-2.4],[h[0]-1.8,h[1]-2],[h[0]-2.4,h[1]+5],[h[0]-4.4,h[1]+3]],hc);
 s.line(h[0]-2,h[1]-6,h[0]+3,h[1]-5.6,hc[2]);s.line(h[0]-3,h[1]-4,h[0]-1,h[1]-6,hc[2]);if(!v){s.cap(r0[0]+.6,r0[1]-.6,r0[0]-1.6,r0[1]+1,1.7,1.7,K.ivory);s.px(...r0,K.lil[1])}
}
 if(!v)strand(s,[[h[0]-2,h[1]-1],[h[0]-2.6-w*.2,h[1]+5],[h[0]-1.6-w*.4,h[1]+(v?14:11)]],v?1.4:1.2,.4,hc);
 /* B: the band goes on last, over the hair, so nothing breaks its line */
 if(v){const y0=Math.round(h[1]-1.6),x0=Math.round(h[0]-6),x1=Math.round(h[0]+5);for(let y=0;y<5;y++)for(let x=x0;x<=x1+(y&&y<4?1:0);x++)s.px(x,y0+y,y===0?K.lil[0]:y===4?K.band[0]:K.band[1]);for(let x=x1-4;x<=x1+1;x++)s.px(x,y0+2,K.lil[x>x1-2?2:1]);s.cap(x0-.6,y0+1.6,x0+.6,y0+1.6,2,2,K.band);s.px(x0,y0+1,K.lil[1]);
  const f0=w*.12;s.poly([[h[0]-6.4,h[1]],[h[0]-6,h[1]-4],[h[0]-3,h[1]-6.8],[h[0]+1,h[1]-7.2],[h[0]+4,h[1]-5.6],[h[0]+5.6,h[1]-2.6],[h[0]+5-f0,h[1]-1.6],[h[0]+3.4-f0,h[1]-2.6],[h[0]+2-f0,h[1]-1.8],[h[0]+.4,h[1]-2.8],[h[0]-2,h[1]-1.4]],K.hw);
  s.line(h[0]+1,h[1]-7,h[0]-3,h[1]-3,K.hw[0]);s.line(h[0]+1,h[1]-6,h[0]+4,h[1]-3,K.hw[2]);s.line(h[0]-1,h[1]-6,h[0]-5,h[1]-3,K.hw[2]);
  /* the lock in front of the ear crosses the band and hangs to the chest */
  strand(s,[[h[0]-3,h[1]-3],[h[0]-4-w*.2,h[1]+4],[h[0]-3-w*.4,h[1]+11],[h[0]-4.4-w*.6,h[1]+18]],1.5,.4,K.hw)}
 /* near arm and the glaive in hand */
 let tip=[0,0];const eF=ik(sF,hF,9,9,p.bF||1);
 if(!p.back)tip=glaive(s,p.grip?add(ch,...p.grip):eF.h,p.w,t,N,o.hot,v,o);
 if(p.two)armB();
 s.cap(...sF,...eF.e,3,2.4,v?K.skin:K.ink);s.cap(...eF.e,...eF.h,2.4,1.9,K.wrap);for(const k of[.2,.45,.7]){const c=L3(eF.e,eF.h,k);s.px(...c,K.wrap[0]);s.px(c[0]+1,c[1],K.wrap[0])}s.ell(...eF.h,2,2,K.skin);
 if(!v)s.poly([[sF[0]-6,sF[1]+3],[sF[0]-2,sF[1]+4],L3(sF,eF.e,.8),add(L3(sF,eF.e,1),-1,3),[sF[0]-8,sF[1]+11]],K.ivory);else s.line(...pt(L3(sF,eF.e,.5),0,-2),...pt(L3(sF,eF.e,.5),0,2),K.lil[1]);
 return{tip,h,ch,hip,hand:eF.h}}
const PP={idle:{lean:1,hd:-3,lF:13,kF:0,lB:-13,kB:-18,back:1,w:214,hF:[5,16.6],hB:[-7,15.6],bF:1,bB:1,wind:0},
 guard:{lean:-3,hd:2,lF:32,kF:0,lB:-28,kB:-40,w:186,hF:[13,4],hB:[11,13],bF:1,bB:1,two:1,wind:3},
 release:{lean:-2,hd:3,lF:28,kF:-2,lB:-30,kB:-38,w:90,hF:[17,3.4],hB:[-6,14],bF:1,bB:1,wind:7},
 cut:{lean:22,hd:-14,lF:56,kF:2,lB:-46,kB:-62,w:98,hF:[16,4],hB:[2,9],bF:1,bB:1,two:1,wind:13}};

/* ================= the Falter DPS: Shade, short bow ================= */
/* bow held at h, a: where it points. pull 0..1, hot: burning after the ultimate */
function hornbow(s,h,a,t,pull=0,hot=0,arrow=1,Z=1){const q=(l,o=0)=>pt(pt(h,a,l*Z),a+90,o*Z),bend=pull*3.4;
 for(const g of[-1,1]){const P=[[1,g*2.5],[4.5,g*8],[2.5-bend*.5,g*14.5],[-4-bend,g*19.5],[-3.4-bend,g*24],[1-bend,g*26.6]].map(p=>q(...p));strand(s,P,2.2,.7,hot?K.plum:K.mask,1.4);const c=curve(P,12);for(let i=6;i<c.length-4;i++)if(i%2||hot)s.px(...c[i],hot?K.fire[1]:K.cop[1]);for(const k of[.38,.62]){const i=c[Math.floor(c.length*k)];s.poly([add(i,0,0),q(9-k*5,g*(6+k*16)),pt(i,a+90*g,3)],K.cop)}}
 s.cap(...q(0,-3.4),...q(0,3.4),1.8,1.8,K.cop);s.ell(...q(2.6,0),1.7,1.7,K.fire);
 const n=q(lerp(-4,-17.5,pull)),u=q(-3.2-bend,24),l=q(-3.2-bend,-24);s.line(...u,...n,K.fire[1]);s.line(...n,...l,K.fire[1]);
 if(arrow){for(let i=0;i<2;i++)s.line(...q(lerp(-4,-17.5,pull),i*.8),...q(16,i*.8),K.fire[i?1:2]);s.poly([q(15,-2.8),q(25,0),q(15,2.8),q(17,0)],K.fire);s.poly([q(lerp(-4,-17.5,pull)+1,-2.6),q(lerp(-4,-17.5,pull)+7,0),q(lerp(-4,-17.5,pull)+1,2.6),q(lerp(-4,-17.5,pull)+3,0)],K.fire)}
 if(hot)for(let i=0;i<30;i++){const k=(t*.9+i*.381)%1,g=(i%2?1:-1)*(6+(i*7%20)),b=q(4-Math.max(0,Math.abs(g)-12)*.7,g);s.cap(b[0]-k*3,b[1]-k*8,b[0]-k*4,b[1]-k*11,1.5*(1-k)+.2,.3,M(K.fire[k<.35?2:k<.7?1:0]))}
 return n}
function braid(s,P,t,m){const c=curve(P,20),n=c.length,W=k=>k<.86?lerp(3,1.9,k):lerp(1.9,1.1,(k-.86)/.14),dir=i=>{const a=c[Math.max(0,i-2)],b=c[Math.min(n-1,i+2)];return Math.atan2(b[0]-a[0],b[1]-a[1])/rad};
 for(let i=0;i<n;i++)s.ell(...c[i],W(i/n),W(i/n),M(m[1]));
 /* plaits: short strokes that lean in from both sides and meet in the middle */
 let q=0,side=0;for(let i=1;i<n-3;i++){q+=Math.hypot(c[i][0]-c[i-1][0],c[i][1]-c[i-1][1]);if(q<2.2)continue;q=0;side^=1;const a=dir(i),w=W(i/n),g=side?1:-1,o=pt(c[i],a+90*g,w),z=pt(c[i],a,w*1.1);s.line(...o,...z,m[0]);const u=pt(pt(c[i],a,-1),a+90*g,w*.5);s.px(...u,m[2]);if(side)s.px(...pt(u,a,-1),m[2])}
 for(const k of[.45,.86]){const i=Math.floor(k*n),a=dir(i),w=W(k)+.5;s.cap(...pt(c[i],a+90,w-.4),...pt(c[i],a-90,w-.4),.9,.9,K.cop)}
 const e=c[n-1],a=dir(n-1);s.poly([pt(e,a+90,1.6),pt(pt(e,a,4),a+90,2),pt(e,a,10),pt(pt(e,a,4),a-90,1.4),pt(e,a-90,1.2)],K.cop)}
function archer(s,p,t,o={}){const v=o.v||0,L=14.6,b=body(p,{leg:L,torso:15.4,t,neck:3.8,head:5.6}),{hip,ch,nk,hd:h,X,Y}=b,sw=Math.sin(t*2)*2,w=p.wind||0,mk=o.mask??(v?0:1);
 const T=(x,y,k=1)=>[x-w*k,y-w*k*.45],sB=add(ch,2.4,.4),sF=add(ch,-1.4,.6),hB=add(ch,...p.hB),hF=add(ch,...p.hF);
 /* long split coat */
 s.poly([[X-3,Y-4],T(X-9+sw*.3,Y+3,.5),T(X-14+sw*.7,Y+13,.9),T(X-25+sw*1.3,Y+24,1.3),T(X-17+sw,Y+22,1.1),T(X-14+sw,Y+27,1.1),T(X-7+sw*.5,Y+17,.8),[X+1,Y]],K.vio);
 s.poly([[X-1,Y],T(X-6+sw*.4,Y+8,.6),T(X-14+sw,Y+27,1.1),T(X-7+sw*.5,Y+17,.8),[X+1,Y+2]],K.plum);s.line(...T(X-14+sw*.7,Y+13,.9),...T(X-25+sw*1.3,Y+24,1.3),K.cop[1]);s.line(...T(X-25+sw*1.3,Y+24,1.3),...T(X-17+sw,Y+22,1.1),K.cop[1]);s.line(...T(X-17+sw,Y+22,1.1),...T(X-14+sw,Y+27,1.1),K.cop[2]);s.line(X-4,Y-1,...T(X-16+sw,Y+18,1),K.vio[0]);
 /* the braid */
 const br=p.braid||[[-9,-2],[-13,10],[-9,24],[-15,38],[-12,47]];braid(s,o.rope||[[h[0]-4,h[1]-1],...br.map((q,i)=>[h[0]+q[0]+sw*i*i*.08,h[1]+q[1]])],t,K.hair);
 /* far arm holds the bow */
 const eB=ik(sB,hB,8.6,8.6,p.bB||1);
 const g=legs(s,b,p,L,(H,n,e,k,f)=>{const a=L3(H,n,.55);s.cap(H[0]-.4,H[1],...a,3.7,3.1,K.viod);s.cap(...a,...n,3,2.5,K.vio);s.cap(...n,...L3(n,e,.45),2.5,2.4,K.vio);s.cap(...L3(n,e,.45),...e,2.3,1.3,K.vio);
  const up=k=>L3(H,n,k);s.line(...add(up(.6),-3,0),...add(up(.6),3,-1),K.cop[1]);s.line(...add(up(.6),-3,1),...add(up(.6),3,0),K.cop[0]);s.poly([add(n,-1,-3),add(n,3,-1),add(n,1.6,4)],K.cop);
  /* heeled boot */s.poly([[e[0]-1.6,e[1]-2],[e[0]+1.6,e[1]-2],[e[0]+5.6,e[1]+1.8],[e[0]+1,e[1]+1.8]],K.vio);s.line(e[0]-1.4,e[1]-1,e[0]-1.6,e[1]+2,K.cop[1])});g.B();g.F();
 s.cap(...sB,...eB.e,2.4,2,K.vio);s.cap(...eB.e,...eB.h,2.1,1.7,K.cop);
 /* torso: narrow waist, corset lines, high collar */
 const wa=L3(hip,ch,.38);s.cap(X-.3,Y-.4,...wa,4.2,2.9,K.vio);s.cap(...wa,...ch,2.9,3.9,K.vio);s.ell(ch[0]+1.6,ch[1]+3.2,3.5,3,[K.vio[1],K.vio[1],K.vio[2]]);
 s.poly([[ch[0]-3,ch[1]+5.6],[ch[0]+4.6,ch[1]+5.6],[wa[0]+3,wa[1]],[X+4,Y-2],[X-3.6,Y-2],[wa[0]-2.6,wa[1]]],K.viod);s.line(ch[0]-3,ch[1]+5.6,ch[0]+4.6,ch[1]+5.6,K.cop[1]);for(let i=0;i<3;i++){s.px(wa[0]+1.6,wa[1]-3+i*2.4,K.cop[2]);s.px(wa[0],wa[1]-2+i*2.4,K.cop[1])}
 s.line(ch[0]+1,ch[1]-3,ch[0]+4,ch[1]+2,K.cop[1]);
 s.cap(X-4,Y-1,X+4,Y-1.4,1.2,1.2,K.cop);s.ell(X+2,Y-1,1.7,1.7,K.fire);
 /* front panel of the coat, open at the leg */s.poly([[X-3.6,Y],[X+1,Y],[X+1-w*.4+sw*.3,Y+9],[X-3-w*.6+sw*.5,Y+17],[X-6-w*.5,Y+9]],K.vio);s.line(X+1,Y+1,X+1-w*.4+sw*.3,Y+9,K.cop[1]);s.line(X+1-w*.4+sw*.3,Y+9,X-3-w*.6+sw*.5,Y+17,K.cop[2]);
 /* neck and head */
 s.cap(...ch,...nk,1.6,1.5,K.skin);s.poly([[nk[0]-3.6,nk[1]+4],[nk[0]-4,nk[1]-1.4],[nk[0]+.4,nk[1]+1.4],[nk[0]+3.4,nk[1]+.6],[nk[0]+3.4,nk[1]+4]],K.vio);s.line(nk[0]-4,nk[1]-1,nk[0]+.4,nk[1]+1.6,K.cop[2]);
 s.ell(h[0]-1.6,h[1]-1.2,5.4,5.7,K.hair);face(s,h,K.skin,K.fire[0],{lip:K.cor[0]});s.px(h[0]+1,h[1]-1,INK);s.px(h[0]+2,h[1]-1,INK);
 /* hair: swept to one side, a lock beside the face */
 const fringe=()=>{s.poly([[h[0]-6,h[1]],[h[0]-4.6,h[1]-5.6],[h[0],h[1]-7.6],[h[0]+4,h[1]-6.4],[h[0]+6,h[1]-2.6],[h[0]+3.6,h[1]-3.4],[h[0]+1,h[1]-2.8],[h[0]-.4,h[1]+.6],[h[0]-1.4,h[1]+5],[h[0]-3,h[1]+4],[h[0]-5,h[1]+3]],K.hair);s.line(h[0]-3,h[1]-5.4,h[0]+3,h[1]-5.6,K.hair[2]);s.line(h[0]-4,h[1]-3,h[0]-1,h[1]-4.6,K.hair[2]);strand(s,[[h[0]+.4,h[1]-2],[h[0]-.6-w*.15,h[1]+4],[h[0]+.6-w*.4,h[1]+10]],1.3,.4,K.hair)};
 fringe();s.px(h[0]-1,h[1]+6,K.cop[2]);s.px(h[0]-1,h[1]+7,K.fire[1]);
 const horn=(x,y,z,m)=>strand(s,[[h[0]+x,h[1]+y],[h[0]+x-1*z,h[1]+y-5*z],[h[0]+x-7*z,h[1]+y-8.6*z],[h[0]+x-13*z,h[1]+y-6.4*z],[h[0]+x-15.4*z,h[1]+y-10*z]],2*z,.4,m,.8);
 if(mk===1){horn(4,-4.4,.82,K.viod);/* half mask: brow to cheekbone */s.poly([[h[0]-1.4,h[1]-4],[h[0]+4.4,h[1]-5],[h[0]+6,h[1]-1],[h[0]+6.6,h[1]+1.6],[h[0]+3.4,h[1]+2.2],[h[0]+1,h[1]+1.8],[h[0]-1,h[1]]],K.mask);s.line(h[0]+2,h[1]-.4,h[0]+5,h[1],K.fire[2]);s.px(h[0]+3,h[1]+1,K.fire[1]);s.px(h[0]+4,h[1]+1,K.fire[0]);s.line(h[0]-1,h[1]+.8,h[0]+3,h[1]+2.4,K.cop[1]);s.line(h[0]+3,h[1]+2.4,h[0]+6.4,h[1]+1.6,K.cop[2]);horn(2,-5,1,K.horn);s.line(h[0]-1,h[1]-4,h[0]+4,h[1]-5,K.cop[1])}
 else if(mk===2){horn(5,-4.4,1.1,K.viod);s.poly([[h[0]-2,h[1]-5],[h[0]+4.4,h[1]-6],[h[0]+7,h[1]-1],[h[0]+7,h[1]+3],[h[0]+4,h[1]+8],[h[0]+.6,h[1]+5],[h[0]-2,h[1]+1]],K.mask);s.line(h[0]+1.6,h[1]-1.4,h[0]+5.6,h[1]+.4,K.fire[2]);s.line(h[0]+2.6,h[1],h[0]+5,h[1]+1,K.fire[1]);s.line(h[0]+3,h[1]+4,h[0]+6,h[1]+3,K.cop[1]);s.line(h[0]+3,h[1]+2,h[0]+4,h[1]+7,K.cop[1]);s.line(h[0]-2,h[1]+1,h[0]+4,h[1]+8,K.cop[2]);horn(2.4,-5.4,1.35,K.horn);for(let i=0;i<9;i++){const k=(t*.8+i*.31)%1;s.px(h[0]+3-k*12,h[1]-1-k*9+Math.sin(i*3+t*3)*3,K.fire[k<.4?2:k<.7?1:0])}}
 else{/* no mask: copper crescents in the hair */for(const[a,l]of[[-172,8],[-150,9],[-128,8]])s.cap(h[0]-3.6,h[1]-4,...pt([h[0]-3.6,h[1]-4],a,l),1.3,.4,K.cop);s.line(h[0]-3,h[1]-3.6,h[0]+4.6,h[1]-4,K.cop[1]);s.px(h[0]+5,h[1]-3,K.fire[1]);s.px(h[0]+4,h[1]-3,K.fire[2]);/* the mask hangs at her hip */if(!p.pull)s.poly([[X-5,Y],[X-1,Y-.6],[X-1.4,Y+4],[X-3,Y+6],[X-5.4,Y+3]],K.mask),s.line(X-4,Y+2,X-2,Y+2,K.fire[1])}
 /* bow in the far hand, near arm draws */
 const n=o.arm?o.arm(s,eB.h,p.w,t,p.pull||0,p.arrow??0,1.08):hornbow(s,eB.h,p.w,t,p.pull||0,o.hot,p.arrow??0);s.ell(...eB.h,1.8,1.8,K.vio);
 const eF=ik(sF,p.pull?n:hF,8.6,8.6,p.bF||1);s.cap(...sF,...eF.e,2.7,2.1,K.vio);s.line(...pt(eF.e,0,-2),...pt(eF.e,0,1),K.cop[2]);s.cap(...eF.e,...eF.h,2.2,1.6,K.vio);const c=L3(eF.e,eF.h,.62);s.cap(...L3(eF.e,eF.h,.5),...L3(eF.e,eF.h,.78),2.1,1.9,K.cop);s.ell(...eF.h,1.6,1.6,K.skin);
 /* a small pauldron like a folded wing */for(const[a,l]of[[-150,7],[-118,8.6],[-86,7.6]])s.cap(sF[0]-.6,sF[1]-1,...pt([sF[0]-.6,sF[1]-1],a,l),2,.5,K.cop);s.ell(sF[0]-.4,sF[1]-.6,2.6,2.3,K.plum);
 if(p.held){const q=Q(eF.h,p.held);s.line(...q(-10),...q(8),K.fire[1]);s.poly([q(7,-2.2),q(15,0),q(7,2.2)],K.fire);s.poly([q(-11,-2),q(-6,0),q(-11,2)],K.fire)}
 return{tip:Q(eB.h,p.w)(26),h,ch,hip,hand:eB.h}}
const AP={idle:{lean:-3,hd:4,lF:13,kF:2,lB:-12,kB:-13,w:74,hB:[14.6,10],hF:[13,13.4],bB:1,bF:1,pull:0,wind:0,braid:[[-9,1],[-12,11],[-13,22],[-13,33],[-12,42]]},
 draw:{lean:-5,hd:6,lF:32,kF:2,lB:-22,kB:-34,w:90,hB:[17,-1],hF:[0,0],bB:1,bF:-1,pull:1,arrow:1,wind:8,braid:[[-10,0],[-19,6],[-28,14],[-37,20],[-46,23]]},
 air:{lean:-10,hd:10,lF:34,kF:-6,lB:-22,kB:-66,up:26,w:66,hB:[16,4],hF:[0,0],bB:1,bF:-1,pull:1,arrow:1,wind:7,braid:[[-9,-3],[-18,-7],[-28,-12],[-38,-18],[-46,-26]]}};

/* ================= the Falter support: Iron, greatbow ================= */
function greatbow(s,h,a,t,pull=0,v=0,arrow=0){const q=Q(h,a),b=pull*5;/* grip at the lower third: long side up */
 const W=v?K.sild:K.wood,lim=(pts,r0)=>{const P=pts.map(p=>q(...p));strand(s,P,r0,1.1,W,1.2);const c=curve(P,12);for(let i=4;i<c.length;i+=1)s.px(c[i][0]+1,c[i][1],W[2]);return c};
 const up=[[0,3],[5,14],[5-b*.4,30],[-1-b,45],[-5-b*1.3,55],[-1-b*1.3,61]],lo=[[0,-3],[4,-10],[3-b*.4,-19],[-3-b*.9,-27],[-1-b*.9,-32]];
 const c1=lim(up,2.7),c2=lim(lo,2.6);
 for(const[c,ks]of[[c1,[.16,.36,.56,.74]],[c2,[.3,.62]]])for(const k of ks){const i=Math.floor(k*c.length),d=Math.atan2(c[i+1][0]-c[i][0],c[i+1][1]-c[i][1])/rad;s.cap(...pt(c[i],d+90,2.4),...pt(c[i],d-90,2.4),1.3,1.3,v?K.org:K.sil);s.line(...pt(pt(c[i],d,2),d+90,2),...pt(pt(c[i],d,2),d-90,2),K.org[1])}
 for(const[c,g]of[[c1,1],[c2,-1]]){const e=c[c.length-1];s.poly([add(e,-1,-1),pt(e,a+70*g,7),pt(e,a+130*g,2.4)],K.sil);s.ell(...e,1.6,1.6,K.sil)}
 if(v)for(const[l,o]of[[6,18],[5,27],[4,-14]])s.poly([q(l,o-2),q(l+7,o+(o>0?4:-4)),q(l,o+2)],K.sil);
 s.cap(...q(0,-4),...q(0,4),2.3,2.3,K.leather);s.line(...q(1,-3),...q(1,3),K.org[1]);
 const n=q(lerp(-6.4,-19.6,pull)),u=q(-5-b*1.3,56),l=q(-2.4-b*.9,-28);s.line(...u,...n,K.sil[2]);s.line(...n,...l,K.sil[2]);
 if(arrow)bolt(s,n,a,40);return n}
function bolt(s,n,a,len){const q=Q(n,a);s.line(...q(0),...q(len),K.sild[2]);s.line(...q(0,.9),...q(len,.9),K.sild[1]);s.poly([q(len-2,-1),q(len+1,-4.6),q(len+14,0),q(len+1,4.6),q(len-2,1)],K.sil);s.line(...q(len+1),...q(len+12),K.org[2]);s.cap(...q(len-3,-1.6),...q(len-3,1.6),1.1,1.1,K.org);for(const g of[-1,1])s.poly([q(1,g),q(0,g*4),q(8,g*3.4),q(11,g)],K.org)}
function warden(s,p,t,o={}){const v=o.v||0,L=17.4,b=body(p,{leg:L,torso:18.4,t,neck:5,head:6.4}),{hip,ch,nk,hd:h,X,Y}=b,sw=Math.sin(t*1.6)*2.2,w=p.wind||0;
 const T=(x,y,k=1)=>[x-w*k,y-w*k*.45],sB=add(ch,4.2,.4),sF=add(ch,-2.8,.8),hB=add(ch,...p.hB),hF=add(ch,...p.hF);
 /* three great arrows across the back */
 if(!p.arrow)for(const[d,l]of[[0,1],[4,0],[8,2]]){const e=add(ch,-7-d,-15-l+d*.9);s.line(...e,ch[0]-1-d*.4,ch[1]+17,K.sild[1]);for(const g of[-1,1])s.poly([add(e,g,8),add(e,g*3.4-1,4),add(e,g*3-2,-3),add(e,-1,0)],K.org)}
 /* scarf, or half cape */
 if(!v)for(const[k,l,r]of[[1,25,3.4],[0,37,4]])cloth(s,[[nk[0]-4,nk[1]+1],T(nk[0]-11,nk[1]+4+sw*.4,.4),T(nk[0]-l*.62,nk[1]+14+k*9-sw,.9),T(nk[0]-l*.72,nk[1]+25+k*9+sw,1.2),T(nk[0]-l,nk[1]+35+k*8-sw*.6,1.6)],2.2,r,K.org,7);
 else{s.poly([[ch[0]-4,ch[1]-3],T(ch[0]-14,ch[1]+8,.3),T(X-18+sw*.5,Y+2,.7),T(X-27+sw,Y+24,1.2),T(X-19+sw,Y+22),T(X-16+sw,Y+29),T(X-8+sw*.4,Y+20,.7),[X,Y]],K.org);s.poly([[ch[0]-3,ch[1]+7],T(X-12+sw*.5,Y+4,.6),T(X-16+sw,Y+29),T(X-8+sw*.4,Y+20,.7),[X,Y]],K.leather);s.line(...T(X-13,Y-2,.5),...T(X-22+sw,Y+22),K.org[0])}
 /* far arm: plated, holds the bow */
 const eB=ik(sB,hB,10.5,10.5,p.bB||1);
 /* long waistcloth behind */
 s.poly([[X-6,Y-2],T(X-12+sw*.4,Y+10,.5),T(X-17+sw*.8,Y+25,1),T(X-10+sw*.6,Y+23,.9),T(X-6+sw*.4,Y+27,.8),[X+1,Y+4]],K.cloth);s.line(...T(X-17+sw*.8,Y+25,1),...T(X-10+sw*.6,Y+23,.9),K.org[1]);s.line(...T(X-10+sw*.6,Y+23,.9),...T(X-6+sw*.4,Y+27,.8),K.org[1]);
 const g=legs(s,b,p,L,(H,n,e,k,f)=>{s.cap(...H,...n,4,3.1,K.cloth);s.cap(...n,...e,2.9,2,K.sild);s.cap(...pt(n,k,3),...L3(n,e,.86),3,2.2,f?K.sil:K.sild);s.poly([add(n,-2,-3),add(n,3,-3.4),add(n,4,1),add(n,1,4),add(n,-2,1)],K.sil);s.line(...pt(pt(n,k,8),k+90,3),...pt(pt(n,k,8),k-90,3),K.org[1]);s.cap(e[0]-.6,e[1]+.2,e[0]+5,e[1]+1,2,1.3,K.sild);s.line(e[0]-2,e[1]+2,e[0]+6,e[1]+2,K.sil[1])});g.B();g.F();
 /* chest */
 s.cap(X,Y-1,...L3(b.hip,ch,.4),4.2,4.1,K.cloth);s.cap(...L3(b.hip,ch,.4),...ch,4.1,6,K.cloth);s.poly([[ch[0]-2,ch[1]-4],[ch[0]+5.6,ch[1]-3.6],[ch[0]+7,ch[1]+2],[ch[0]+5,ch[1]+8],[ch[0]-1,ch[1]+8.4],[ch[0]-4,ch[1]+3]],K.sil);s.line(ch[0]-4,ch[1]+4,ch[0]-1,ch[1]+8,K.sild[0]);s.line(ch[0]+2,ch[1]-3,ch[0]+2,ch[1]+7,K.sild[1]);s.line(ch[0]-1,ch[1]+8,ch[0]+5,ch[1]+8,K.org[1]);
 s.line(ch[0]-5,ch[1]-1,X+3,Y-5,K.leather[1],2);
 s.cap(X-4,Y-1.6,X+4,Y-1.8,1.7,1.7,K.leather);s.ell(X+3,Y-1.6,2,2,K.sil);s.px(X+3,Y-2,K.org[2]);
 s.poly([[X,Y+1],[X+5,Y],[X+7+sw*.3-w*.4,Y+13],[X+5,Y+22],[X+2+sw*.2-w*.4,Y+17],[X,Y+9]],K.org);s.line(X+4,Y+2,X+6+sw*.3-w*.4,Y+18,K.org[0]);s.poly([[X-5,Y],[X,Y],[X,Y+8],[X-4,Y+11],[X-6,Y+5]],K.sil);s.line(X-5,Y+4,X,Y+5,K.sild[0]);
 /* head */
 s.cap(...ch,...nk,2.4,2.1,K.tan);
 if(!v){strand(s,[[h[0]-3,h[1]-3],T(h[0]-8,h[1]+1,.2),T(h[0]-9+sw*.2,h[1]+8,.6)],3.6,.8,K.grey)}else{strand(s,[[h[0]-3,h[1]-4],T(h[0]-9,h[1]-4,.2),T(h[0]-13+sw*.3,h[1]+3,.7),T(h[0]-13+sw*.6,h[1]+12,1)],2.6,.5,K.grey)}
 s.ell(h[0]-1.4,h[1]-1.4,6,6.2,K.grey);const f=[K.tan[1],K.tan[1],K.tan[2]];s.ell(h[0]+1,h[1]+.2,4.7,5.3,f);s.poly([[h[0]+.6,h[1]+2],[h[0]+5.8,h[1]+1],[h[0]+5,h[1]+6],[h[0]+1,h[1]+6.6]],f);s.px(h[0]+6,h[1]+2,K.tan[2]);
 {const x=Math.floor(h[0]+.5),y=Math.floor(h[1]+.5);for(let i=1;i<6;i++)for(let j=-2;j<2;j++)s.px(x+i,y+j,K.tan[i>4?2:1]);for(let i=2;i<6;i++)s.px(x+i,y-3,K.grey[1]);for(let i=2;i<5;i++)s.px(x+i,y-1,INK);s.px(x+2,y,K.tan[0]);s.px(x+3,y,hex('#efe3da'));s.px(x+4,y,hex('#8a4a1c'))}
 /* an old scar along the cheekbone, dark and flat: anything bright or upright here reads as a tear */s.line(h[0],h[1]+3,h[0]+2,h[1]+2,K.tan[0]);
 s.line(h[0]-1,h[1]+3,h[0]+1,h[1]+6,K.grey[2]);s.line(h[0]+1,h[1]+6,h[0]+4,h[1]+6,K.grey[2]);s.px(h[0]+4,h[1]+5,K.grey[2]);s.px(h[0]+3,h[1]+4,K.tan[0]);s.px(h[0]+4,h[1]+4,K.tan[0]);
 s.poly([[h[0]-6.4,h[1]+1],[h[0]-6,h[1]-5],[h[0]-2,h[1]-8.6],[h[0]+3.6,h[1]-8.4],[h[0]+6.4,h[1]-5],[h[0]+5,h[1]-3.4],[h[0]+2,h[1]-4],[h[0]-.6,h[1]-2],[h[0]-1.6,h[1]+3],[h[0]-4,h[1]+4]],K.grey);
 for(const[a,c,d,e]of[[3,-7.4,-3,-4],[1,-8,-5,-3],[-2,-3,-3,3],[4.4,-6,1,-4.4]])s.line(h[0]+a,h[1]+c,h[0]+d,h[1]+e,K.greyl);if(v)s.cap(h[0]-7,h[1]-4.6,h[0]-8,h[1]-3,1.4,1.4,K.org);
 /* scarf collar or fur */
 if(!v){s.cap(nk[0]-3,nk[1]+2.4,nk[0]+3,nk[1]+3,2.3,2,K.org);s.line(nk[0]-3,nk[1]+2,nk[0]+3,nk[1]+4,K.org[0])}
 else {s.poly([[nk[0]-6,nk[1]+5],[nk[0]-5,nk[1]-2],[nk[0]-1,nk[1]+2],[nk[0]+4,nk[1]+1.6],[nk[0]+5,nk[1]+5]],K.org);s.line(nk[0]-5,nk[1]-2,nk[0]-1,nk[1]+2,K.sil[2]);s.line(nk[0]-1,nk[1]+2,nk[0]+4,nk[1]+2,K.sil[2])}
 /* bow arm and the big shoulder */
 s.cap(...sB,...eB.e,2.9,2.6,K.sild);const n=o.bare?eB.h:o.arm?o.arm(s,eB.h,p.w,t,p.pull||0,p.arrow??0,1.5):greatbow(s,eB.h,p.w,t,p.pull||0,v,p.arrow);s.cap(...eB.e,...eB.h,2.9,2.2,K.sil);s.line(...pt(L3(eB.e,eB.h,.5),0,-3),...pt(L3(eB.e,eB.h,.5),0,3),K.org[1]);s.ell(...eB.h,2.2,2.2,K.sild);s.poly([add(eB.e,-2,-1),add(eB.e,-1,-4.4),add(eB.e,2,-2),add(eB.e,1,2)],K.sil);
 const P=add(sB,1.4,.6);for(const[d,r,m]of[[7,3.7,K.sild],[3.8,4.7,K.plate],[0,5.4,K.plate]]){s.ell(P[0]+d*.42,P[1]+d*.95,r,r*.72,m);s.line(P[0]+d*.42-r*.8,P[1]+d*.95+r*.42,P[0]+d*.42+r*.8,P[1]+d*.95+r*.42,K.org[1])}
 s.poly([[P[0]+1,P[1]-3],[P[0]+3,P[1]-7.4],[P[0]+7,P[1]-9],[P[0]+6,P[1]-4],[P[0]+5,P[1]-1]],K.sil);s.line(P[0]+1,P[1]-3,P[0]+3,P[1]-7,K.org[1]);s.ell(P[0]+1,P[1]-1,1.6,1.6,K.org);
 /* bare arm that draws: it has done this for years */
 const eF={e:add(sF,...p.el),h:L3(hF,n,p.pull||0)};s.ell(sF[0]-.2,sF[1]+.2,3.5,3.4,K.tan);s.cap(...sF,...eF.e,3,2.3,K.tan);const m1=L3(sF,eF.e,.5);s.line(...pt(m1,0,-1),...pt(m1,20,1.4),K.tan[0]);
 s.cap(...eF.e,...eF.h,2.4,1.7,K.tan);s.cap(...L3(eF.e,eF.h,.36),...L3(eF.e,eF.h,.84),2.4,2.1,K.leather);for(const k of[.4,.8]){const c=L3(eF.e,eF.h,k),a=Math.atan2(eF.h[0]-eF.e[0],eF.h[1]-eF.e[1])/rad;s.line(...pt(c,a+90,2.2),...pt(c,a-90,2.2),K.org[1])}s.ell(...eF.h,1.9,1.9,K.tan);s.px(eF.h[0]+1,eF.h[1]+1,K.tan[0]);
 return{tip:Q(n,p.w)(54),h,ch,hip,hand:eB.h}}
const WP={idle:{lean:-1,hd:1,lF:12,kF:0,lB:-13,kB:-16,w:90,hB:[17,12],hF:[-3.6,20.6],el:[-2.4,9.6],bB:1,pull:0,wind:0},
 draw:{lean:-3,hd:3,lF:34,kF:2,lB:-26,kB:-38,w:90,hB:[20.6,-3.6],hF:[-1,-4],el:[-9.4,-2.4],bB:1,pull:1,arrow:1,wind:8}};

/* ================= the half healer: Tide, a polearm that drinks ================= */
/* fill 0..1: how much it holds. v1: the dark noble's, a thorned lancet */
function siphon(s,h,a,t,fill=.6,v=0){const q=Q(h,a),liq=v?K.seal:K.blood,sh=v?K.wined:K.sea,tr=v?K.bone:K.cor;
 s.cap(...q(-31),...q(18),1.2,1.2,sh);s.line(...q(-30,-.6),...q(17,-.6),sh[2]);
 /* a soft tube winds down the shaft, pulsing */
 for(let l=-24;l<18;l+=.5){const o=Math.sin(l*.42)*2.8,f=Math.cos(l*.42)>0;if(f){const k=((l*.045-t*.9)%1+1)%1;s.ell(...q(l,o),.95,.95,M(k<.3?liq[2]:liq[1]))}}
 s.cap(...q(-34),...q(-31),.5,2.1,tr);for(const g of[-1,1])strand(s,[q(-30,g),q(-33,g*4),q(-37,g*3)],1.1,.4,tr);
 if(!v){/* coral grows round the root of the blade */
  for(const g of[-1,1]){strand(s,[q(15,g),q(20,g*5),q(26,g*6.4)],1.7,.6,K.cor);strand(s,[q(20,g*5),q(21,g*8.4),q(24,g*10)],1.1,.5,K.cor);strand(s,[q(13,g),q(13,g*4.6),q(16,g*7.4)],1.2,.5,K.cor)}
  const O=[[18,-2],[23,-5.2],[31,-6],[40,-3.6],[51,1.6],[41,3.8],[31,5.4],[23,4.8],[18,2]],I=[[21,-1.4],[25,-3.2],[31,-3.8],[39,-2],[45,.8],[39,2],[31,3.2],[25,2.8],[21,1.4]];
  s.poly(O.map(p=>q(...p)),[K.glass[0],K.glass[1],K.glass[2]]);s.poly(I.map(p=>q(...p)),[K.sea[0],K.sea[0],K.sea[1]]);
  const L=21+24*fill,J=I.filter(p=>p[0]<L);if(J.length>2){const up=J.filter(p=>p[1]<0),lo=J.filter(p=>p[1]>0),wv=Math.sin(t*3)*.8;s.poly([...up,[L+wv,-1.2],[L-wv,1.2],...lo].map(p=>q(...p)),liq)}
  for(let i=0;i<4;i++){const k=(t*.35+i*.27)%1;s.px(...q(22+k*22*fill,Math.sin(i*4+t*2)*1.6),WHITE)}s.line(...q(24,-4.2),...q(38,-3.4),WHITE);s.poly([q(49,.6),q(58,3),q(50,2.6)],K.glass)}
 else{for(const g of[-1,1]){s.poly([q(16,g*1.4),q(22,g*5.4),q(33,g*5.6),q(47,g*1),q(34,g*3.4),q(24,g*3),q(19,g)],K.bone);s.poly([q(15,g),q(12,g*7),q(17,g*3)],K.bone);s.poly([q(26,g*5),q(22,g*9.6),q(31,g*5)],K.bone)}
  s.poly([q(20,-1.6),q(26,-2.6),q(34,-2.4),q(43,0),q(34,2.4),q(26,2.6),q(20,1.6)],[K.wined[0],K.wined[1],K.wined[1]]);const L=20+23*fill;s.poly([q(20,-1.6),q(26,-2.6),q(Math.min(L,34),-2.4),q(L,0),q(Math.min(L,34),2.4),q(26,2.6),q(20,1.6)],liq);s.line(...q(24,-2),...q(L-3,-1.6),WHITE);s.poly([q(42,-1.4),q(59,0),q(42,1.4)],K.bone)}
 return q(v?55:58,v?0:3)}
/* the hood: a jellyfish bell, seen through. Strands hang from its edge */
function bell(s,c,t,o={}){const G=ghost(s,{rim:K.seal[2],al:.72,behind:true}),pu=Math.sin(t*1.9)*.8,rx=19.5+pu,ry=16.5-pu,w=o.wind||0,B=x=>-(x<0?w*.35:0),e=[];
 for(let i=0;i<=28;i++){const a=Math.PI*(1+i/28),x=Math.cos(a)*rx;e.push([c[0]+x+B(x),c[1]+Math.sin(a)*ry])}
 const rim=[];for(let i=0;i<=30;i++){const k=1-i/30,x=lerp(-rx,rx,k);rim.push([c[0]+x+B(x),c[1]+1.6+Math.abs(Math.sin(k*Math.PI*6))*2.6+Math.sin(k*Math.PI)*1.6])}
 G.poly([...e,...rim],[K.sea[1],K.seal[0],K.seal[1]]);G.ell(c[0]+3,c[1]-3,12,8,[K.seal[0],K.seal[1],K.seal[1]]);
 for(const k of[-.7,-.36,0,.36,.7])thread(G,[[c[0]+k*3,c[1]-ry+1],[c[0]+k*rx*.78,c[1]-ry*.6],[c[0]+k*rx*1.12+B(k),c[1]+1]],K.sea[1]);
 thread(G,[[c[0]-11,c[1]-10],[c[0]-4,c[1]-14],[c[0]+5,c[1]-13.6]],K.glass[2]);
 for(const[x,y,q]of[[-10,-7,2.2],[-2,-11,1.8],[7,-9.4,2.2],[13,-4,1.6],[-15,-2,1.4]]){G.ell(c[0]+x,c[1]+y,q,q*.8,M(K.cor[1]));G.px(c[0]+x,c[1]+y,K.cor[2])}
 return()=>{for(let i=0;i<30;i++){s.line(...rim[i],...rim[i+1],K.seal[2]);s.line(...add(rim[i],0,1),...add(rim[i+1],0,1),K.seal[i%5?0:1])}for(let i=0;i<30;i+=5){const q=rim[i],f=Math.sin(t*2+i)*.8;s.ell(q[0]-.5,q[1]+1.4,1.1,1.1,K.cor);if(i>2&&i!==15&&i!==20){s.line(q[0]-.5,q[1]+2,q[0]-.5+f,q[1]+6,K.seal[1]);s.px(q[0]-.5+f,q[1]+7,K.blood[1])}}}}
function jelly(s,p,t,o={}){const L=12.4,b=body(p,{leg:L,torso:14,t,neck:3.6,head:5.6}),{hip,ch,nk,hd:h,X,Y}=b,sw=Math.sin(t*1.7)*2.4,w=p.wind||0;
 const T=(x,y,k=1)=>[x-w*k,y-w*k*.4],sB=add(ch,-2,.4),sF=add(ch,2.4,.4),hF=add(ch,...p.hF),hB=add(ch,...p.hB),H=[h[0]-1.6,h[1]-8.4];
 /* the hood comes first: it is behind her. So are the strands and the two frilled arms under it */
 const rimOn=bell(s,H,t,{wind:w}),G=s.gs;
 for(let i=0;i<8;i++){const x=-18+i*3.1,l=[36,48,41,52,38,46,33,28][i],P=[];for(let j=0;j<=5;j++){const k=j/5;P.push(T(H[0]+x-k*7+Math.sin(t*1.6+i*1.3-k*4.6)*(1+k*4.4),H[1]+3+l*k,k*1.3))}thread(s,P,k=>i%2?(k>.75?K.blood[1]:K.cor[1]):(k>.7?K.seal[2]:K.seal[0]));const e=P[5];if(e[1]<GY-1)s.ell(...e,1.1,1.1,i%2?K.blood:K.seal)}
 for(const[x,l,r,m]of[[-13,43,3.2,[K.seal[0],K.seal[1],K.seal[2]]],[-7,38,2.8,K.cor]]){const P=[];for(let j=0;j<=5;j++){const k=j/5;P.push(T(H[0]+x-k*9+Math.sin(t*1.4+x-k*3.6)*(1.4+k*3),H[1]+4+l*k,k*1.3))}const c=curve(P,12);for(let i=0;i<c.length-1;i++){const k=i/c.length,q=r*(1-k*.8)+Math.sin(i*.95)*1.1*(1-k*.5);G.line(c[i][0]-q,c[i][1],c[i][0]+q,c[i][1]+.5,m[1]);G.px(c[i][0]-q,c[i][1],m[2]);G.px(c[i][0]+q,c[i][1],m[2]);if(i%2)G.px(...c[i],m[0])}}
 const eB=ik(sB,hB,8.2,8.2,p.bB||1),armB=()=>{s.cap(...sB,...eB.e,2.2,1.9,K.skin);s.cap(...eB.e,...eB.h,2,1.6,K.sea);s.ell(...eB.h,1.7,1.7,K.skin)};if(!p.two)armB();
 /* legs under the skirt */
 const g=legs(s,b,p,L,(A,n,e)=>{s.cap(...A,...n,2.8,2.1,K.skin);s.cap(...n,...e,2.1,1.2,K.skin);s.cap(...L3(n,e,.45),...e,2,1.4,K.sea);s.line(...add(L3(n,e,.45),-2,0),...add(L3(n,e,.45),2,0),K.cor[1]);s.cap(e[0],e[1]+.6,e[0]+3.6,e[1]+1.4,1.3,.8,K.sea)});g.B();g.F();
 /* three layers of skirt, each with a frilled edge */
 const tier=(y0,y1,a,bk,m,f)=>{const n=9,P=[];for(let i=0;i<=n;i++){const k=i/n,x=lerp(bk,a,k);P.push([X+x-(1-k)*w*.9+Math.sin(t*2+i*1.3)*.7,Y+y1+(i%2?2.6:0)-Math.pow(k,2)*5-(1-k)*w*.35])}s.poly([[X+3,Y+y0],[X-3.6,Y+y0],...P],m);for(let i=0;i<n;i++)s.line(...P[i],...P[i+1],f);for(let i=1;i<n;i+=2)s.line(X-1+i*.4,Y+y0+3,P[i][0],P[i][1]-2,m[0])};
 tier(1,23,6,-17,K.sea,K.seal[1]);tier(0,16,7,-13,K.pearl,K.cor[1]);tier(-2,9,6.6,-9,K.seal,K.pearl[2]);
 /* bodice */
 const wa=L3(hip,ch,.36);s.cap(X,Y-1,...wa,3.6,2.7,K.pearl);s.cap(...wa,...ch,2.7,3.7,K.pearl);s.ell(ch[0]+1.6,ch[1]+3.2,3.2,2.7,[K.pearl[1],K.pearl[1],K.pearl[2]]);s.cap(ch[0]-2,ch[1]-1.6,ch[0]+3,ch[1]-1.6,1.7,1.5,K.skin);s.line(ch[0]-3,ch[1]+1,ch[0]+4,ch[1]+1,K.cor[1]);s.line(ch[0]+1,ch[1]+6,X+1,Y-3,K.sea[1]);s.line(ch[0]+3,ch[1]+6,X+2,Y-3,K.pearl[0]);s.cap(X-3,Y-2.4,X+3.4,Y-2.4,1.1,1.1,K.cor);s.ell(ch[0]+3,ch[1]+1.6,1.4,1.4,K.blood);
 s.cap(...ch,...nk,1.6,1.5,K.skin);s.line(nk[0]-2,nk[1]+1,nk[0]+2,nk[1]+1,K.cor[1]);
 /* hair: pale, wavy, coral at the ends */
 for(const[x,l,r]of[[-8,30,3],[-4.4,25,2.8]]){const P=[[h[0]-3,h[1]-2],T(h[0]+x+.6,h[1]+6,.2),T(h[0]+x+2+sw*.3,h[1]+l*.55,.5),T(h[0]+x-3+sw*.6,h[1]+l*.8,.8),T(h[0]+x-4+sw*.8,h[1]+l,1)];const c=strand(s,P,r,.6,K.hairs,2.2);for(let i=Math.floor(c.length*.74);i<c.length;i++){const k=(i/c.length-.74)/.26;s.ell(...c[i],lerp(1.9,.6,k),lerp(1.9,.6,k),K.cor)}}
 s.ell(h[0]-1.4,h[1]-1,5.3,5.6,K.hairs);face(s,h,K.skin,K.sea[1],{lip:K.cor[1]});s.px(h[0]+1,h[1]+3,K.cor[1]);s.px(h[0]+2,h[1]+3,K.cor[2]);
 s.poly([[h[0]-5.6,h[1]],[h[0]-4,h[1]-6],[h[0],h[1]-7.4],[h[0]+4.6,h[1]-5.6],[h[0]+6,h[1]-1.6],[h[0]+4.4,h[1]-2.4],[h[0]+2.6,h[1]-1.6],[h[0]+1,h[1]-2.6],[h[0]-.4,h[1]+1],[h[0]-.6,h[1]+7],[h[0]-3,h[1]+5]],K.hairs);s.line(h[0]-2,h[1]-6,h[0]+3,h[1]-5,K.hairs[2]);s.px(h[0]-1,h[1]+7,K.cor[1]);
 for(const[x,y]of[[-3,-5],[-1,-6]])s.ell(h[0]+x,h[1]+y,1.3,1.3,K.cor);
 const eF=ik(sF,hF,8.2,8.2,p.bF||1),tip=(o.arm||siphon)(s,p.grip?add(ch,...p.grip):eF.h,p.w,t,o.fill??.55,0);if(p.two)armB();
 s.cap(...sF,...eF.e,2.3,1.9,K.skin);s.cap(...eF.e,...eF.h,2.1,1.7,K.sea);s.line(...add(eF.e,-2,-1),...add(eF.e,2,1),K.cor[1]);s.ell(...eF.h,1.7,1.7,K.skin);s.cap(...sF,...L3(sF,eF.e,.5),2.9,3.3,K.pearl);s.line(...add(L3(sF,eF.e,.6),-3,1),...add(L3(sF,eF.e,.6),3,1),K.cor[1]);
 rimOn();return{tip,h,ch,hip,hand:eF.h}}
/* the other idea: a pale noble who takes a glass of everything */
function noble(s,p,t,o={}){const L=13.4,b=body(p,{leg:L,torso:15,t,neck:4,head:5.7}),{hip,ch,nk,hd:h,X,Y}=b,sw=Math.sin(t*1.6)*2,w=p.wind||0;
 const T=(x,y,k=1)=>[x-w*k,y-w*k*.4],sB=add(ch,-2,.4),sF=add(ch,2.4,.4),hF=add(ch,...p.hF),hB=add(ch,...p.hB);
 /* cloak that ends in points like a bat's wing */
 s.poly([[ch[0]-3,ch[1]-4],T(ch[0]-12,ch[1]+4,.3),T(X-19+sw*.4,Y-3,.7),T(X-30+sw*1.2,Y+14,1.2),T(X-23+sw,Y+14),T(X-26+sw*1.2,Y+28,1.2),T(X-17+sw*.8,Y+22),T(X-13+sw*.8,Y+30),T(X-6+sw*.4,Y+20,.7),[X,Y]],K.wine);
 s.poly([[ch[0]-3,ch[1]+5],T(X-14+sw*.5,Y+4,.6),T(X-22+sw,Y+20),T(X-17+sw*.8,Y+22),T(X-13+sw*.8,Y+30),T(X-6+sw*.4,Y+20,.7),[X,Y]],K.wined);for(const[x,y]of[[-22,17],[-15,24],[-9,20]])s.line(ch[0]-4,ch[1]+3,...T(X+x+sw,Y+y),K.wine[2]);
 for(const[x,l,r]of[[-8,36,3.4],[-12,31,2.8],[-5,29,2.8]])strand(s,[[h[0]-3,h[1]-2],T(h[0]+x,h[1]+8,.3),T(h[0]+x+2+sw*.4,h[1]+l*.6,.7),T(h[0]+x-4+sw,h[1]+l,1.1)],r,.5,K.silk,1.8);
 const eB=ik(sB,hB,8.6,8.6,p.bB||1),armB=()=>{s.cap(...sB,...eB.e,2.3,2,K.wined);s.cap(...eB.e,...eB.h,2,1.6,K.wined);s.ell(...eB.h,1.7,1.7,K.pale)};if(!p.two)armB();
 const g=legs(s,b,p,L,(A,n,e)=>{s.cap(...A,...n,3,2.4,K.wined);s.cap(...n,...e,2.3,1.3,K.wined);s.line(...add(n,-2,2),...add(n,2,2),K.bone[1]);s.poly([[e[0]-1.4,e[1]-1],[e[0]+1.6,e[1]-1],[e[0]+5,e[1]+1.8],[e[0]+1,e[1]+1.8]],K.wine);s.line(e[0]-1,e[1],e[0]-1,e[1]+2,K.bone[0])});g.B();g.F();
 /* gown: high slit, trailing back */
 s.poly([[X-4,Y-3],[X+4,Y-3],[X+8+sw*.2,Y+10],[X+7+sw*.2,Y+17],[X+2,Y+9],[X,Y+7],T(X-1+sw*.4,Y+19,.6),T(X-2+sw*.6,Y+27,1),T(X-17+sw,Y+27,1.1),T(X-10,Y+10,.5)],K.wine);s.line(X,Y+7,...T(X-2+sw*.6,Y+27,1),K.seal[1]);s.line(X+7+sw*.2,Y+17,X,Y+7,K.seal[1]);s.line(X-3,Y+1,...T(X-11+sw,Y+24,1),K.wine[0]);
 const wa=L3(hip,ch,.36);s.cap(X,Y-1,...wa,3.8,2.7,K.wine);s.cap(...wa,...ch,2.7,3.8,K.wine);s.ell(ch[0]+1.8,ch[1]+3.2,3.6,3,[K.wine[1],K.wine[1],K.wine[2]]);s.poly([[ch[0]+1,ch[1]-3],[ch[0]+5,ch[1]+1],[ch[0]+3,ch[1]+7],[ch[0]+1,ch[1]+3]],K.bone);s.line(ch[0]+2,ch[1]-1,ch[0]+2,ch[1]+6,K.bone[0]);s.cap(X-3,Y-2.4,X+3.6,Y-2.4,1.1,1.1,K.bone);s.ell(X+3,Y-2,1.6,1.6,K.seal);
 s.cap(...ch,...nk,1.6,1.5,K.pale);
 /* tall collar */s.poly([[nk[0]-3,nk[1]+5],[nk[0]-9,nk[1]-5],[nk[0]-5,nk[1]-4],[nk[0]-1,nk[1]+2],[nk[0]+4,nk[1]+1],[nk[0]+4,nk[1]+4]],K.wine);s.line(nk[0]-9,nk[1]-5,nk[0]-1,nk[1]+3,K.bone[2]);
 s.ell(h[0]-1.4,h[1]-1.2,5.4,5.7,K.silk);face(s,h,K.pale,K.seal[0],{lip:K.cor[0]});s.px(h[0]+1,h[1]-1,INK);s.px(h[0]+2,h[1]-1,INK);
 s.poly([[h[0]-5.6,h[1]+1],[h[0]-4.6,h[1]-5.6],[h[0],h[1]-7.6],[h[0]+4.4,h[1]-6],[h[0]+6,h[1]-1.6],[h[0]+4,h[1]-3],[h[0]+1.6,h[1]-3.4],[h[0]-.2,h[1]],[h[0]-.8,h[1]+9],[h[0]-3,h[1]+6]],K.silk);s.line(h[0]-2,h[1]-6,h[0]+3,h[1]-5.6,K.silk[2]);
 strand(s,[[h[0]-.6,h[1]+1],[h[0]-1.4-w*.1,h[1]+8],[h[0]+1-w*.3,h[1]+14],[h[0]-.6-w*.4,h[1]+20]],1.6,.4,K.silk);
 /* a thorn crown */s.line(h[0]-5,h[1]-4,h[0]+5,h[1]-5,K.wine[2]);for(const[x,l]of[[-3,3],[0,4.4],[3,5],[5,3]])s.poly([[h[0]+x-1,h[1]-5],[h[0]+x+1,h[1]-5],[h[0]+x-1,h[1]-5-l]],K.wine);s.px(h[0]+3,h[1]-5,K.seal[1]);
 const eF=ik(sF,hF,8.6,8.6,p.bF||1),tip=siphon(s,p.grip?add(ch,...p.grip):eF.h,p.w,t,o.fill??.55,1);if(p.two)armB();
 s.cap(...sF,...eF.e,2.4,2,K.wine);s.cap(...eF.e,...eF.h,2.1,1.6,K.wined);s.cap(sF[0]-.6,sF[1]-1,sF[0]+.6,sF[1]+1,3,3,K.wine);s.line(sF[0]-3,sF[1]+2,sF[0]+3,sF[1]+2,K.bone[1]);s.ell(...eF.h,1.7,1.7,K.pale);return{tip,h,ch,hip,hand:eF.h}}
const JP={idle:{lean:-2,hd:4,lF:10,kF:0,lB:-10,kB:-16,w:164,hF:[14.6,4],hB:[-5,13],bF:1,bB:1,wind:0},
 stab:{lean:16,hd:-8,lF:44,kF:0,lB:-36,kB:-52,w:92,hF:[15,4],hB:[2,8],bF:1,bB:1,two:1,wind:9}};
Object.assign(window,{NH:{sheet,body,legs,face,glaive,hornbow,greatbow,siphon,braid,ik,add,L3,cloth,M,SW,SH,X0,GY,K,Q,curve,thread,strand,heroes:{parry:[parry,PP],archer:[archer,AP],warden:[warden,WP],jelly:[jelly,JP],noble:[noble,JP]}}});
})();
