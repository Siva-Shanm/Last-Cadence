/* Skins for the four new heroes, one each, looks only. Same bones, poses, options and return values as the heroes in heroes.js, so every move works with them.
   NH.skins.parry(s, pose, t, options) and so on. Loaded after heroes.js and signature.js */
(()=>{const N=NH,{ik,add,L3,cloth,M,GY,K,Q,curve,thread,strand,body,legs,face,glaive,hornbow,greatbow,siphon,braid}=N,PI=Math.PI,S=Math.sin,C=Math.cos,rad=.01745,SK={};
const glow=(...a)=>{for(const m of a)for(const c of m)EM.add(c)};

/* ================= Ocellus: Hundred-Eyed Oracle ================= */
/* a gold ring of ten eyes stands behind him. One opens for every stored parry */
{const P={w:R('#b9a7a0','#f4ebdd','#ffffff'),g:R('#8f5a1e','#e2a63c','#fff0ae'),h:R('#0f0b1a','#241c38','#5b4a86'),v:R('#2a1a4c','#4a3184','#7f63c8'),e:R('#8a5cf0','#c4a0ff','#f8f0ff')};glow([P.e[1],P.e[2]]);
const eye=(s,c,a,z,open,look=0)=>{const q=Q(c,a);if(open<.2){for(let i=-4;i<=4;i++)s.px(...q(i*z,(1-(i/4)**2)*1.5),P.g[1]);for(const i of[-2.4,0,2.4])s.px(...q(i*z,2.8),P.g[0]);return}
 const L=[],U=[];for(let i=-5;i<=5;i++){const k=1-(i/5)**2;U.push(q(i*z,-(2.5*k*open+.5)*z));L.push(q(i*z,(2.5*k*open+.5)*z))}s.poly([...U,...L.reverse()],[P.g[1],P.g[1],P.g[2]]);
 const A=[],B=[];for(let i=-4;i<=4;i++){const k=1-(i/4)**2;A.push(q(i*z,-1.8*k*open*z));B.push(q(i*z,1.8*k*open*z))}s.poly([...A,...B.reverse()],M(WHITE));s.ell(...q(look,0),1.7*z,1.7*z*open,[P.e[0],P.e[0],P.e[1]]);s.px(...q(look,0),P.v[0])};
SK.parry=(s,p,t,o={})=>{const L=13,b=body(p,{leg:L,torso:16.5,t,neck:3.6}),{hip,ch,nk,hd:h,X,Y}=b,sw=S(t*1.8)*2,w=p.wind||0,n=o.n??5,hot=o.hot;
 const T=(x,y,k=1)=>[x-w*k,y-w*k*.5-(p.lift||0)*k*k],sB=add(ch,-3,0),sF=add(ch,3,.4),hF=add(ch,...p.hF),hB=add(ch,...p.hB);
 /* the ring */
 {const c=[ch[0]-6-w*.25,ch[1]-9+S(t*1.3)*.8],R0=22,sp=t*7;for(let a=0;a<360;a+=1.6){const u=a*rad;s.px(c[0]+C(u)*(R0-4),c[1]+S(u)*(R0-4),P.g[0]);s.px(c[0]+C(u)*(R0+.4),c[1]+S(u)*(R0+.4),P.g[1]);s.px(c[0]+C(u)*(R0-.6),c[1]+S(u)*(R0-.6),P.g[S(u+.8)<-.3?2:1])}
  for(let i=0;i<10;i++){const a=i*36+sp,m=pt(c,a+18,R0),q=Q(m,a+18);s.poly([q(-3.4,0),q(0,-1.5),q(i%2?9:6.4,0),q(0,1.5)],P.g);s.px(...q(i%2?12:9,0),P.e[1])}
  for(let i=0;i<10;i++){const a=180-i*36+sp,lit=hot||i<n,bl=lit&&(t*.7+i*.37)%3<.12?.1:lit?1:0;eye(s,pt(c,a,R0),a+90,.94,bl,S(t*.9+i)*.7)}}
 if(p.back)glaive(s,p.grip?add(ch,...p.grip):add(ch,-2,8),p.w,t,n,hot,1,o);
 /* back of the robe: violet inside, white outside, gold hem, an eye woven into each point */
 for(const[a,l,m]of[[-22,24,P.v],[-14,29,P.w],[-6,26,P.w]]){const A=[[X-4,Y-3],T(X+a*.7-3+sw*.5,Y+l*.5,.7),T(X+a-5+sw,Y+l,1.2),T(X+a+3+sw,Y+l-1,1.1),T(X+a*.5+5+sw*.4,Y+l*.6,.6),[X+1,Y]];s.poly(A,m);s.line(...A[2],...A[3],P.g[1]);s.line(...add(A[2],0,-1),...add(A[3],0,-1),P.g[2]);s.line(...A[1],...A[2],P.g[1]);if(m===P.w){const c=L3(A[1],A[3],.62);s.line(c[0]-2,c[1],c[0]+2,c[1],P.g[1]);s.px(c[0],c[1],P.e[0]);s.px(c[0],c[1]-1,P.g[1]);s.px(c[0],c[1]+1,P.g[1])}}
 /* black hair to the ankles, ends dipped in gold */
 [[-4,-4,-13,-31,42,2.3,0],[-3,-3,-10,-15,50,2.5,0],[-4.6,-5,-15,-30,46,2.9,1],[-3.6,-3,-11,-22,51,3.1,1]].forEach(([x,y,u,ex,ey,r,m],i)=>{const q=sw*(.8+i%3*.3),c=curve([[h[0]+x,h[1]+y],T(h[0]+u*.62,h[1]+7,.25),T(h[0]+u-1+q*.4,h[1]+ey*.4,.6),T(h[0]+u*.62+ex*.3+q*.9,h[1]+ey*.7,1),T(h[0]+ex+q*1.5,h[1]+ey,1.4)],14),z=c.length,W=k=>k<.5?lerp(r*.75,r,k*2):r*(1-((k-.5)/.5)**1.7)+.25;
  for(let j=0;j+1<z;j++){const k=j/z,a=k>.86?P.g:P.h,v=m?a[1]:a[0];s.cap(...c[j],...c[j+1],W(k),W(k),M(v))}if(m)for(let j=2;j<z*.96;j++){const k=j/z;s.px(c[j][0]+W(k)*.35,c[j][1],k>.86?P.g[2]:P.h[2])}
  /* gold rings that hold the locks */if(m)for(const k of[.36,.62]){const j=Math.floor(k*z);s.cap(c[j][0]-W(k),c[j][1],c[j][0]+W(k),c[j][1]+.4,1,1,P.g)}});
 const eB=ik(sB,hB,9,9,p.bB||1),sleeve=(a,e,f)=>{const d=Math.min(1,Math.hypot(f[0]-e[0],f[1]-e[1])/8);s.cap(...a,...e,2.9,2.9,P.w);const m=L3(e,f,.72);s.poly([add(e,-2.6,-2),add(m,.8,-2.4),add(m,1.4,2),add(m,-1-w*.35+sw*.4,10*d+1),add(m,-6-w*.5+sw*.6,12*d),add(e,-3.4-w*.2,4)],P.w);s.line(...add(m,1.4,2),...add(m,-1-w*.35+sw*.4,10*d+1),P.g[1]);s.line(...add(m,-1-w*.35+sw*.4,10*d+1),...add(m,-6-w*.5+sw*.6,12*d),P.g[1]);s.line(...add(e,2.6,-2),...add(m,1.6,-1),P.g[1]);for(const v of[-1,.6])s.line(...add(m,v-1,1),...add(m,v-3-w*.3+sw*.4,8*d),P.w[0]);s.cap(...m,...f,1.9,1.7,K.wrap);s.ell(...f,1.9,1.9,K.skin)};
 const armB=()=>sleeve(sB,eB.e,eB.h);if(!p.two)armB();
 const g=legs(s,b,p,L,(H,k0,e,k,f)=>{s.cap(...H,...k0,3.6,2.9,P.v);s.cap(...k0,...e,2.6,1.7,P.v);s.cap(...pt(k0,k,3),...L3(k0,e,.9),2.6,1.9,P.g);s.ell(...k0,2.3,2.2,P.g);s.px(...k0,P.e[1]);s.cap(e[0]-.4,e[1]+.4,e[0]+4.6,e[1]+1.1,1.7,1,P.w);s.line(e[0]-1,e[1]+2,e[0]+5,e[1]+2,P.g[1])});g.B();g.F();
 /* torso: white, crossed, a wide gold collar */
 s.cap(...hip,...ch,3.8,5.3,P.v);s.poly([[ch[0]-5,ch[1]-1],[ch[0]+1,ch[1]],[X-1,Y-3],[X-4,Y-3]],P.w);s.line(ch[0]+1,ch[1],X-1,Y-3,P.g[1]);s.line(ch[0]+5,ch[1]+3,X,Y-6,P.g[1]);s.line(ch[0]+5,ch[1]+6,X+1,Y-4,P.g[0]);
 s.cap(X-4,Y-1.8,X+4,Y-1.8,2.1,2.1,P.v);s.line(X-4,Y-4,X+5,Y-4,P.g[1]);s.line(X-4,Y,X+5,Y,P.g[1]);
 /* front panel with a row of eyes */{const e=[X+5+sw*.3-w*.45,Y+21];s.poly([[X,Y],[X+5,Y],[X+8+sw*.3-w*.4,Y+11],e,[X+2+sw*.2-w*.4,Y+17],[X,Y+9]],P.w);s.line(X+5,Y+1,X+8+sw*.3-w*.4,Y+11,P.g[1]);s.line(X+8+sw*.3-w*.4,Y+11,...e,P.g[1]);s.line(...e,X+2+sw*.2-w*.4,Y+17,P.g[1]);for(const y of[5,11]){const x=X+3.4+y*.12+(sw*.25-w*.35)*y/16;s.line(x-1.6,Y+y,x+1.6,Y+y,P.g[1]);s.px(x,Y+y,P.e[0])}}
 s.poly([[ch[0]-6,ch[1]-1],[ch[0]-3,ch[1]-4.4],[ch[0]+3.4,ch[1]-4],[ch[0]+6.4,ch[1]],[ch[0]+3,ch[1]+3.4],[ch[0]-2,ch[1]+3]],P.g);s.line(ch[0]-4,ch[1]+1,ch[0]+4,ch[1]+1,P.g[0]);eye(s,[ch[0]+2.4,ch[1]+1.6],90,.62,1,.4);
 /* head */
 s.cap(...ch,...nk,2,1.9,K.skin);s.poly([[nk[0]-4,nk[1]+4],[nk[0]-4.4,nk[1]-2],[nk[0]+1,nk[1]+1],[nk[0]+4.4,nk[1]],[nk[0]+4,nk[1]+4]],P.w);s.line(nk[0]-4,nk[1]-2,nk[0]+1,nk[1]+1,P.g[1]);s.line(nk[0]+1,nk[1]+1,nk[0]+4,nk[1],P.g[1]);
 s.ell(h[0]-1.4,h[1]-1.2,5.3,5.7,P.h);face(s,h,K.skin,0,{blind:1});s.px(h[0]+3,h[1]+4,K.skin[0]);s.px(h[0]+4,h[1]+4,K.skin[0]);
 /* the blindfold: white and gold, with one more eye on it */
 {const y0=Math.round(h[1]-1.8),x0=Math.round(h[0]-6),x1=Math.round(h[0]+5);for(let y=0;y<5;y++)for(let x=x0;x<=x1+(y&&y<4?1:0);x++)s.px(x,y0+y,y===0||y===4?P.g[y?0:1]:P.w[1]);for(const[x,y,c]of[[0,2,P.v[0]],[-1,2,P.e[0]],[1,2,P.e[0]],[0,1,P.g[1]],[0,3,P.g[1]]])s.px(x1-2+x,y0+y,c)}
 const f0=w*.12;s.poly([[h[0]-6.4,h[1]],[h[0]-6,h[1]-4],[h[0]-3,h[1]-6.8],[h[0]+1,h[1]-7.2],[h[0]+4,h[1]-5.6],[h[0]+5.6,h[1]-2.6],[h[0]+5-f0,h[1]-1.6],[h[0]+3.4-f0,h[1]-2.6],[h[0]+2-f0,h[1]-1.8],[h[0]+.4,h[1]-2.8],[h[0]-2,h[1]-1.4]],P.h);s.line(h[0]+1,h[1]-6,h[0]+4,h[1]-3,P.h[2]);s.line(h[0]-1,h[1]-6,h[0]-5,h[1]-3,P.h[2]);
 /* gold laurel */for(const[u,v,a]of[[-5,-3,-150],[-3,-6,-168],[0,-7,176],[3,-6,160]])s.cap(h[0]+u,h[1]+v,...pt([h[0]+u,h[1]+v],a,3.6),1.1,.4,P.g);
 strand(s,[[h[0]-3,h[1]-3],[h[0]-4-w*.2,h[1]+4],[h[0]-3-w*.4,h[1]+11],[h[0]-4.4-w*.6,h[1]+18]],1.5,.4,P.h);s.cap(h[0]-4.4-w*.4,h[1]+11,h[0]-2-w*.4,h[1]+11,.9,.9,P.g);
 let tip=[0,0];const eF=ik(sF,hF,9,9,p.bF||1);if(!p.back)tip=glaive(s,p.grip?add(ch,...p.grip):eF.h,p.w,t,n,hot,1,o);if(p.two)armB();sleeve(sF,eF.e,eF.h);
 return{tip,h,ch,hip,hand:eF.h}}}

/* ================= Sagitta: Foxfire Huntress ================= */
/* white fur, red silk, a fox mask. Three tails that end in violet fire, nine while her bow burns */
{const P={w:R('#a99db8','#f1ebf2','#ffffff'),r:R('#6a0c22','#c22638','#ff7466'),d:R('#2c0a1c','#4e1430','#7e2648'),h:R('#150c1c','#33203f','#76508a'),g:R('#8a5420','#e0a040','#ffe6a0'),b:R('#1a1220','#33243c','#5a4468'),f:hex('#5a22a8')};
SK.archer=(s,p,t,o={})=>{const L=14.6,b=body(p,{leg:L,torso:15.4,t,neck:3.8,head:5.6}),{hip,ch,nk,hd:h,X,Y}=b,sw=S(t*2)*2,w=p.wind||0,mk=o.mask??1,hot=o.hot;
 const T=(x,y,k=1)=>[x-w*k,y-w*k*.45],sB=add(ch,2.4,.4),sF=add(ch,-1.4,.6),hB=add(ch,...p.hB),hF=add(ch,...p.hF);
 /* the tails */
 const tail=(a,l,r,i)=>{const u=S(t*1.7+i*1.1)*7,q=(k,d)=>T(...pt([X-3,Y-1],a+d+u*k,l*k),k*.7),c=curve([[X-2,Y-1],q(.3,-16),q(.62,-4),q(.86,14),q(1,34)],12),z=c.length,W=k=>k<.62?lerp(1.4,r,S(k/.62*PI/2)):r*Math.sqrt(Math.max(0,1-((k-.62)/.38)**2))+.3;
  /* a dark edge first, so tails that overlap stay apart */for(let j=2;j+1<z;j++){const k=j/z,q=W(k)+1.1;s.cap(...c[j],...c[j+1],q,q,M(hot?P.d[0]:P.w[0]))}
  for(let j=0;j+1<z;j++){const k=j/z;s.cap(...c[j],...c[j+1],W(k),W(k),hot||k>.66?M(hot&&k<.7?P.f:K.fire[k>.88?2:1]):[P.w[0],P.w[1],P.w[1]])}
  if(hot)for(let j=6;j<z*.8;j++){const k=j/z;if((j+Math.floor(t*14)+i*5)%9<6)s.cap(...c[j],...c[j+1],W(k)*.36,W(k)*.36,M(K.fire[k>.6?1:0]))}
  if(!hot)for(let j=8;j<z*.64;j+=1){const k=j/z;s.px(c[j][0]+W(k)*.3,c[j][1]-W(k)*.4,P.w[2])}
  /* the edge between fur and fire is ragged */if(!hot)for(let j=Math.floor(z*.62);j<z*.76;j+=3)s.ell(c[j][0]+(j%2?1:-1)*W(j/z)*.5,c[j][1],1.5,1.5,M(j%2?P.w[1]:K.fire[1]));
  const e=c[z-1];for(let j=0;j<5;j++){const k=(t*1.1+j*.2+i*.3)%1;s.cap(e[0]-k*4+S(j*4+t*3)*3,e[1]-k*10,e[0]-k*5+S(j*4+t*3)*3,e[1]-k*10-2,1.3*(1-k)+.2,.3,M(K.fire[k<.35?2:k<.7?1:0]))}};
 if(hot){for(const[a,l,i]of[[-62,30,0],[-168,40,1],[-76,38,2],[-154,43,3],[-90,42,4],[-140,45,5],[-104,45,6],[-127,46,7],[-116,46,8]])tail(a,l+3,3.3,i)}else for(const[a,l,i]of[[-146,37,0],[-78,33,1],[-112,41,2]])tail(a,l,5.2,i);
 /* short white coat with a fur hem, red lining, long red sash */
 s.poly([[X-3,Y-4],T(X-9+sw*.3,Y+2,.5),T(X-15+sw*.7,Y+12,.9),T(X-19+sw,Y+19,1.2),T(X-11+sw*.8,Y+19,1.1),T(X-6+sw*.4,Y+14,.8),[X+1,Y]],P.r);s.poly([[X-3,Y-4],T(X-9+sw*.3,Y+1,.5),T(X-16+sw*.7,Y+10,.9),T(X-10+sw*.5,Y+13,.9),[X,Y+1]],P.w);
 for(const[a,l]of[[-26,30],[-18,34]]){const c=[[X-4,Y-2],T(X+a*.4,Y+l*.25,.5),T(X+a*.7+sw,Y+l*.6,1),T(X+a+sw*1.4,Y+l*.86,1.4)];cloth(s,c,1.4,2.2,P.r,6)}
 const br=p.braid||[[-9,-2],[-13,10],[-9,24],[-15,38],[-12,47]];braid(s,o.rope||[[h[0]-4,h[1]-1],...br.map((q,i)=>[h[0]+q[0]+sw*i*i*.08,h[1]+q[1]])],t,P.h);
 const eB=ik(sB,hB,8.6,8.6,p.bB||1);
 const g=legs(s,b,p,L,(H,n,e,k,f)=>{const a=L3(H,n,.6);s.cap(H[0]-.4,H[1],...a,3.6,3,P.d);s.cap(...a,...n,2.6,2.2,K.skin);s.line(...add(a,-3,0),...add(a,3,-.6),P.g[1]);s.cap(...n,...L3(n,e,.45),2.4,2.4,P.w);s.cap(...L3(n,e,.45),...e,2.3,1.3,P.w);/* red cord up the boot */for(const u of[.24,.5,.76]){const c=L3(n,e,u);s.line(c[0]-2.4,c[1]-1,c[0]+2.4,c[1]+1,P.r[1])}/* fur cuff */for(const u of[-2.2,0,2.2])s.ell(n[0]+u,n[1]+.6+Math.abs(u)*.2,1.8,1.7,P.w);
  s.poly([[e[0]-1.6,e[1]-2],[e[0]+1.6,e[1]-2],[e[0]+5.6,e[1]+1.8],[e[0]+1,e[1]+1.8]],P.r);s.line(e[0]-1.4,e[1]-1,e[0]-1.6,e[1]+2,P.r[0])});g.B();g.F();
 s.cap(...sB,...eB.e,2.4,2.1,P.w);s.cap(...eB.e,...eB.h,2.1,1.7,P.r);
 /* torso: crossed white silk, wide red sash, gold cord */
 const wa=L3(hip,ch,.38);s.cap(X-.3,Y-.4,...wa,4.1,2.9,P.r);s.cap(...wa,...ch,2.9,3.9,P.w);s.ell(ch[0]+1.6,ch[1]+3.2,3.5,3,[P.w[1],P.w[1],P.w[2]]);s.line(ch[0]+3,ch[1]-1,ch[0]-1,ch[1]+7,P.r[1]);s.line(ch[0]+4,ch[1],ch[0],ch[1]+7,P.r[2]);
 s.poly([[ch[0]-2.6,ch[1]+7],[ch[0]+4,ch[1]+7],[X+4,Y-2.4],[X-3.8,Y-2.4]],P.r);s.line(ch[0]-2.4,ch[1]+7,ch[0]+4,ch[1]+7,P.g[1]);s.line(wa[0]-2.6,wa[1],wa[0]+3,wa[1],P.g[2]);s.cap(X-4,Y-1,X+4,Y-1.4,1.2,1.2,P.d);s.ell(X+2,Y-3,1.7,1.7,P.g);thread(s,[[X+2,Y-2],[X+3-w*.2,Y+4],[X+2+sw*.4-w*.5,Y+10]],P.g[1]);
 s.poly([[X-3.6,Y],[X+1.6,Y],[X+1-w*.4+sw*.3,Y+8],[X-3-w*.6+sw*.5,Y+13],[X-6-w*.5,Y+8]],P.w);s.line(X+1.6,Y+1,X+1-w*.4+sw*.3,Y+8,P.r[1]);s.line(X+1-w*.4+sw*.3,Y+8,X-3-w*.6+sw*.5,Y+13,P.r[1]);
 s.cap(...ch,...nk,1.6,1.5,K.skin);
 s.ell(h[0]-1.6,h[1]-1.2,5.4,5.7,P.h);face(s,h,K.skin,K.fire[0],{lip:P.r[1]});s.px(h[0]+1,h[1]-1,INK);s.px(h[0]+2,h[1]-1,INK);
 s.poly([[h[0]-6,h[1]],[h[0]-4.6,h[1]-5.6],[h[0],h[1]-7.6],[h[0]+4,h[1]-6.4],[h[0]+6,h[1]-2.6],[h[0]+3.6,h[1]-3.4],[h[0]+1,h[1]-2.8],[h[0]-.4,h[1]+.6],[h[0]-1.4,h[1]+5],[h[0]-3,h[1]+4],[h[0]-5,h[1]+3]],P.h);s.line(h[0]-4,h[1]-3,h[0]-1,h[1]-4.6,P.h[0]);strand(s,[[h[0]+.4,h[1]-2],[h[0]-.6-w*.15,h[1]+4],[h[0]+.6-w*.4,h[1]+10]],1.3,.4,P.h);
 /* fox ears, part of the mask */
 const ear=(x,z,m)=>{const B=[h[0]+x,h[1]-5],tw=S(t*1.3+x)>.93?1:0;s.poly([add(B,-3.4*z,1),add(B,-4*z-tw,-9*z),add(B,2.6*z,-.6)],m);s.poly([add(B,-2.2*z,-.6),add(B,-3.4*z-tw,-6.6*z),add(B,.9*z,-1)],P.r);s.px(B[0]-4*z-tw,B[1]-9*z,P.b[1]);s.px(B[0]-4*z-tw+1,B[1]-8*z,P.b[1])};
 if(mk){ear(5.4,.84,[P.w[0],P.w[0],P.w[1]]);const full=mk===2;
  if(full){s.poly([[h[0]-2.4,h[1]-5.4],[h[0]+4.6,h[1]-6],[h[0]+6,h[1]-1.6],[h[0]+10.6,h[1]+2.4],[h[0]+10,h[1]+4],[h[0]+5,h[1]+5.6],[h[0]+.6,h[1]+4.6],[h[0]-2.4,h[1]+.6]],P.w);s.px(h[0]+10,h[1]+2,P.b[0]);s.px(h[0]+9,h[1]+2,P.b[0]);s.line(h[0]+5,h[1]+4,h[0]+9,h[1]+3.4,P.r[1])}
  else{s.poly([[h[0]-1.8,h[1]-4.6],[h[0]+4.6,h[1]-5.4],[h[0]+6,h[1]-1.4],[h[0]+8.6,h[1]+1.4],[h[0]+7.6,h[1]+2.6],[h[0]+3.4,h[1]+2.4],[h[0]-.6,h[1]+1]],P.w);s.px(h[0]+8,h[1]+1,P.b[0]);s.px(h[0]+7,h[1]+1,P.b[0])}
  /* slanted eye, red marks */s.line(h[0]+1.4,h[1]-1.6,h[0]+4.4,h[1]-.4,P.r[0]);s.px(h[0]+2.6,h[1],K.fire[1]);s.px(h[0]+3.6,h[1],K.fire[full?2:1]);if(full){s.px(h[0]+1.6,h[1]-1,K.fire[2]);for(let i=0;i<6;i++){const k=(t*.9+i*.31)%1;s.px(h[0]+2-k*11,h[1]-1-k*7+S(i*3+t*3)*2,K.fire[k<.4?2:k<.7?1:0])}}
  s.line(h[0]-1,h[1]+1,h[0]+1,h[1]+2,P.r[1]);s.line(h[0]-1.6,h[1]-1,h[0]+.4,h[1]+.4,P.r[1]);s.px(h[0]+3,h[1]-4,P.r[1]);s.px(h[0]+2,h[1]-3,P.r[1]);s.px(h[0]+3,h[1]-3,P.r[1]);ear(0,1,P.w);
  /* red cord and a tassel */s.line(h[0]-1.8,h[1]-2,h[0]-6,h[1]-1,P.r[1]);thread(s,[[h[0]-5,h[1]-1],[h[0]-6-w*.2,h[1]+4],[h[0]-7-w*.5+sw*.3,h[1]+9]],P.r[1]);s.cap(h[0]-7-w*.5+sw*.3,h[1]+9,h[0]-7.4-w*.6+sw*.4,h[1]+12,1.1,.5,P.r);s.ell(h[0]-6.6-w*.4+sw*.2,h[1]+8,1.1,1.1,P.g)}
 /* thick fur collar */for(let i=0;i<7;i++){const k=i/6,q=[lerp(ch[0]-6.4,ch[0]+4.6,k),ch[1]-1.4-S(k*PI)*1.2+(i%2)*.8];s.ell(...q,2.5,2.2,P.w)}s.line(ch[0]-4,ch[1]+1,ch[0]+4,ch[1]+1,P.w[0]);s.ell(ch[0]+3.6,ch[1]+1,1.4,1.4,P.g);
 const n=o.arm?o.arm(s,eB.h,p.w,t,p.pull||0,p.arrow??0,1.08):hornbow(s,eB.h,p.w,t,p.pull||0,hot,p.arrow??0);s.ell(...eB.h,1.8,1.8,P.r);
 const eF=ik(sF,p.pull?n:hF,8.6,8.6,p.bF||1);/* wide white sleeve, tied back at the elbow */s.cap(...sF,...eF.e,2.9,2.7,P.w);s.poly([add(eF.e,-1.6,-2),add(eF.e,2,1),add(eF.e,-1-w*.2+sw*.2,8),add(eF.e,-5-w*.3+sw*.4,7),add(eF.e,-3,1)],P.w);s.line(...add(eF.e,-1-w*.2+sw*.2,8),...add(eF.e,-5-w*.3+sw*.4,7),P.r[1]);s.line(...add(eF.e,2,1),...add(eF.e,-1-w*.2+sw*.2,8),P.r[1]);s.cap(...eF.e,...eF.h,2.1,1.6,P.r);const c=L3(eF.e,eF.h,.62);s.line(...add(c,-1.6,-1.6),...add(c,1.6,1.6),P.g[1]);s.ell(...eF.h,1.6,1.6,K.skin);
 if(p.held){const q=Q(eF.h,p.held);s.line(...q(-10),...q(8),K.fire[1]);s.poly([q(7,-2.2),q(15,0),q(7,2.2)],K.fire);s.poly([q(-11,-2),q(-6,0),q(-11,2)],K.fire)}
 return{tip:Q(eB.h,p.w)(26),h,ch,hip,hand:eB.h}}}

/* ================= Harrow: Wyrmslayer ================= */
/* he wears what he killed: a wing for a cape, its skull on the shoulder, and there is still fire in it */
{const P={b:R('#0f0d14','#25222e','#5a5566'),k:R('#1a1822','#383444','#7a7488'),w:R('#8a7c70','#e2d6c2','#fffaf0'),m:R('#3a0a10','#7a1a1c','#b8382c'),mi:R('#2a060c','#54101a','#8a2220'),e:R('#e0480c','#ff8c2c','#ffe08c'),g:R('#6a666e','#b4b0b6','#eeeaec')};glow([P.e[0],P.e[1],P.e[2]]);
SK.warden=(s,p,t,o={})=>{const L=17.4,b=body(p,{leg:L,torso:18.4,t,neck:5,head:6.4}),{hip,ch,nk,hd:h,X,Y}=b,sw=S(t*1.6)*2.2,w=p.wind||0,pu=.5+.5*S(t*2.2);
 const T=(x,y,k=1)=>[x-w*k,y-w*k*.45],sB=add(ch,4.2,.4),sF=add(ch,-2.8,.8),hB=add(ch,...p.hB),hF=add(ch,...p.hF);
 if(!p.arrow)for(const[d]of[[0],[4],[8]]){const e=add(ch,-6-d,-16+d*.9);s.line(...e,ch[0]-1-d*.4,ch[1]+17,P.w[0]);for(const g of[-1,1])s.poly([add(e,g,8),add(e,g*3.4-1,4),add(e,g*3-2,-3),add(e,-1,0)],P.m)}
 /* the wing: long finger bones with skin between them */
 {const r=[ch[0]-3,ch[1]-4],kn=T(ch[0]-13,ch[1]-13-w*.2,.3),F=[T(X-36+sw*1.2,Y+2-w*.3,1.2),T(X-32+sw*1.3,Y+19,1.3),T(X-21+sw,Y+31,1.1),T(X-9+sw*.6,Y+31,.8)],mid=(a,c,k)=>{const m=L3(a,c,.5);return L3(m,kn,k)};
  s.poly([r,kn,F[0],mid(F[0],F[1],.2),F[1],mid(F[1],F[2],.2),F[2],mid(F[2],F[3],.17),F[3],[X,Y+2]],P.m);for(let i=0;i<3;i++)s.poly([kn,L3(kn,F[i],.94),mid(F[i],F[i+1],.21),L3(kn,F[i+1],.55)],i%2?P.mi:[P.mi[1],P.m[0],P.m[1]]);
  /* veins that still glow */F.slice(0,3).forEach((f,i)=>{const e=mid(f,F[i+1],.3),c=curve([L3(kn,e,.35),add(L3(kn,e,.6),S(i*3)*2,1),e],8);for(let j=0;j<c.length;j++)if((j+Math.floor(t*6))%4)s.px(...c[j],P.e[j/c.length<pu*.7+.2?0:0])});
  F.forEach((f,i)=>{strand(s,[kn,add(L3(kn,f,.5),-1.4,-1.6),f],1.5,.5,P.w)});strand(s,[r,add(L3(r,kn,.5),-1,-1.4),kn],2.1,1.7,P.w);s.poly([add(kn,1,1),add(kn,-2.4,-7),add(kn,-2,1)],P.w)}
 const eB=ik(sB,hB,10.5,10.5,p.bB||1);
 s.poly([[X-6,Y-2],T(X-12+sw*.4,Y+10,.5),T(X-15+sw*.8,Y+22,1),T(X-10+sw*.6,Y+19,.9),T(X-6+sw*.4,Y+25,.8),[X+1,Y+4]],P.b);
 const seam=(a,c)=>s.line(...a,...c,P.e[pu>.55?1:0]);
 const g=legs(s,b,p,L,(H,n,e,k,f)=>{s.cap(...H,...n,4,3.1,P.b);s.cap(...n,...e,2.9,2,P.b);s.cap(...pt(n,k,3),...L3(n,e,.86),3.1,2.3,f?P.k:P.b);if(f)seam(pt(pt(n,k,4),90,.6),pt(pt(n,k,12),90,.4));s.poly([add(n,-2,-3),add(n,2,-6.6),add(n,4,-2),add(n,4,1),add(n,1,4),add(n,-2,1)],P.w);s.cap(e[0]-.6,e[1]+.2,e[0]+5,e[1]+1,2,1.3,P.b);for(const u of[3,5.4])s.poly([[e[0]+u-1,e[1]],[e[0]+u+2.6,e[1]+2],[e[0]+u-1,e[1]+2]],P.w)});g.B();g.F();
 /* chest: black plate over ribs, a coal behind it */
 s.cap(X,Y-1,...L3(hip,ch,.4),4.2,4.1,P.b);s.cap(...L3(hip,ch,.4),...ch,4.1,6,P.b);s.poly([[ch[0]-2,ch[1]-4],[ch[0]+5.6,ch[1]-3.6],[ch[0]+7,ch[1]+2],[ch[0]+5,ch[1]+8],[ch[0]-1,ch[1]+8.4],[ch[0]-4,ch[1]+3]],P.k);
 s.ell(ch[0]+3,ch[1]+2,2.4+pu*.5,2.4+pu*.5,M(P.e[0]));s.ell(ch[0]+3,ch[1]+2,1.5,1.5,M(P.e[1]));s.px(ch[0]+3,ch[1]+2,P.e[2]);for(const[u,v]of[[-2,-1],[1.4,0],[4.8,1]])s.cap(ch[0]-1,ch[1]+u+1,ch[0]+6.4-v*.6,ch[1]+u-.4+v*.6,.8,.7,P.w);
 s.line(X-1,Y-8,X+4,Y-8,P.k[2]);s.line(X-1,Y-5,X+4,Y-5,P.k[1]);s.line(ch[0]-5,ch[1]-1,X+3,Y-5,K.leather[1],2);s.cap(X-4,Y-1.6,X+4,Y-1.8,1.8,1.8,K.leather);/* belt of teeth */for(let i=-4;i<5;i+=2)s.poly([[X+i-.8,Y-.6],[X+i+1,Y-.6],[X+i+.2,Y+3.4]],P.w);
 s.poly([[X,Y+2],[X+5,Y+1],[X+7+sw*.3-w*.4,Y+13],[X+5,Y+21],[X+3+sw*.2-w*.4,Y+15],[X,Y+10]],P.m);s.line(X+5,Y+2,X+7+sw*.3-w*.4,Y+13,P.e[0]);s.poly([[X-5,Y+1],[X-.6,Y+1],[X-.6,Y+8],[X-4,Y+11],[X-6,Y+5]],P.k);
 /* head: the same man, hair gone white, longer and tied */
 s.cap(...ch,...nk,2.4,2.1,K.tan);strand(s,[[h[0]-3,h[1]-4],T(h[0]-9,h[1]-3,.2),T(h[0]-12+sw*.3,h[1]+4,.7),T(h[0]-11+sw*.6,h[1]+13,1)],2.8,.5,P.g);
 s.ell(h[0]-1.4,h[1]-1.4,6,6.2,P.g);const f=[K.tan[1],K.tan[1],K.tan[2]];s.ell(h[0]+1,h[1]+.2,4.7,5.3,f);s.poly([[h[0]+.6,h[1]+2],[h[0]+5.8,h[1]+1],[h[0]+5,h[1]+6],[h[0]+1,h[1]+6.6]],f);s.px(h[0]+6,h[1]+2,K.tan[2]);
 {const x=Math.floor(h[0]+.5),y=Math.floor(h[1]+.5);for(let i=1;i<6;i++)for(let j=-2;j<2;j++)s.px(x+i,y+j,K.tan[i>4?2:1]);for(let i=2;i<6;i++)s.px(x+i,y-3,P.g[0]);for(let i=2;i<5;i++)s.px(x+i,y-1,INK);s.px(x+2,y,K.tan[0]);s.px(x+3,y,hex('#efe3da'));s.px(x+4,y,P.e[0])}
 /* short beard */s.poly([[h[0]-1,h[1]+3],[h[0]+1.4,h[1]+3.6],[h[0]+5.4,h[1]+3.4],[h[0]+5,h[1]+7],[h[0]+2,h[1]+8],[h[0]-.6,h[1]+6]],P.g);s.px(h[0]+4,h[1]+4,K.tan[0]);s.px(h[0]+5,h[1]+4,K.tan[0]);
 s.poly([[h[0]-6.4,h[1]+1],[h[0]-6,h[1]-5],[h[0]-2,h[1]-8.6],[h[0]+3.6,h[1]-8.4],[h[0]+6.4,h[1]-5],[h[0]+5,h[1]-3.4],[h[0]+2,h[1]-4],[h[0]-.6,h[1]-2],[h[0]-1.6,h[1]+3],[h[0]-4,h[1]+4]],P.g);for(const[a,c,d,e]of[[3,-7.4,-3,-4],[-2,-3,-3,3]])s.line(h[0]+a,h[1]+c,h[0]+d,h[1]+e,P.g[0]);s.cap(h[0]-7,h[1]-4.6,h[0]-8,h[1]-3,1.5,1.5,P.w);
 s.poly([[nk[0]-6,nk[1]+5],[nk[0]-6,nk[1]-2],[nk[0]-1,nk[1]+2],[nk[0]+4,nk[1]+1.6],[nk[0]+5,nk[1]+5]],P.k);s.line(nk[0]-6,nk[1]-2,nk[0]-1,nk[1]+2,P.w[1]);
 /* bow arm */
 s.cap(...sB,...eB.e,2.9,2.6,P.b);const n=o.bare?eB.h:o.arm?o.arm(s,eB.h,p.w,t,p.pull||0,p.arrow??0,1.5):greatbow(s,eB.h,p.w,t,p.pull||0,0,p.arrow);s.cap(...eB.e,...eB.h,2.9,2.2,P.k);seam(L3(eB.e,eB.h,.2),L3(eB.e,eB.h,.8));s.ell(...eB.h,2.2,2.2,P.b);s.poly([add(eB.e,-2,-1),add(eB.e,-2,-6),add(eB.e,2,-2),add(eB.e,1,2)],P.w);
 /* the big shoulder: black plates, bone spikes, fire between them */
 {const q=add(sB,1.4,.6);for(const[d,r,m]of[[7,3.7,P.b],[3.8,4.7,P.k],[0,5.4,P.k]]){s.ell(q[0]+d*.42,q[1]+d*.95,r,r*.72,m);s.line(q[0]+d*.42-r*.8,q[1]+d*.95+r*.42,q[0]+d*.42+r*.8,q[1]+d*.95+r*.42,P.e[d&&pu<.5?0:1])}for(const[x,y,a,l]of[[-2,-2.4,-172,7],[1.6,-3,166,8],[4.6,-1.4,140,7]])s.cap(q[0]+x,q[1]+y,...pt([q[0]+x,q[1]+y],a,l),1.7,.4,P.w)}
 /* its skull is his helm: he looks out from under the teeth */
 {const q=(x,y)=>[h[0]+x,h[1]+y],l=(...A)=>A.map(a=>q(...a));for(const[a,c,d,e,r,m]of[[[1,-8],[-4,-16],[-13,-19],[-20,-25],2.1,[P.b[1],P.b[1],P.k[1]]],[[-3,-7],[-10,-12],[-20,-11.4],[-27,-17],2.6,[P.k[0],P.k[1],P.k[2]]]]){const v=strand(s,[q(...a),q(...c),q(...d),q(...e)],r,.4,m);for(let i=5;i<v.length*.62;i+=5)s.line(v[i][0],v[i][1]-r*.7,v[i][0]+.8,v[i][1]+r*.7,P.b[0])}
  s.poly(l([-7,4],[-7.4,-2],[-4.6,-8],[1,-10.6],[6,-9.4],[10,-6.4],[16,-5],[18,-2.6],[16.6,-1],[10,-1.4],[5,-3],[1,-2.8],[-1.6,0],[-3,6]),P.w);s.poly(l([-7,4],[-5,1],[-2.4,2],[-3,8],[-5.6,8]),P.w);
  for(let i=0;i<5;i++)s.poly(l([7+i*2.1,-1.8+i*.12],[8.5+i*2.1,-1.7+i*.12],[7.6+i*2.1,1.8-(i%2)*1.2]),M(P.w[i%2?1:2]));s.line(...q(-1,-2),...q(5,-3),P.w[0]);s.line(...q(6,-2.4),...q(16,-1.6),P.w[0]);
  s.ell(...q(5,-5.8),2.3,1.8,M(P.b[0]));s.ell(...q(5.4,-5.6),1.2+pu*.5,1,M(P.e[1]));s.px(...q(5.4,-5.6),P.e[2]);s.ell(...q(15,-3.6),1,.7,M(P.b[0]));s.line(...q(8,-7),...q(12,-5),P.w[0]);s.line(...q(-4,-6),...q(-1,-4),P.w[0]);for(const[u,v]of[[0,-10],[3.4,-10],[-3,-8]])s.poly(l([u-1,v+1],[u-2.4,v-3],[u+1.4,v+.6]),P.w);
  /* smoke and sparks out of the nose */for(let i=0;i<7;i++){const k=(t*.55+i/7)%1;s.px(...q(17+k*5-w*k,-3-k*11+S(i*4+t*3)*1.6),P.e[k<.3?2:k<.65?1:0])}}
 /* the bare arm, burnt into scales that glow */
 const eF={e:add(sF,...p.el),h:L3(hF,n,p.pull||0)};s.ell(sF[0]-.2,sF[1]+.2,3.5,3.4,K.tan);s.cap(...sF,...eF.e,3,2.3,K.tan);for(const k of[.15,.4,.65]){const c=L3(sF,eF.e,k);s.px(...c,P.e[1]);s.px(c[0]+1,c[1]+1,P.e[0]);s.px(c[0]-1,c[1]+1,P.e[0])}
 s.cap(...eF.e,...eF.h,2.4,1.7,K.tan);s.cap(...L3(eF.e,eF.h,.36),...L3(eF.e,eF.h,.84),2.4,2.1,P.b);for(const k of[.4,.62,.84]){const c=L3(eF.e,eF.h,k),a=Math.atan2(eF.h[0]-eF.e[0],eF.h[1]-eF.e[1])/rad;s.line(...pt(c,a+90,2.2),...pt(c,a-90,2.2),P.w[1])}s.ell(...eF.h,1.9,1.9,K.tan);
 return{tip:Q(n,p.w)(54),h,ch,hip,hand:eB.h}}}

/* ================= Velella: Abyssal Empress ================= */
/* from so far down that she has to bring her own light */
{const P={k:R('#070a1c','#121a3c','#2a3f7c'),n:R('#0c1440','#1c2c70','#3f62bc'),c:R('#1c8ad0','#4fe0ff','#e4ffff'),m:R('#a01c8c','#ff5ac8','#ffd4f4'),s:R('#7884b8','#c6cdec','#eef2ff'),h:R('#0f1a48','#2a46a0','#6f9cf0'),g:R('#5a6fae','#b8c8f0','#ffffff')};glow([P.c[1],P.c[2],P.m[1],P.m[2]]);
SK.jelly=(s,p,t,o={})=>{const L=12.4,b=body(p,{leg:L,torso:14,t,neck:3.6,head:5.6}),{hip,ch,nk,hd:h,X,Y}=b,sw=S(t*1.7)*2.4,w=p.wind||0;
 const T=(x,y,k=1)=>[x-w*k,y-w*k*.4],sB=add(ch,-2,.4),sF=add(ch,2.4,.4),hF=add(ch,...p.hF),hB=add(ch,...p.hB),H=[h[0]-1.6,h[1]-8.4];
 /* the bell: tall and nearly black, light running along its ribs */
 const G=ghost(s,{rim:P.c[1],al:.84,behind:true}),pls=S(t*1.9)*.8,rx=20+pls,ry=19-pls,B=x=>x<0?-w*.35:0,E=[],rim=[];
 for(let i=0;i<=28;i++){const a=PI*(1+i/28),x=C(a)*rx*(1-.12*S(-S(a)*PI/2)**2);E.push([H[0]+x+B(x),H[1]+S(a)*ry])}
 for(let i=0;i<=36;i++){const k=1-i/36,x=lerp(-rx,rx,k);rim.push([H[0]+x+B(x),H[1]+1.4+Math.abs(S(k*PI*6))*3.4+S(k*PI)*1.6])}
 G.poly([...E,...rim],[P.k[0],P.k[1],P.n[0]]);G.ell(H[0]+1,H[1]-5,12,9,[P.k[1],P.n[0],P.n[1]]);
 [-.86,-.52,-.18,.18,.52,.86].forEach((k,i)=>{const c=curve([[H[0]+k*3,H[1]-ry+1],[H[0]+k*rx*.8,H[1]-ry*.6],[H[0]+k*rx*1.08+B(k),H[1]+2]],12);c.forEach((q,j)=>{const u=((j/c.length-t*.45+i*.17)%1+1)%1;if(u<.2||j%4===0)G.px(...q,u<.08?P.c[2]:u<.2?P.c[1]:P.n[2])})});
 /* a heart of magenta light */for(const[r,c]of[[5+pls,P.m[0]],[3.4+pls*.6,P.m[1]],[1.6,P.m[2]]])G.ell(H[0]-1,H[1]-6,r*1.3,r,M(c));for(const[u,l]of[[-5,7],[-1.6,9],[2,9],[5.4,7]])thread(G,[[H[0]-1+u*.4,H[1]-3],[H[0]+u,H[1]],[H[0]+u*1.3+S(t*2+u)*1.4,H[1]-5+l]],P.m[0]);
 for(const[x,y]of[[-13,-6],[-9,-12],[-3,-15],[5,-15],[11,-10],[15,-4],[-16,-1]])G.px(H[0]+x,H[1]+y,(S(t*3+x*2)>.2)?P.c[2]:P.c[0]);
 /* a crown of spines, each with a light on its tip */
 [[-15,-10,-128,8],[-9,-15.4,-152,11],[-1,-18,-178,14],[7,-16.4,158,11],[13.6,-11,134,8]].forEach(([x,y,a,l],i)=>{const q=[H[0]+x+B(x)*.6,H[1]+y+pls*.6+1],e=pt(q,a+S(t*1.6+i)*3,l);s.cap(...q,...e,1.7,.4,P.n);s.ell(...e,1.4,1.4,i%2?P.c:P.m);s.px(...e,WHITE)});
 /* the lure, on a long stalk behind her, where her weapon never covers it */
 {const e=[H[0]-31+S(t*1.4)*2-w*.5,H[1]-9+S(t*2.1)*2.4],c=curve([[H[0]-4,H[1]-17],[H[0]-14,H[1]-29],[H[0]-27-w*.3,H[1]-25],e],10);for(let i=0;i+1<c.length;i++)s.line(...c[i],...c[i+1],P.n[i%5?1:2]);const r=2.6+.4*S(t*4);s.ell(...e,r+1,r+1,M(P.c[0]));s.ell(...e,r,r,M(P.c[1]));s.ell(...e,r*.5,r*.5,M(P.c[2]));for(let i=0;i<8;i++){const a=i*.785+t*.5;s.px(e[0]+C(a)*(r+3.4),e[1]+S(a)*(r+3.4),P.c[i%2?1:0])}}
 /* strands with lights travelling down, and two long arms */
 for(let i=0;i<9;i++){const x=-19+i*3,l=[38,52,44,56,41,50,36,42,28][i],A=[];for(let j=0;j<=5;j++){const k=j/5;A.push(T(H[0]+x-k*8+S(t*1.6+i*1.3-k*4.6)*(1+k*4.4),Math.min(GY-1,H[1]+3+l*k),k*1.3))}const m=i%3===1?P.m:P.c;thread(s,A,k=>{const u=((k-t*.5+i*.21)%.5+.5)%.5;return u<.05?m[2]:u<.12?m[1]:P.n[k>.7?2:1]});if(A[5][1]<GY-1)s.ell(...A[5],1.1,1.1,m)}
 for(const[x,l,r]of[[-14,45,3.4],[-8,40,3]]){const A=[];for(let j=0;j<=5;j++){const k=j/5;A.push(T(H[0]+x-k*10+S(t*1.4+x-k*3.6)*(1.4+k*3),H[1]+4+l*k,k*1.3))}const c=curve(A,12);for(let i=0;i<c.length-1;i++){const k=i/c.length,q=r*(1-k*.8)+S(i*.95)*1.2*(1-k*.5);G.line(c[i][0]-q,c[i][1],c[i][0]+q,c[i][1]+.5,P.n[1]);G.px(c[i][0]-q,c[i][1],P.c[1]);G.px(c[i][0]+q,c[i][1],P.c[1]);if(i%3===0)G.px(...c[i],P.m[1])}}
 const eB=ik(sB,hB,8.2,8.2,p.bB||1),armB=()=>{s.cap(...sB,...eB.e,2.2,1.9,P.s);s.cap(...eB.e,...eB.h,2,1.6,P.k);s.line(...add(L3(eB.e,eB.h,.3),-1.6,0),...add(L3(eB.e,eB.h,.3),1.6,0),P.c[1]);s.ell(...eB.h,1.7,1.7,P.s)};if(!p.two)armB();
 const g=legs(s,b,p,L,(A,n,e)=>{s.cap(...A,...n,2.8,2.1,P.s);s.cap(...n,...e,2.1,1.2,P.s);s.cap(...L3(n,e,.2),...e,2.1,1.4,P.k);for(const u of[.3,.55,.8])s.px(...L3(n,e,u),P.c[1]);s.cap(e[0],e[1]+.6,e[0]+3.6,e[1]+1.4,1.3,.8,P.k)});g.B();g.F();
 /* a gown like deep water, long behind, lit at the edges */
 const tier=(y0,y1,a,bk,m,f)=>{const n=9,A=[];for(let i=0;i<=n;i++){const k=i/n,x=lerp(bk,a,k);A.push([X+x-(1-k)*w*.9+S(t*2+i*1.3)*.7,Math.min(GY,Y+y1+(i%2?3:0)-k*k*7-(1-k)*w*.35)])}s.poly([[X+3,Y+y0],[X-3.6,Y+y0],...A],m);for(let i=0;i<n;i++)s.line(...A[i],...A[i+1],f[1]);for(let i=1;i<n;i+=2){s.px(...A[i],f[2]);s.line(X-1+i*.4,Y+y0+3,A[i][0],A[i][1]-2,m[0])}return A};
 tier(1,23.4,7,-23,P.k,P.m);{const A=tier(0,18,7.4,-16,P.n,P.c);for(let i=0;i<8;i++){const q=L3([X,Y+3],A[i],.35+(i*.37%1)*.5);s.px(...q,S(t*2.4+i*2)>0?P.c[2]:P.c[0])}}tier(-2,9,6.8,-10,P.k,P.c);
 const wa=L3(hip,ch,.36);s.cap(X,Y-1,...wa,3.6,2.7,P.k);s.cap(...wa,...ch,2.7,3.7,P.k);s.ell(ch[0]+1.6,ch[1]+3.2,3.2,2.7,[P.k[1],P.k[1],P.k[2]]);s.cap(ch[0]-2,ch[1]-1.6,ch[0]+3,ch[1]-1.6,1.7,1.5,P.s);s.line(ch[0]-3,ch[1]+1,ch[0]+4,ch[1]+1,P.c[1]);s.line(ch[0]+2,ch[1]+6,X+2,Y-3,P.c[0]);s.cap(X-3,Y-2.4,X+3.4,Y-2.4,1.1,1.1,P.n);s.ell(X+2,Y-2.4,1.5,1.5,P.m);s.ell(ch[0]+3,ch[1]+1.6,1.6,1.6,P.m);
 s.cap(...ch,...nk,1.6,1.5,P.s);s.line(nk[0]-2,nk[1]+1,nk[0]+2,nk[1]+1,P.c[1]);
 /* a high collar like fins */for(const[u,v,l]of[[-3.6,-1,9],[-1.8,-2,7]])s.poly([[ch[0]+u+1.6,ch[1]+1],[ch[0]+u-3.4,ch[1]-l],[ch[0]+u-2.4,ch[1]+1]],P.n);s.line(ch[0]-7,ch[1]-9,ch[0]-6,ch[1]+1,P.c[1]);
 for(const[x,l,r]of[[-8,34,3.1],[-4.4,28,2.9]]){const c=strand(s,[[h[0]-3,h[1]-2],T(h[0]+x+.6,h[1]+6,.2),T(h[0]+x+2+sw*.3,h[1]+l*.55,.5),T(h[0]+x-3+sw*.6,h[1]+l*.8,.8),T(h[0]+x-4+sw*.8,h[1]+l,1)],r,.6,P.h,2.2);for(let i=Math.floor(c.length*.72);i<c.length;i++){const k=(i/c.length-.72)/.28;s.ell(...c[i],lerp(1.9,.6,k),lerp(1.9,.6,k),k>.5?M(P.c[1]):P.h)}for(let i=5;i<c.length*.7;i+=9)s.px(...c[i],P.c[2])}
 s.ell(h[0]-1.4,h[1]-1,5.3,5.6,P.h);face(s,h,P.s,P.c[1],{lip:P.m[0]});/* no lights on the cheek and only one lit pixel in the eye: more reads as a tear */s.px(h[0]+3,h[1]+2,P.s[1]);
 s.poly([[h[0]-5.6,h[1]],[h[0]-4,h[1]-6],[h[0],h[1]-7.4],[h[0]+4.6,h[1]-5.6],[h[0]+6,h[1]-1.6],[h[0]+4.4,h[1]-2.4],[h[0]+2.6,h[1]-1.6],[h[0]+1,h[1]-2.6],[h[0]-.4,h[1]+1],[h[0]-.6,h[1]+7],[h[0]-3,h[1]+5]],P.h);s.line(h[0]-2,h[1]-6,h[0]+3,h[1]-5,P.h[2]);s.px(h[0]+3,h[1]-4,P.m[1]);s.px(h[0]+3,h[1]-5,P.m[2]);
 const eF=ik(sF,hF,8.2,8.2,p.bF||1),tip=(o.arm||siphon)(s,p.grip?add(ch,...p.grip):eF.h,p.w,t,o.fill??.55,0);if(p.two)armB();
 s.cap(...sF,...eF.e,2.3,1.9,P.s);s.cap(...eF.e,...eF.h,2.1,1.7,P.k);for(const u of[.25,.6])s.line(...add(L3(eF.e,eF.h,u),-1.6,-1),...add(L3(eF.e,eF.h,u),1.6,1),P.c[1]);s.ell(...eF.h,1.7,1.7,P.s);s.cap(...sF,...L3(sF,eF.e,.5),2.9,3.3,P.n);s.line(...add(L3(sF,eF.e,.6),-3,1),...add(L3(sF,eF.e,.6),3,1),P.c[1]);
 /* the rim comes last: scalloped, lit, with small hooks */
 for(let i=0;i<36;i++){s.line(...rim[i],...rim[i+1],P.c[1]);s.line(...add(rim[i],0,-1),...add(rim[i+1],0,-1),P.n[2])}for(let i=0;i<=36;i+=6){const q=rim[i];s.ell(q[0],q[1]+1.2,1.2,1.2,i%12?P.m:P.c);if(i>3&&i!==18&&i!==24)s.line(q[0],q[1]+2,q[0]+S(t*2+i)*.8,q[1]+6,P.c[0])}
 return{tip,h,ch,hip,hand:eF.h}}}
N.skins=SK})();
