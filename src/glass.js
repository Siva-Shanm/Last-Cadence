/* ---------- the Glass Conservatory: plants, the glasshouse itself, and everyone who still works there ---------- */
const V={leaf:R('#174a30','#2f8a48','#9ee065'),vine:R('#102c22','#235c3a','#54a04c'),deep:R('#0b2420','#174038','#2f6a50'),pat:R('#1b403f','#3f8072','#97d8b6'),iron:R('#14252a','#2f464a','#6f918a'),glass:R('#5cbfa8','#b0f0d8','#f4fff4'),petal:R('#a3265c','#ff6c98','#ffd2d8'),linen:R('#7c7650','#d2c898','#fdf8d6'),straw:R('#96682a','#e0b04e','#fff0a4'),bark:R('#2e2420','#5a4634','#93774e'),copper:R('#7a3a2a','#cc7448','#ffc48a'),water:R('#2a8fb0','#6fdcec','#e8ffff'),hot:R('#ff4f86','#ff9ab4','#fff4ea'),sun:R('#ffc23c','#ffe98a','#fffdea'),thorn:R('#3a1838','#6d2f58','#b0628a'),skin:R('#8fa08e','#d8e4d0','#fbfff4'),steel:R('#4a7f86','#a6d8d0','#f6fffa'),wing:R('#4a3a28','#a5854e','#f0dca0')};
for(const c of[V.hot[0],V.hot[1],V.sun[0],V.sun[1],V.water[1]])EM.add(c);
const mid2=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];
/* one leaf: two halves and a bright rib. a uses pt angles: 0 down, 90 right, 180 up */
function leafAt(s,p,a,l,wd,m=V.leaf){const e=pt(p,a,l),A=pt(pt(p,a,l*.4),a+90,wd),B0=pt(pt(p,a,l*.4),a-90,wd);s.poly([p,A,e],F1(m[1]));s.poly([p,B0,e],F1(m[0]));s.line(...p,...pt(p,a,l*.8),m[2]);if(wd>3)s.line(...A,...pt(p,a,l*.75),m[2])}
function fern(s,p,a,l,wd,n,m=V.leaf,bend=0){let q0=p,g=a;for(let i=0;i<n;i++){const k=1-i/n,z=l/n;leafAt(s,q0,g+58,wd*k+1,1+k*1.6,m);leafAt(s,q0,g-58,wd*k+1,1+k*1.6,m);const e=pt(q0,g,z);s.line(...q0,...e,m[1]);q0=e;g+=bend/n}return q0}
function vine(s,pts,r0,r1,m=V.vine,lf=0,t=0){for(let i=1;i<pts.length;i++){const k=(i-1)/(pts.length-1),k2=i/(pts.length-1);s.cap(...pts[i-1],...pts[i],lerp(r0,r1,k),lerp(r0,r1,k2),m);if(lf&&i%lf===0)leafAt(s,pts[i],90+(i&1?70:-110)+Math.sin(t*2+i)*8,5+r0,1.8)}}
const curve=(a,b,c,n=8)=>Array.from({length:n+1},(_,i)=>{const k=i/n,u=1-k;return[u*u*a[0]+2*u*k*b[0]+k*k*c[0],u*u*a[1]+2*u*k*b[1]+k*k*c[1]]});
function bloom(s,p,r,m,n=6,sp=0,mid=V.sun){for(let i=0;i<n;i++){const a=i*360/n+sp;s.ell(...pt(p,a,r*.62),r*.46,r*.46,m)}s.ell(...p,r*.36,r*.36,mid)}
/* ---------- the place ---------- */
function house(kind){const s=new Spr(LW,H);let z=kind*331+17;const r=()=>(z=z*16807%2147483647)/2147483647,cx=LO+200;
 if(kind===0){const ib=R('#2c6a58','#3f8a6c','#7cc494'),rib=(x0,y0,x1,y1,bow,c,wd)=>{const P0=curve([x0,y0],[(x0+x1)/2+bow,(y0+y1)/2-Math.abs(bow)*.4],[x1,y1],26);for(let i=1;i<P0.length;i++)s.line(...P0[i-1],...P0[i],c,wd)};
  /* the dome: ribs down from the crown, hoops across */
  for(const x of[-250,-190,-138,-92,-46,0,46,92,138,190,250]){rib(cx+x*.12,-26,cx+x*1.12,150,x*.42,ib[0],1);for(let k=0;k<1;k++)rib(cx+x*.12+1,-26,cx+x*1.12+1,150,x*.42,ib[2],1)}
  for(const[y,h]of[[16,16],[44,20],[76,20],[108,16]])rib(cx-262,y+h+14,cx+262,y+h+14,0,ib[0],1),rib(cx-262,y+h,cx+262,y+h,.01,ib[1],1);
  /* a far jungle, pale with haze */
  const G=[R('#4f9a6a','#74b878','#b4dc8c'),R('#2f7a56','#4c9a60','#8cc870')];for(const[l,b0]of[[0,118],[1,132]])for(let x=-10;x<LW+10;x+=7+r()*8){const h=b0-r()*26*(Math.abs(x-cx)<70?.35:1),n=3+r()*4|0;for(let i=0;i<n;i++)leafAt(s,[x,152],180+(i-n/2)*18+r()*10,152-h,3+r()*4,G[l])}
  for(let i=0;i<46;i++)s.ell(r()*LW,122+r()*26,1.4,1.2,R('#e87f9c','#ffb0bc','#ffe6dc'))}
 else{const I=R('#0f3230','#1c4e46','#4c9478'),pier=(x,wd)=>{for(let y=0;y<154;y++)for(let i=0;i<wd;i++)s.px(x+i,y,I[i>wd*.7?2:i<wd*.4?0:1]);for(const y of[30,92,140])for(let k=0;k<4;k++)for(let i=-2;i<wd+2;i++)s.px(x+i,y+k,I[k?1:2]);for(let k=0;k<12;k++)for(let i=-(k>>1);i<wd+(k>>1);i++)s.px(x+i,142+k,I[k<2?2:0])},
  arch=(a,b,y)=>{const P0=curve([a,y+46],[(a+b)/2,y-50],[b,y+46],30);for(let i=1;i<P0.length;i++){s.line(...P0[i-1],...P0[i],I[0],4);s.line(...P0[i-1],...P0[i],I[2],1)}for(let i=3;i<P0.length-2;i+=3)s.line(...P0[i],P0[i][0],y-24,I[1])};
  arch(24,116,30);arch(404,496,30);for(const x of[16,112,398,492])pier(x,x===112||x===398?8:12);
  /* hanging baskets, curtains of vine */
  for(const[x,y]of[[70,52],[450,60]]){s.line(x,0,x,y,I[2]);s.ell(x,y+4,10,5,V.bark);for(let i=0;i<9;i++)vine(s,curve([x-8+i*2,y+5],[x-14+i*3.4,y+18],[x-12+i*3,y+18+r()*26],5),1.2,.6,V.leaf,2);bloom(s,[x-5,y+3],4,V.petal,5);bloom(s,[x+5,y+5],4,V.petal,5,30)}
  for(let i=0;i<26;i++){const x=i<13?i*9:LW-i*9+110,l=14+r()*44;vine(s,curve([x,0],[x+r()*8-4,l*.6],[x+r()*10-5,l],6),1.2,.6,V.vine,1)}
  /* giant leaves at the walls */
  for(const[x,g]of[[4,1],[LW-4,-1],[60,1],[LW-60,-1]])for(let i=0;i<5;i++)leafAt(s,[x+r()*16-8,156],180-g*(14+i*13)+r()*8,44+r()*40-(x>40&&x<LW-40?22:0),8+r()*4,i&1?V.vine:V.deep);
  for(const[x,h]of[[132,34],[386,40]]){for(let i=0;i<7;i++)fern(s,[x,155],180+(i-3)*20,h,10,7,i&1?V.vine:V.leaf,(i-3)*16)}for(let i=0;i<9;i++)bloom(s,[r()>.5?20+r()*100:400+r()*110,138+r()*12],3+r()*3,V.petal,5,i*20)}
 s.g.putImageData(s.im,0,0);return s.c}
function fronds(){const c=mk(LW,H+40),g=c.getContext('2d');g.filter='blur(3px)';g.fillStyle='#04140f';const lf=(x,y,a,l,w0)=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.45,-w0,l,0);g.quadraticCurveTo(l*.45,w0,0,0);g.fill();g.restore()};
 for(const[x,y,d]of[[-10,60,1],[LW+10,50,-1]])for(let i=0;i<7;i++)lf(x,y+i*8,d>0?-.9+i*.38:Math.PI+.9-i*.38,86-i*4,11);for(let i=0;i<6;i++){lf(-8,H+34,-1.35+i*.2,90-i*8,13);lf(LW+8,H+34,Math.PI+1.35-i*.2,90-i*8,13)}return c}
/* ---------- the gardeners. Drawn like the Belfry's foes: see foes.js ---------- */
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
/* ---------- the Perennial: she wears the glasshouse as a gown, and her petals are its windows ---------- */
const pCol=R('#7a1746','#c23268','#e8638c','#eba08c','#7fc49c','#3f9c88'),N={},GL=R('#e0a030','#f4cf6a','#fbeeb8');
const pAng=[180,236,124,290,70],pLen=[76,82,82,74,74],pWid=[25,25,25,22,22],AREST=[[-46,-74],[50,-70]];
const resetN=o=>Object.assign(N,{x:300,y:190,lean:0,hd:0,lamp:.45,slump:0,eye:0,crack:0,roots:1,rise:0,tilt:0,pet:pAng.map(()=>({o:1,on:1,gl:0,da:0})),A:AREST.map(([x,y])=>({x:300+x,y:190+y,sp:0,g:0}))},o);resetN();
/* one petal: ten panes in an iron frame. o: 0 folded into the bud, 1 open; it turns edge-on halfway */
function petalAt(s,c,a,l,wd,t,{gl:G0=0,sh=0,stub=0,flash=0}={}){const n=5,W0=k=>wd*Math.sin(Math.PI*Math.pow(k,.72))*(1+.12*Math.sin(k*9)),at=(k,g)=>pt(pt(c,a,l*k),a+90*g,W0(k)*Math.abs(g)),m=stub?1.4:n;
 for(let i=0;i<m;i++)for(const g of[1,-1]){const k0=i/n,k1=Math.min((i+1)/n,stub?.3:1),wv=Math.sin(t*1.6-i*.9+sh*2+g*.5),ci=clamp(i+(wv>.72?1:0)+(g>0?1:0),0,5),col=G0>.05&&G0*1.4>i/n?V.sun[wv>.2?2:1]:flash?V.glass[2]:pCol[ci];s.poly([pt(c,a,l*k0),at(k0,g),at((k0+k1)/2,g),at(k1,g),pt(c,a,l*k1)],F1(col));
   if(i&&i<4&&!stub){const q0=pt(c,a,l*(k0+.05)),q1=mid2(q0,at(k1-.04,g),.62);s.line(...q0,...q1,pCol[Math.min(5,ci+2)])}}
 const fr=G0>.5?C.brass[2]:V.pat[0],f2=G0>.5?V.sun[2]:V.pat[2];for(let i=1;i<m;i++)for(const g of[1,-1])s.line(...pt(c,a,l*i/n*.94),...at(i/n+.03,g),fr);
 if(!stub){for(const g of[1,-1])for(let i=0;i<16;i++)s.line(...at(i/16,g),...at((i+1)/16,g),g>0?f2:fr);s.line(...c,...pt(c,a,l),fr);s.line(...pt(c,a+1,l*.1),...pt(c,a+1,l*.9),f2);leafAt(s,pt(c,a,l-2),a,7,2,V.straw)}
 else for(const g of[1,-1])shardLike(s,at(.24,g*.6),a+g*12,12,3,pCol.slice(1,4))}
const ik=(a,b,l,g)=>{const d=Math.min(l*1.98,Math.hypot(b[0]-a[0],b[1]-a[1]))||1,k=Math.atan2(b[0]-a[0],b[1]-a[1])*57.2958,h=Math.acos(clamp(d/2/l,-1,1))*57.2958;return pt(a,k+h*g,l)};
function drawPerennial(s,t){const br=Math.sin(t*1.3),sl=N.slump,y0=N.y+N.rise,x=N.x,wst=[x+N.lean*.3,y0-58+sl*8],ch=[wst[0]+N.lean+sl*-9,wst[1]-27+sl*7-br*.8],hd=[ch[0]-3+N.lean*.3-sl*9,ch[1]-17+N.hd+sl*9];
 const each=(fn,front)=>N.pet.forEach((p,i)=>{if((p.o<.5)!==front)return;const a=lerp(180+(pAng[i]-180)*.06,pAng[i],EZ.io(p.o))+p.da+N.tilt+Math.sin(t*1.1+i)*1.6*p.o+sl*(pAng[i]-180)*.25,z=Math.max(.14,Math.abs(p.o*2-1));petalAt(fn,front?[wst[0]+(i-2)*1.6,wst[1]+4]:ch,a,pLen[i]*(.82+.18*p.o)*(p.on<1?Math.max(.4,p.on):1),pWid[i]*z*(front?.8:1)*Math.max(.4,p.on),t,{gl:p.gl,sh:i,stub:p.on<.3})});
 /* roots that lifted the building off its floor */
 for(const[a,b,h]of[[-30,-62,12],[-16,-38,6],[24,46,9],[34,70,14],[8,14,3]]){const w0=Math.sin(t*1.2+a)*3,P0=curve([x+a,y0-6],[x+(a+b)/2,y0-h-14+w0],[x+b*N.roots+w0,190+2],9);vine(s,P0,5,1.4,V.bark);for(let i=3;i<9;i+=3)leafAt(s,P0[i],(b<0?230:130)+w0*3,7,2.2)}
 /* the gown: a glass dome with a whole garden shut inside */
 const GW=47,GH0=60,DX=v=>GW*Math.sqrt(Math.max(0,1-Math.pow(v/GH0,2.3)))*(1+.10*(1-v/GH0)),gp=(u,v)=>[x+u*DX(v)+N.lean*.3*v/GH0,y0-v];
 for(let v=0;v<GH0;v++){const w0=DX(v),c=x+N.lean*.3*v/GH0;for(let u=-w0|0;u<=w0;u++){const e=Math.hypot(u*.9,(v-24)*1.15)/(30+N.lamp*26)+(((u+v)&1)?.06:-.06);s.px(c+u,y0-v,e<.16+N.lamp*.12?GL[2]:e<.34+N.lamp*.14?GL[1]:e<.6?V.leaf[2]:e<.86?V.leaf[1]:e<1.15?V.leaf[0]:V.deep[0])}}
 for(let i=0;i<13;i++){const u=-.86+i*.143,h=18+(i*7%5)*6,b=gp(u,1);if(i%3===0)fern(s,b,180+Math.sin(t*1.4+i)*5-u*10,h+8,7,6,V.deep,u*-30);else leafAt(s,b,180+Math.sin(t*1.6+i)*5-u*22,h,4,i&1?V.vine:V.deep)}
 for(const[u,v,r0]of[[-.62,15,3.4],[.5,20,4],[.72,9,3],[-.3,31,3],[.2,8,3.2],[-.8,6,2.6]])bloom(s,gp(u,v+Math.sin(t*1.5+u*9)),r0,V.petal,5,u*90);
 for(let i=0;i<7;i++){const a=t*(.6+i*.1)+i*2,q0=gp(Math.cos(a)*.6,24+Math.sin(a*1.7)*16);s.px(...q0,V.sun[2]);s.px(q0[0]+1,q0[1],V.sun[1])}
 for(const u of[-1,-.72,-.38,.38,.72,1]){let q0=gp(u,0);for(let v=4;v<=GH0;v+=4){const e=gp(u*Math.min(1,1),Math.min(v,GH0-.5));s.line(...q0,...e,u<0?V.pat[1]:V.pat[2],1);s.line(q0[0]-1,q0[1],e[0]-1,e[1],V.pat[0]);q0=e}}
 for(const v of[16,33,48]){for(let u=-1;u<1;u+=.05){const a=gp(u,v),b=gp(u+.05,v);s.line(a[0],a[1]+(1-u*u)*4,b[0],b[1]+(1-(u+.05)**2)*4,u>.3?V.pat[2]:V.pat[1])}}
 for(const[u,v,l]of[[.55,38,9],[.84,20,10],[-.55,24,7],[-.86,8,8]]){const a=gp(u,v);s.line(a[0],a[1],a[0]-4,a[1]+l,V.glass[2]);s.line(a[0]+2,a[1],a[0]-1,a[1]+l-2,V.glass[1])}
 if(N.crack>0)for(let i=0;i<N.crack*7;i++){const a=gp(-.8+i*.27,12+(i*17%34)),z=5+i%3*2;s.poly([[a[0]-z,a[1]],[a[0]-1,a[1]-z],[a[0]+z,a[1]-2],[a[0]+2,a[1]+z]],F1(V.deep[0]));for(const g of[20,130,250])s.line(...a,...pt(a,g+i*30,z+5),V.glass[2])}
 /* the door it still has, lit from inside */
 const D=gp(-.12,0);s.poly([[D[0]-10,D[1]],[D[0]-10,D[1]-19],[D[0]-6,D[1]-26],[D[0],D[1]-29],[D[0]+6,D[1]-26],[D[0]+10,D[1]-19],[D[0]+10,D[1]]],C.brass);s.poly([[D[0]-8,D[1]],[D[0]-8,D[1]-18],[D[0],D[1]-27],[D[0]+8,D[1]-18],[D[0]+8,D[1]]],F1(N.lamp>.2?GL[1]:V.deep[1]));s.line(D[0],D[1]-27,D[0],D[1],C.brass[0],1);for(const v of[7,14,20])s.line(D[0]-8,D[1]-v,D[0]+8,D[1]-v,C.brass[0]);s.px(D[0]-2,D[1]-10,C.brass[2]);s.px(D[0]+2,D[1]-10,C.brass[2]);
 for(let u=-1.03;u<=1.03;u+=.03){const a=gp(u,0);s.ell(a[0],a[1]+(1-u*u)*2,2.2,2.2,C.brass)}for(let i=-5;i<=5;i++)leafAt(s,[x+i*9,y0+2],(i<0?290:70)+Math.sin(t*2+i)*8,8,2.4);
 /* far arm */
 const arm=(i)=>{const h=N.A[i],g=i?1:-1,sh=[ch[0]+g*9,ch[1]-1],e=ik(sh,[h.x,h.y],37,i?-1:1),d=Math.atan2(h.x-e[0],h.y-e[1])*57.2958,w0=[h.x,h.y];vine(s,curve(sh,mid2(sh,e,.5).map((v,k)=>v+(k?-2:0)),e,6),3.6,2.8,V.pat);s.ell(...e,3.4,3.4,C.brass);vine(s,curve(e,mid2(e,w0,.5),w0,6),2.8,2.2,V.pat);let q0=sh;for(let k=1;k<=8;k++){const c=k<5?mid2(sh,e,k/4):mid2(e,w0,(k-4)/4),z=[c[0]+(k&1?3:-3),c[1]];s.line(...q0,...z,V.leaf[1],1);if(k%2)leafAt(s,z,d+(k&2?70:-70),7,2.2);q0=z}
  const m=h.g?gl({glint:h.g},V.glass):V.glass;s.ell(...w0,3.6,3.6,C.brass);for(const[o,l]of[[-1.5,15],[-.5,20],[.5,19],[1.5,14]])shardLike(s,pt(w0,d+o*24,2),d+o*(13+h.sp*16),l,2.4,[m[0],m[1],m[2]])};
 arm(1);
 /* body: a corset of iron ribs, a throat full of light */
 s.poly([[wst[0]-9,wst[1]+4],[wst[0]+9,wst[1]+4],[wst[0]+5,wst[1]-7],[ch[0]+11,ch[1]-2],[ch[0]+5,ch[1]-7],[ch[0]-6,ch[1]-7],[ch[0]-11,ch[1]-2],[wst[0]-5,wst[1]-7]],V.deep);
 for(const k of[-1,-.45,.1,.6,1]){s.line(wst[0]+k*7,wst[1]+3,wst[0]+k*4.5,wst[1]-8,V.pat[k>.3?2:1]);s.line(wst[0]+k*4.5,wst[1]-8,ch[0]+k*9.5,ch[1]-3,V.pat[k>.3?2:1])}s.line(wst[0]-6,wst[1]-8,wst[0]+6,wst[1]-8,C.brass[1],2);s.ell(ch[0]-1,ch[1]+5,3+N.lamp*2,3.6+N.lamp*2,F1(V.sun[N.lamp>.6?2:1]));
 for(let i=0;i<7;i++)leafAt(s,[wst[0]+(i-3)*3,wst[1]+2],(i-3)*24,12,3.4,V.petal);for(const g of[-1,1])for(let i=0;i<3;i++)leafAt(s,[ch[0]+g*8,ch[1]-3],180-g*(40+i*28)+br*2,13-i*2,3.6,V.petal);
 /* a china face, eyes shut until she is angry */
 s.cap(ch[0],ch[1]-5,hd[0]+1,hd[1]+6,2.2,2,V.skin);const hr=Math.sin(t*1.2)*2;for(const[u,l]of[[7,34],[9,26],[4,40]])vine(s,curve([hd[0]+3,hd[1]-3],[hd[0]+u+5,hd[1]+l*.4],[hd[0]+u+4+hr,hd[1]+l],7),2.2,.8,V.vine,2,t);
 s.ell(hd[0]+1.5,hd[1]-1,8,9.5,V.vine);s.ell(hd[0]-1,hd[1],6.6,8.4,C.china);s.ell(hd[0]-2.4,hd[1]+4,3.6,4,C.china);
 for(const u of[-4,1.5]){if(N.eye>.4){s.ell(hd[0]+u,hd[1]+.5,1.7,1.5*N.eye,V.sun);s.px(hd[0]+u,hd[1]+.5,V.sun[2])}else{s.line(hd[0]+u-1.6,hd[1]+1,hd[0]+u+1.6,hd[1]+1,INK);s.px(hd[0]+u-2,hd[1],INK)}s.line(hd[0]+u,hd[1]+3,hd[0]+u,hd[1]+5+(u<0?1:0),C.brass[1])}s.line(hd[0]-2.5,hd[1]+6,hd[0]-.5,hd[1]+6,V.petal[0]);
 for(const[a,l]of[[128,13],[232,13],[155,17],[205,17],[180,20]])leafAt(s,[hd[0]+.5,hd[1]-6],a+br,l,3.6,V.petal);s.ell(hd[0]+.5,hd[1]-7,2.6,2.6,V.sun);
 arm(0);
 const G=ghost(s,{rim:hex('#f2fff0'),al:.9,behind:true});each(G,false);each(s,true)}
/* the glasshouse as one flat picture: behind the shop and the events, and for browsers without WebGL */
const SUN=[200,30];
let gardenBG=null;function gardenPic(){if(gardenBG)return gardenBG;const s=new Spr(W,H),bay=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],sky=R('#12443c','#22705a','#3f9a66','#7cc466','#c2e47c','#f2f4ae'),fl=R('#0c2a26','#174438','#2a6a4e','#4f9a5e','#9cce6c'),di=(x,y)=>bay[(y&3)*4+(x&3)]/16;
 for(let y=0;y<154;y++)for(let x=0;x<W;x++){const d=Math.hypot(x-SUN[0],(y-SUN[1])*1.1);s.px(x,y,d<24?hex('#fffdea'):sky[clamp(Math.floor((y/152)**1.4*3.6+Math.max(0,1-d/90)*3+di(x,y)),0,5)])}
 for(let y=152;y<H;y++)for(let x=0;x<W;x++){const e=(y-146)/79,u=(x-200)/e*.05,v=46/(e*60),j=Math.abs(u-Math.round(u))<.05||Math.abs(v*6-Math.round(v*6))<.08,g=Math.max(0,1-Math.abs(x-SUN[0])/(40+e*60));s.px(x,y,fl[clamp(Math.floor(.7+g*2.6+di(x,y)-(j?1:0)),0,4)])}
 s.g.putImageData(s.im,0,0);const c=mk(W,H),g=c.getContext('2d');g.drawImage(s.c,0,0);g.globalAlpha=.55;g.drawImage(house(0),-LO,0);g.globalAlpha=1;g.drawImage(house(1),-LO,0);return gardenBG=c}
