/* concept only: the gardeners who never stopped */
const cloth2=(s,pts,m,folds)=>{s.poly(pts,m);for(const f of folds)s.line(...f[0],...f[1],m[0])};
const eyeB=(s,p,r,f)=>{const m=gl(f,V.hot);s.ell(...p,r+1.2,r+1.2,F1(INK));s.ell(...p,r,r,m);s.ell(p[0]-.5,p[1],Math.max(.6,r*.45),Math.max(.6,r*.45),F1(m[2]))};
/* a curved garden blade from p, pointing at a */
function shear(s,p,a,l,wd,side,m){const A=[],B0=[];for(let i=0;i<=9;i++){const k=i/9,c=pt(pt(p,a,l*k),a+90*side,Math.sin(k*2.6)*l*.16),w0=wd*(1-k**1.7)*(k<.12?.6:1);A.push(pt(c,a+90*side,w0));B0.unshift(pt(c,a-90*side,w0*.5))}s.poly([...A,...B0],[m[0],m[1],m[1]]);for(let i=1;i<9;i++)s.line(...A[i],...A[i+1],m[2]);s.ell(...p,wd*.7,wd*.7,V.copper)}
Object.assign(FDRAW,{
 /* Shearbill: a wading heron, and the shears are its bill. The rivet is its eye, the handles are its crest.
    ax head forward, arm head up, open the bill, ay wing raised, hop one leg tucked, hd bill down */
 shearbill(s,p,t,f){const br=Math.sin(t*1.8+f.seed)*.7,x=OX+8+p.dx,d=p.sq*20,F=frameAt(x,OY-p.y-30+d,p.lean),I=R('#93a596','#dfe6cf','#fffdf0'),w=p.ay,g=p.open,sway=Math.sin(t*1.8+f.seed-.6);
  /* legs: iron stilts, knees that bend backwards */
  const leg=(u,tuck,far)=>{const m=far?V.deep:V.iron,hip=F(u,2),kn=tuck?[hip[0]-7,hip[1]+11]:[mid2(hip,[x+u,OY],.46)[0]+6+d*.5,hip[1]+(OY-p.y-hip[1])*.48],ft=tuck?[kn[0]+10,kn[1]+8]:[x+u-1,OY-p.y];s.cap(...hip,...kn,2.6,1.6,m);s.cap(...kn,...ft,1.5,1.2,m);s.ell(...kn,2.2,2.2,V.copper);if(tuck)for(const a of[70,95,20])s.line(...ft,...pt(ft,a,6),m[1]);else for(const[a,l]of[[-9,1],[-6,2],[6,1]])s.line(...ft,ft[0]+a,ft[1]+l,m[far?1:2],l===1&&a<0?2:1)};
  leg(9,0,1);
  /* far wing, only when it opens */
  if(w>.15)for(let i=0;i<6;i++)leafAt(s,F(2-i*.6,13),104+i*17*w+p.lean*-1,(58-i*2)*(.5+w*.5),5.4,i%2?V.deep:V.vine);
  /* tail, then the body */
  for(const[a,l]of[[62,22],[74,26],[86,24]])leafAt(s,F(16,8),a-p.lean+sway*3,l,4,a===74?V.leaf:V.vine);
  s.poly([F(-17,10+br),F(-13,17+br),F(-3,20+br),F(10,18+br),F(20,11),F(25,5),F(16,0),F(4,-4),F(-8,-3),F(-16,3)],I);s.poly([F(-16,3),F(-8,-3),F(4,-4),F(16,0),F(6,2),F(-7,2)],F1(I[0]));
  leg(-1,p.hop>.5,0);
  /* near wing: long leaves laid like feathers, lifting off the back as it opens */
  const S1=F(-7,14+br);for(let i=0;i<7;i++){const a=lerp(58+i*7,100+i*17,w)-p.lean+sway*(1+w*3),l=lerp(37-Math.abs(i-3)*2.4,62-i*3,w);leafAt(s,pt(S1,a,3),a,l,lerp(5.4,6.6,w),i%2?V.leaf:V.vine)}
  for(let i=0;i<5;i++){const a=lerp(60+i*11,106+i*22,w)-p.lean+sway*(1+w*2);leafAt(s,S1,a,lerp(20,32,w),5,R('#3f8a48','#86cf5c','#dcff9c'))}
  /* neck: a long S that straightens as it strikes */
  const e=clamp(-p.ax/26,0,1),H0=F(-13+p.ax,45+p.arm+br*.6),P0=F(-10,11+br),P1=F(lerp(-36,-24,e),lerp(20,14,e)+p.arm*.3),P2=F(lerp(12,-20,e)+p.ax*.4,lerp(32,26,e)+p.arm*.6),N0=[];for(let i=0;i<=14;i++){const k=i/14,u=1-k;N0.push([0,1].map(q=>u*u*u*P0[q]+3*u*u*k*P1[q]+3*u*k*k*P2[q]+k*k*k*H0[q]))}
  vine(s,N0,6.6,3.6,I);for(const i of[8,10,12])s.line(N0[i][0]-3,N0[i][1]-1,N0[i][0]+3,N0[i][1]+1,V.copper[1],1);
  /* breast plumes */
  for(const[k,a,l]of[[1,-8,17],[2,4,20],[3,-20,14],[2,-26,12]])leafAt(s,[N0[k][0]-2,N0[k][1]+2],a+sway*5-p.lean*.5,l,2.4,I);
  bloom(s,F(-1,11+br),4.6,V.petal,6,t*8);
  /* head and shears. Each blade runs through the rivet and out the back as the other side's handle */
  const la=p.lean*.35+p.hd,M=frameAt(...H0,la),base=270+la,rv=M(-3,2),sp=g*24;
  const grips=R('#8a1f4e','#e0487f','#ffb0c6'),grip=(a,up)=>{const q=curve(rv,pt(rv,a,18),pt(pt(rv,a,29),a+90*up,7),10);vine(s,q,2.2,1.7,V.copper);vine(s,q.slice(4),2.3,1.5,grips);s.ell(...q[10],1.5,1.5,grips)};
  grip(base-180+34+sp*.6,-1);
  const blade=(a,side,m)=>{const L0=37,A=[],B0=[];for(let i=0;i<=8;i++){const k=i/8,c=pt(rv,a,L0*k);A.push(pt(c,a+90*side,5.6*Math.sin(Math.min(1,k*4+.35)*1.57)*(1-k**2.6)));B0.unshift(pt(c,a-90*side,.9*(1-k)))}s.poly([...A,...B0],F1(m[1]));s.poly([...A,...A.slice().reverse().map((q,i)=>mid2(q,pt(rv,a,L0*(8-i)/8),.42))],F1(m[0]));s.line(...rv,...pt(rv,a,L0),m[2],1)};
  const bm=f.glint?gl(f,V.steel):V.steel;blade(base+sp*.8,-1,bm);
  s.ell(...M(3,2),6.6,5.6,I);s.poly([M(4,7),M(13,6),M(8,0)],I);
  blade(base-sp,1,bm);grip(base-180+4-sp*.6,-1);
  s.ell(...rv,4.9,4.9,V.copper);s.ell(...rv,3.5,3.5,F1(INK));if(p.eye>.2){const z=2.5*Math.min(1.15,p.eye);s.ell(...rv,z,z,f.glint?gl(f,V.hot):V.hot);s.ell(rv[0]-.6,rv[1]-.6,1,1,F1(V.hot[2]))}else s.line(rv[0]-2,rv[1],rv[0]+2,rv[1],V.copper[2]);
  return{tip:pt(rv,base,30),hand:H0}},
 /* Douser: a copper watering can that walks on its roots and looks after everybody */
 douser(s,p,t,f){const T=t*2.6+f.seed,hop=p.hop*Math.abs(Math.sin(T)),x=OX+p.dx,sq=p.sq+p.hop*Math.max(0,.3-Math.abs(Math.sin(T)))*.4,F=frameAt(x,OY-p.y-hop*4,p.lean),h=1-sq*.35,w0=1+sq*.3;
  for(const[a,b]of[[-9,-13],[-3,-4],[5,7],[11,16]]){const k=F(a*1.2,6);s.cap(...F(a,12),...k,2.4,1.8,V.bark);s.cap(...k,x+b,OY-(p.y>4?p.y-4:0)-(Math.sin(T+a)>.4?hop*3:0),1.8,1,V.bark)}
  /* handle, grown over */
  const hp=curve(F(13*w0,16*h),F(33,34*h),F(5,46*h),10);vine(s,hp,2.2,2,V.copper);for(let i=1;i<10;i+=2)leafAt(s,hp[i],(i&2?200:80)+Math.sin(t*2+i)*8,7,2.4);
  /* spout and its rose */
  const sp=frameAt(...F(-11*w0,14*h),p.lean*.2+p.an),e=sp(-22,20);s.cap(...sp(0,0),...sp(-12,8),4.4,3,V.copper);s.cap(...sp(-12,8),...e,3,2.4,V.copper);const r0=sp(-26,23);s.cap(...e,...r0,3,6,V.copper);const c1=sp(-29,25);s.ell(...c1,3.5,6.4,F1(V.copper[2]));for(const[u,v]of[[0,0],[0,-3],[0,3],[-1,-1.5],[1,1.5]])s.px(c1[0]+u,c1[1]+v,V.copper[0]);if(f.glint)s.ell(...c1,3,5,gl(f,V.water));
  /* the body, dented and riveted */
  s.poly([F(-13*w0,8),F(13*w0,8),F(15*w0,16*h),F(12*w0,36*h),F(-12*w0,36*h),F(-15*w0,16*h)],V.copper);for(const v of[11,32])s.line(...F(-14*w0,v*h),...F(14*w0,v*h),V.copper[0],1);for(const u of[-11,-5,1,7,11])s.px(...F(u*w0,31*h),V.copper[2]);s.line(...F(9*w0,28*h),...F(10*w0,15*h),V.copper[2],1);for(const[u,v]of[[4,13],[7,16],[2,17],[8,12]])s.ell(...F(u,v*h),2,1.5,V.pat);
  /* water to the brim, one worried eye, a lily for a hat */
  s.ell(...F(0,36*h),12.5*w0,3.6,V.copper);s.ell(...F(0,36.5*h),10.5*w0,2.5,V.water);const ey=F(-6*w0,23*h);if(p.eye>.2)eyeB(s,ey,4*Math.min(1,p.eye),f);else{s.line(ey[0]-3,ey[1]-2,ey[0]+3,ey[1]+2,INK,2);s.line(ey[0]-3,ey[1]+2,ey[0]+3,ey[1]-2,INK,2)}s.line(...F(-12*w0,29*h),...F(-3,27.5*h),V.copper[0],2);
  const ly=F(3,40*h+Math.sin(t*2)*.8);for(const a of[250,215,180,145,110])leafAt(s,ly,a,9,3,V.petal);s.ell(...ly,2,2,V.sun);
  return{tip:c1,hand:F(0,40*h)}},
 /* Glazier: carries the windows nobody finished fitting, and a lens that remembers what noon is for. an turns the lens pole */
 glazier(s,p,t,f){const br=Math.sin(t*1.6+f.seed)*.8,x=OX+6+p.dx,F=frameAt(x,OY-p.y,p.lean),d=p.sq*22,sw=Math.sin(t*1.9+f.seed)*2,o=p.open;
  /* the rack: three panes on a wooden frame, fanned out behind; open spreads them */
  for(const[i,a,l]of[[2,-26,48],[1,-15,55],[0,-3,51]]){const B1=F(6+i*3,24-d*.5),g=180+a*(1+o*1.5)+p.lean*-1+Math.sin(t*1.3+i)*.8,w0=9,A=pt(B1,g+90,w0),B2=pt(B1,g-90,w0),T1=pt(A,g,l),T2=pt(B2,g,l),tp=pt(B1,g,l+7),PG=R('#3f9c88','#7fc49c','#ecc06a','#ee8a7c','#d8457c');
   s.poly([A,T1,tp,T2,B2],F1(V.deep[1]));for(let k=0;k<4;k++)for(const h of[1,-1]){const y0=l*k/4+1,y1=l*(k+1)/4-1,c0=pt(B1,g,y0),c1=pt(B1,g,y1),lit=Math.sin(t*1.5-k*.9+i*2+h)>.75||o>.9,col=lit?[V.glass[1],V.glass[1],V.straw[2],V.petal[2],V.petal[2]][k+(h>0?1:0)]:PG[k+(h>0?1:0)];s.poly([pt(c0,g+90*h,1),pt(c0,g+90*h,w0-1.6),pt(c1,g+90*h,w0-1.6),pt(c1,g+90*h,1)],F1(col));if((k+i)%2)s.line(...pt(c0,g+90*h,2),...pt(c1,g+90*h,w0-2.5),V.glass[2])}
   for(const[a0,b0]of[[A,T1],[T1,tp],[tp,T2],[T2,B2],[B1,tp]])s.line(...a0,...b0,C.brass[a0===T2?0:1],1);for(let k=0;k<5;k++)s.line(...pt(pt(B1,g,l*k/4),g+90,w0),...pt(pt(B1,g,l*k/4),g-90,w0),C.brass[0]);s.ell(...tp,1.7,1.7,C.brass)}
  /* boots, long leather coat split at the front */
  for(const[a,b]of[[6,9],[-3,-6]]){s.cap(...F(a,24-d*.5),...F(b,6),2.8,2.3,V.iron);s.cap(...F(b,5),...F(b-5,1),2.6,1.8,V.bark)}
  s.poly([F(-8,48-d+br),F(8,49-d+br),F(12,30-d*.6),F(17+sw,7),F(10+sw*.6,10),F(6,5),F(2,20),F(-3,8),F(-9-sw*.3,5),F(-11,28-d*.6)],V.deep);s.line(...F(3,20),...F(3,46-d),V.pat[0]);s.line(...F(-10,28-d*.6),...F(-8,8),V.pat[1]);s.line(...F(17+sw,7),...F(12,30-d*.6),V.pat[1]);
  s.poly([F(-8,47-d+br),F(-1,48-d+br),F(1,30-d*.6),F(-1,14),F(-9,15),F(-10,30-d*.6)],V.bark);s.line(...F(-10,31-d*.6),...F(11,32-d*.6),V.bark[2],2);for(const u of[-6,1,7]){s.cap(...F(u,31-d*.6),...F(u,24-d*.6),1.1,.8,V.pat)}s.line(...F(-8,46-d),...F(9,34-d*.7),C.brass[1],2);
  /* scarf and a glazier's mask: brass plate, one long pane to look through */
  const h=F(-3+p.hd*.2,56-d+br-p.hd*.4),H0=frameAt(...h,p.lean*.4+p.hd);s.poly([F(-9,49-d+br),F(9,50-d+br),F(6,44-d),F(-6,43-d)],V.petal);s.poly([F(6,49-d),F(12,46-d),F(20+sw*1.4,40-d),F(17+sw,36-d),F(8,43-d)],V.petal);s.ell(...H0(2,1),7.4,7.6,V.bark);s.poly([H0(-9,-6),H0(-3,-9),H0(3,-6),H0(4,5),H0(-1,9),H0(-8,6)],C.brass);s.poly([H0(-9,-1),H0(1,-1),H0(1,4),H0(-9,4)],F1(INK));if(p.eye>.2)s.poly([H0(-8,0),H0(-1,0),H0(-1,3),H0(-8,3)],F1((f.glint?gl(f,V.sun):V.sun)[1]));s.px(...H0(-4,2),V.sun[2]);for(const v of[-4,-6])s.line(...H0(-6,v),...H0(-2,v),C.brass[0]);s.ell(...H0(2,-2),1,1,C.brass);s.line(...H0(-1,9),...H0(8,3),V.bark[2]);
  /* the lens, a hand wide of glass in a sun-rayed ring */
  const hn=F(-20+p.ax,27+p.arm*.45-d*.6),pa=180+p.an,tp=pt(hn,pa,31),bt=pt(hn,pa+180,27),e2=F(9,35-d*.7);s.cap(...F(7,46-d),...e2,3.4,2.8,V.deep);s.cap(...e2,...pt(hn,pa+180,7),2.8,2.2,V.deep);s.ell(...pt(hn,pa+180,7),2.3,2.3,V.linen);s.line(...bt,...tp,V.bark[0],3);s.line(...bt,...tp,V.bark[2],1);
  const c0=pt(tp,pa,8);for(let i=0;i<12;i++)shardLike(s,pt(c0,i*30+t*6,10),i*30+t*6,i&1?4:7,1.6,C.brass);s.ell(...c0,11,11,C.brass);s.ell(...c0,8.6,8.6,F1(V.deep[1]));const lm=f.glint?gl(f,V.sun):null;s.ell(...c0,7.8,7.8,lm||F1(V.glass[0]));s.ell(c0[0]+1.4,c0[1]+1.4,5.8,5.8,lm||F1(V.glass[1]));if(o>.5)s.ell(...c0,3+o*3,3+o*3,V.sun);s.line(c0[0]-4,c0[1]-1,c0[0]-1,c0[1]-5,V.glass[2],2);
  const e1=F(-12+p.ax*.4,38-d+p.arm*.12);s.cap(...F(-6,46-d),...e1,3.6,3,V.deep);s.cap(...e1,...hn,3,2.3,V.deep);s.ell(...hn,2.7,2.7,V.linen);
  return{tip:c0,hand:hn}},
 /* The Topiary: a stag clipped out of a hedge for so long that it stood up. an 0: in full leaf, 1: cut back to the iron frame and the light inside */
 topiary(s,p,t,f){const br=Math.sin(t*1.5)*.9,x=OX+10+p.dx,d=p.sq*24,F=frameAt(x,OY-p.y-22+d,p.lean),k=p.an,G2=(x1)=>OY-p.y,wd=(a,b,r0,r1,m)=>s.cap(...a,...b,r0,r1,m);
  /* legs: iron rods, brass hooves; arm lifts the forelegs, hop is the walk */
  const leg=(u,ph,fore,far)=>{const lift=fore?Math.max(0,p.arm)*(far?.8:1):0,wk=p.hop*Math.sin(t*9+ph),hip=F(u,20),kn=[hip[0]-(fore?4+lift*.18:-5)+wk*3,hip[1]+17-lift*.32-d*.7],ft=[kn[0]+(fore?1-lift*.05:-5)+wk*3,Math.min(OY-p.y-(lift*.5)-Math.max(0,wk)*4,kn[1]+20)],m=far?V.deep:V.iron;wd(hip,kn,3.4,2.2,m);wd(kn,ft,2,1.6,m);s.ell(...kn,2.5,2.5,far?V.deep:V.pat);s.poly([[ft[0]-3.5,ft[1]+1],[ft[0]+2.5,ft[1]+1],[ft[0]+1.8,ft[1]-4],[ft[0]-1.6,ft[1]-4]],C.brass);if(k<.5){s.ell(hip[0],hip[1]+3,far?6:7,far?7:9,far?V.vine:V.leaf)}};
  leg(-12,0,1,1);leg(24,2,0,1);
  const ch=F(-13,30+br),rp=F(22,28+br*.6),mb=F(5,29+br);
  /* the frame: spine, ribs, a caged light */
  const hoop=(q0,rx,ry)=>{for(let a=0;a<360;a+=9){const g=a*.01745;s.px(q0[0]+Math.cos(g)*rx,q0[1]+Math.sin(g)*ry,V.pat[a>200&&a<350?2:1]);s.px(q0[0]+Math.cos(g)*rx+1,q0[1]+Math.sin(g)*ry,V.pat[0])}};
  const core=()=>{const z=4+Math.sin(t*4)*.6+k*2;s.ell(...F(-9,29),z+3,z+3,F1(V.straw[1]));s.ell(...F(-9,29),z+.8,z+.8,F1(V.sun[1]));s.ell(...F(-9,29),z*.55,z*.55,F1(V.sun[2]))};
  if(k>=.5){for(const[u,ry]of[[-20,10],[-13,14],[-5,14],[4,12],[13,12],[21,13],[28,8]])hoop(F(u,29+br*.6),3.4,ry);for(const v of[42,30,17])s.line(...F(-22,v),...F(30,v-1),V.pat[v>40?2:1],2);core();for(const[u,v,a]of[[-18,40,200],[8,42,170],[26,40,140],[0,17,20],[20,18,340]])leafAt(s,F(u,v),a+Math.sin(t*2+u)*8,9,3)}
  else{s.poly([F(-29,34),F(-24,45),F(-6,47),F(12,43),F(24,45),F(36,38),F(38,24),F(30,14),F(12,17),F(-4,12),F(-20,14),F(-29,23)].map(q0=>[q0[0],q0[1]-br*.4]),V.leaf);
   /* clipped facets, then a skin of small leaves */
   s.poly([F(-24,45),F(-6,47),F(12,43),F(24,45),F(36,38),F(20,38),F(2,39),F(-16,39)],F1(V.leaf[2]));s.poly([F(-29,23),F(-20,14),F(-4,12),F(12,17),F(30,14),F(26,20),F(8,22),F(-14,19)],F1(V.vine[1]));for(let i=0;i<58;i++){const u=-27+(i*13.7%62),v=14+(i*9.1%30),e=((u-4)/33)**2+((v-29)/16)**2;if(e<.96)leafAt(s,F(u,v),(i*67)%360,3.4,1.2,v>36?R('#4aa652','#9ee065','#e2ffa0'):v<20?V.vine:V.leaf)}
   /* a window cut in its chest */
   s.ell(...F(-9,29),9.4,10,F1(V.deep[0]));core();for(const u of[-15,-9,-3])s.line(...F(u,37),...F(u,21),V.pat[1]);s.line(...F(-18,29),...F(0,29),V.pat[2]);hoop(F(-9,29),9.6,10.4);for(const[u,v]of[[14,33],[27,33],[20,24]])bloom(s,F(u,v),3.4,V.petal,5,u*9)}
  leg(-17,3.1,1,0);leg(29,5.1,0,0);const tl=F(37,38);for(const a of[70,100,130])leafAt(s,tl,a+Math.sin(t*3)*8,9,3,k<.5?V.leaf:V.vine);
  /* neck and head */
  const hb=F(-31-p.ax,51+p.ay*.55-p.hd*.2),nb=F(-20,38);wd(nb,hb,k<.5?10:3,k<.5?6:2.4,k<.5?V.leaf:V.pat);if(k<.5)for(let i=0;i<20;i++){const q0=mid2(nb,hb,(i%10)/9);leafAt(s,[q0[0]+(i*7%13)-6,q0[1]+(i*5%9)-4],(i*71)%360,4,1.4,i%3?V.leaf:R('#4aa652','#9ee065','#e2ffa0'))}else for(let i=1;i<5;i++)hoop(mid2(nb,hb,i/5),6-i*.6,3);
  const M=frameAt(...hb,p.lean*.5+p.hd);
  /* antlers: flowering branches */
  const br1=(q0,a,l,w0,n)=>{const e=pt(q0,a,l);s.cap(...q0,...e,w0,w0*.7,V.bark);if(n){br1(e,a+24,l*.72,w0*.7,n-1);br1(e,a-34,l*.62,w0*.7,n-1)}else{const m=f.glint?gl(f,V.petal):V.petal;bloom(s,e,k<.5?3.6:2.6,m,5,a);if(k<.5)leafAt(s,e,a+60,6,2)}return e};
  br1(M(3,7),180-30-p.lean-p.hd,13.5,2.2,2);br1(M(0,8),180+26-p.lean-p.hd,14,2.4,2);
  leafAt(s,M(5,5),120-p.hd,11,3,V.leaf);
  s.poly([M(-1,9),M(6,6),M(6,-3),M(-3,-6),M(-15,-9),M(-19,-7),M(-19,-3),M(-10,3)],C.brass);s.poly([M(-1,9),M(-10,3),M(-19,-3),M(-12,-3),M(-2,3)],F1(C.brass[2]));s.line(...M(6,-3),...M(-15,-8),C.brass[0]);s.px(...M(-17,-5),INK);s.px(...M(-16,-5),INK);if(p.eye>.2){s.ell(...M(-3,1.5),2.7,2.4,F1(INK));s.ell(...M(-3.4,1.5),1.7,1.6,f.glint?gl(f,V.hot):V.hot)}else s.line(...M(-6,1),...M(0,2),INK,2);leafAt(s,M(4,6),215-p.hd,10,3,V.leaf);
  return{tip:M(-14,12),hand:M(0,8)}},
 /* The Head Gardener: a tailcoat clipped from hedge, a rose under a glass bell, a scythe taller than anyone */
 headgardener(s,p,t,f){const br=Math.sin(t*1.4)*.8,x=OX+4+p.dx,F=frameAt(x,OY-p.y,p.lean),d=p.sq*26,sw=Math.sin(t*1.7)*2,h1=F(-15+p.ax,44+p.arm*.45-d),sa=180+p.an;
  /* scythe behind the body */
  const top=pt(h1,sa,40),bot=pt(h1,sa+180,46);const scy=()=>{s.line(...bot,...top,V.bark[0],3);s.line(bot[0],bot[1],top[0],top[1],V.bark[2],2);const M=f.glint?gl(f,V.steel):V.steel,A=[],B0=[];for(let i=0;i<=12;i++){const k=i/12,c=pt(pt(top,sa+90,k*40),sa,9*Math.sin(k*2.2)-k*k*17),w0=6*(1-k**1.5);A.push(pt(c,sa,w0));B0.unshift(pt(c,sa+180,w0*.6))}s.poly([...A,...B0],[M[0],M[1],M[1]]);for(let i=1;i<12;i++)s.line(...B0[i-1],...B0[i],M[2]);s.ell(...top,3,3,C.brass);leafAt(s,pt(h1,sa,24),sa+60,9,3);leafAt(s,pt(h1,sa,14),sa-70,8,2.6);return A[11]};
  /* legs like bean poles */
  for(const[a,b]of[[4,9],[-3,-5]]){s.cap(...F(a,38-d*.6),...F(b*.9,18-d*.2),2.6,2,V.iron);s.cap(...F(b*.9,18-d*.2),...F(b,1),2,1.7,V.iron);s.cap(...F(b+1,1),...F(b-6,0),2,1.3,V.iron)}
  /* coat tails, clipped square like a hedge */
  const H1=(P0,m)=>{s.poly(P0,m)};H1([F(-6,50-d),F(8,50-d),F(17+sw*.4,26-d*.5),F(24+sw,8),F(15+sw*.7,5),F(9,24-d*.4),F(3,34-d),F(-5,32-d)],V.leaf);H1([F(-9,66-d+br),F(9,67-d+br),F(12,54-d),F(8,38-d),F(-7,37-d),F(-10,52-d)],V.leaf);
  for(let i=0;i<34;i++){const u=-8+(i*7.3%18),v=8+(i*11.7%56),xx=v<34?u*.6+12+(34-v)*.28:u;leafAt(s,F(xx,v-d*(v>30?1:.4)),(i*47)%360,3.6,1.3,i%3?V.leaf:V.vine)}
  s.poly([F(-9,64-d),F(-3,65-d),F(-1,42-d),F(-6,40-d)],V.linen);s.line(...F(-4,62-d),...F(-4,43-d),V.linen[0]);for(const v of[46,52,58])s.px(...F(-5,v-d),C.brass[2]);bloom(s,F(4,59-d),3.6,V.petal,5,t*8);s.line(...F(-9,41-d),...F(8,42-d),V.bark[0],2);for(const u of[0,4])s.cap(...F(u,40-d),...F(u+1,33-d),1.2,.9,V.pat);
  const bl=scy();
  const e2=F(13,50-d+p.arm*.1),h2=mid2(h1,bot,.34);s.cap(...F(7,63-d),...e2,3.6,3,V.leaf);
  if(p.arm>50&&p.open>.3){const h3=F(20,72-d);s.cap(...e2,...h3,3,2,V.leaf);s.ell(...h3,2.2,2.2,V.linen)}else{s.cap(...e2,...h2,3,2.2,V.vine);s.ell(...h2,2.4,2.4,V.linen)}
  const e1=F(-13+p.ax*.4,53-d+p.arm*.14);s.cap(...F(-7,63-d),...e1,4,3.2,V.leaf);s.cap(...e1,...h1,3.2,2.4,V.leaf);s.ell(...h1,2.8,2.8,V.linen);leafAt(s,F(-9,65-d),240,9,3.4);leafAt(s,F(9,66-d),120,9,3.4);
  /* the glass bell with a rose in it */
  const G1=frameAt(...F(-1,68-d+br),p.lean*.3+p.hd);s.poly([G1(-10,0),G1(10,0),G1(9,3),G1(-9,3)],C.brass);s.poly([G1(-9,3),G1(9,3),G1(10,14),G1(7,22),G1(0,26),G1(-7,22),G1(-10,14)],F1(V.deep[1]));s.line(...G1(0,3),...G1(0,10),V.leaf[2],1);leafAt(s,G1(0,6),240,6,2);leafAt(s,G1(0,6),120,6,2);const ro=G1(0,14);for(let i=0;i<7;i++)s.ell(...pt(ro,i*51+t*6,3.8),3,3,V.petal);s.ell(...ro,3.4,3.4,V.hot);s.ell(...ro,1.5,1.5,p.eye>.2?(f.glint?gl(f,V.sun):V.sun):F1(INK));
  s.line(...G1(-9,4),...G1(-10,14),V.glass[1]);s.line(...G1(-10,14),...G1(-7,22),V.glass[1]);s.line(...G1(-7,22),...G1(0,26),V.glass[2]);s.line(...G1(0,26),...G1(7,22),V.glass[2]);s.line(...G1(7,22),...G1(10,14),V.glass[2]);s.line(...G1(10,14),...G1(9,4),V.glass[1]);s.line(...G1(6,19),...G1(7,10),V.glass[2],1);s.ell(...G1(0,28),2.2,2.2,C.brass);
  return{tip:bl,hand:h1}}});
function shardLike(s,p,a,l,wd,m){s.poly([pt(p,a+90,wd),pt(p,a,l),p],F1(m[1]));s.poly([pt(p,a-90,wd),pt(p,a,l),p],F1(m[0]));s.line(...p,...pt(p,a,l),m[2])}
Object.assign(FP,{
 shearbill:{idle:fp({open:.34,hop:1}),wind:fp({lean:-10,open:1.1,arm:2,ax:12,ay:.35,hd:-4,dx:5,eye:1.15}),strike:fp({lean:16,open:0,arm:-14,ax:-24,hd:-6,dx:-3,ay:.15,eye:1.15}),hang:fp({lean:-18,open:1.35,arm:6,ax:4,ay:1,hd:22,eye:1.15}),hit:fp({lean:-18,open:.7,ax:6,ay:.55,dx:6,eye:.4,hd:-22}),falter:fp({lean:20,sq:.75,arm:-34,ax:-14,open:.8,hd:24,ay:.25,eye:.3}),dead:fp({lean:6,sq:1.35,arm:-41,ax:-20,open:.7,eye:0,hd:-4,ay:.1})},
 douser:{idle:fp({hop:1}),wind:fp({lean:-22,an:-14,sq:.18,eye:1.15}),strike:fp({lean:22,an:16,dx:-5,sq:-.05,eye:1.2}),cast:fp({lean:-10,an:-26,y:6,eye:1.1}),hit:fp({lean:-18,sq:.2,eye:.3,dx:5}),falter:fp({lean:68,sq:.1,y:-1,dx:6,eye:0}),dead:fp({lean:88,y:-3,eye:0})},
 glazier:{idle:fp({}),wind:fp({lean:-10,arm:46,an:-20,ax:3,open:.5,hd:-6}),cast:fp({lean:-6,arm:66,an:16,ax:-3,open:1,hd:-14}),strike:fp({lean:10,arm:52,an:34,ax:-6,open:1,dx:-4,hd:4}),hit:fp({lean:-16,dx:6,an:-14,hd:-8}),falter:fp({lean:18,sq:.8,arm:-24,an:46,hd:20,eye:0}),dead:fp({lean:60,sq:1,arm:-40,an:80,eye:0})},
 topiary:{idle:fp({}),wind:fp({lean:-16,arm:46,ax:-6,ay:6,hd:-16,y:0}),charge:fp({lean:6,ax:8,ay:-34,hd:42,hop:1}),strike:fp({lean:-10,arm:20,ax:8,ay:10,hd:-20,dx:-8,y:3}),bidle:fp({an:1}),bwind:fp({an:1,lean:-22,arm:60,ax:-8,ay:10,hd:-18}),bstrike:fp({an:1,lean:8,ax:9,ay:-30,hd:40,dx:-8}),stomp:fp({lean:4,arm:0,ax:2,ay:-10,hd:14}),hit:fp({lean:-10,dx:6,hd:-14}),falter:fp({an:1,sq:.7,ax:4,ay:-40,hd:30,eye:0}),dead:fp({an:1,sq:1,ay:-50,hd:40,eye:0})},
 headgardener:{idle:fp({an:-6}),wind:fp({lean:-16,arm:34,ax:16,an:-62,hd:-6}),strike:fp({lean:20,arm:34,ax:-10,an:78,dx:-4,hd:6}),cast:fp({arm:24,ax:-2,an:0,open:1,y:4,hd:-8}),plant:fp({lean:6,arm:-8,ax:-4,an:0,hd:4}),hit:fp({lean:-14,dx:6,an:-20}),falter:fp({lean:20,sq:.9,arm:-30,an:34,hd:18,eye:0}),dead:fp({lean:50,sq:1,arm:-40,an:-70,eye:0})}});
const nf=(name,el,col,hp,o)=>({name,el,rig:'melee',col,hp,cad:60,atk:100,def:40,spd:100,tall:70,reach:36,wide:16,bits:['#9ee065','#ffd2d8','#ffe98a'],info:'',plan(){return{n:'',h:[[.6,0,1]]}},...o});
Object.assign(FOE,{shearbill:nf('Shearbill','iron','#97d8b6',500,{tall:78,reach:52}),douser:nf('Douser','tide','#6fdcec',420,{tall:44,rig:'cast'}),glazier:nf('Glazier','flame','#ffe98a',560,{tall:74,rig:'cast',wide:16}),topiary:nf('The Topiary','storm','#9ee065',2400,{tall:92,reach:58,wide:32,elite:1}),headgardener:nf('The Head Gardener','shade','#ff9ab4',2600,{tall:96,reach:52,wide:18,elite:1})});
