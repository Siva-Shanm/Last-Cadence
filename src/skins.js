/* ---------- skins: looks only, one per hero, out of a Mirror. They take the same bones, poses and weapons as the heroes' own drawings ---------- */
const SKIN=(()=>{
const SK={};
const glow=(...a)=>{for(const m of a)for(const c of m)EM.add(c)};
const step2=(p,L,K=L)=>Math.max(Math.cos(p.lF*.01745)*L+Math.cos(p.kF*.01745)*K,Math.cos(p.lB*.01745)*L+Math.cos(p.kB*.01745)*K);
const F=c=>[c,c,c];
const gold=R('#8a5424','#e0a444','#ffeaa8');

/* ---------- Vesper: Winter Ronin ---------- */
{const K={w:R('#8593bb','#dfe6f5','#ffffff'),n:R('#121830','#25315a','#4c639c'),r:R('#7a1226','#cf2a3e','#ff7a74'),s:R('#6e4c2c','#c0904e','#f4d794'),h:R('#100e1a','#2a2542','#5f5788')};
SK.vesper=(s,p,t)=>{const hip=[60,88-step2(p,10,11)],ch=pt(hip,180-p.lean,13+Math.sin(t*2.6)*.6),nk=pt(ch,180-p.lean,3),hd=pt(nk,180-p.lean-p.hd,5),sw=Math.sin(t*3)*2,X=hip[0],Y=hip[1];
 /* long tail of hair, tied in red */const tie=[hd[0]-4,hd[1]-1];ribbon(s,tie,-70,-28,27,2.9,.6,K.h,t,16);ribbon(s,tie,-92,-58,15,1,.6,K.r,t+1,24);
 const eB=pt(ch,p.aB,7),hB=pt(eB,p.eB,7);s.cap(...ch,...eB,2.8,3.2,K.w);s.poly([pt(eB,p.eB+90,3),pt(hB,p.eB+90,3),[hB[0]-3+sw*.4,hB[1]+7],[eB[0]-5,eB[1]+7]],K.w);s.ell(...hB,1.6,1.6,C.skin);
 /* wide pleated trousers, sandals */const leg=(a,k,m)=>{const n=pt(hip,a,10),f=pt(n,k,10);s.cap(...n,...f,1.8,1.5,K.h);s.cap(f[0]-1,f[1]+1,f[0]+4,f[1]+1.2,1,1,K.s);const e=pt(n,k,7);s.poly([[X-3.4,Y-2],[X+3.6,Y-2],[n[0]+4.6,n[1]],[e[0]+5.4,e[1]],[e[0]-5,e[1]+.6],[n[0]-4.6,n[1]]],m);s.line(X,Y,...e,K.n[0])};
 leg(p.lB,p.kB,K.n);
 /* the coat, thrown back by the wind */s.poly([[ch[0]-2,ch[1]-3],[ch[0]-8,ch[1]+4],[X-13+sw*.6,Y+4],[X-24+sw*1.2,Y+9],[X-17+sw,Y+12],[X-19+sw*1.2,Y+17],[X-7+sw*.4,Y+12],[X-1,Y]],K.w);s.poly([[X-17+sw,Y+12],[X-19+sw*1.2,Y+17],[X-7+sw*.4,Y+12],[X-6+sw*.4,Y+9]],K.r);s.line(ch[0]-6,ch[1]+6,X-12+sw*.7,Y+8,K.w[0]);
 leg(p.lF,p.kF,K.n);
 s.cap(...hip,...ch,3.8,4.8,K.w);s.poly([[ch[0]+1,ch[1]-4],[ch[0]+4,ch[1]-2],[X+2,Y-3],[X-1,Y-3]],K.n);s.line(ch[0]+1,ch[1]-4,X+3,Y-4,K.w[0]);s.cap(X-3.6,Y-2,X+3.6,Y-2,1.7,1.7,K.r);s.line(X-3,Y-2,X+3,Y-2,gold[1]);s.poly([[X-2,Y],[X-5+sw*.4,Y+8],[X-2+sw*.4,Y+9],[X,Y]],K.r);
 s.cap(...ch,...nk,2,2,C.skin);s.cap(nk[0]-3,nk[1]+1.6,nk[0]+3,nk[1]+1.6,1.9,1.6,K.r);ribbon(s,[nk[0]-3,nk[1]+2],-78,-60,13,1.8,1,K.r,t+.4,20);
 /* face in the shade of the hat */s.ell(hd[0]+.6,hd[1],4,4.6,C.skin);s.ell(hd[0]-1.6,hd[1]-.4,4.2,4.4,K.h);s.cap(hd[0]+1,hd[1]-2,hd[0]+.4,hd[1]+4,1,.6,K.h);for(let i=-1;i<5;i++)s.px(hd[0]+i,hd[1]-1,C.skin[0]);s.px(hd[0]+3,hd[1]+1,K.r[1]);s.px(hd[0]+3,hd[1]+2,INK);
 const T=(u,v)=>pt([hd[0]+.6+u*Math.cos(p.lean*.0087),hd[1]-2+u*Math.sin(p.lean*.0087)],180,v);s.poly([T(-13,-1),T(-6,3.4),T(0,8.4),T(6,3.4),T(13,-1),T(6,-.4),T(-6,-.4)],K.s);for(const u of[-7,-2.4,2.4,7])s.line(...T(0,8),...T(u*1.4,-.4),K.s[0]);s.line(...T(-12,-1),...T(12,-1),K.s[0]);s.line(...T(-3.4,5.6),...T(3.4,5.6),K.r[1]);
 s.line(hd[0]+4,hd[1]+2,hd[0]+3+sw*.3,hd[1]+8,K.r[1]);
 const eF=pt(ch,p.aF,7),hF=pt(eF,p.eF,7),tip=pt(hF,p.w,25);WEAP.vesper[wk('vesper')](s,hF,p.w,t);s.cap(...ch,...eF,3,3.2,K.w);s.poly([pt(eF,p.eF+90,3),pt(hF,p.eF+90,2.6),[hF[0]-1+sw*.5,hF[1]+8],[eF[0]-4+sw*.3,eF[1]+9],pt(eF,p.eF-90,3)],K.w);s.line(hF[0]-1+sw*.5,hF[1]+8,eF[0]-4+sw*.3,eF[1]+9,K.r[1]);s.cap(...eF,...hF,2.6,2,K.w);s.ell(...hF,1.7,1.7,C.skin);
 for(let i=0;i<5;i++){const k=(t*.25+i*.2)%1;s.px(X-24+i*12+Math.sin(t+i*2)*4,Y-34+k*52,K.w[2])}return{hand:hF,tip}}}

/* ---------- Bastion: Silver Oath ---------- */
{const K={p:R('#46557a','#9eb1d8','#f4f9ff'),d:R('#20283e','#3c4a6c','#6c80ac'),b:R('#111c48','#2947a0','#6f94f0'),f:R('#a9a3b8','#ece7ee','#ffffff'),v:R('#39c8ff','#a4efff','#ffffff')};glow(K.v);
SK.bastion=(s,p,t)=>{const hip=[60,88-step2(p,10,11)],ch=pt(hip,180-p.lean,16+Math.sin(t*1.8)*.7),hd=pt(ch,180-p.lean-p.hd,11),sw=Math.sin(t*2)*2,X=hip[0],Y=hip[1];
 /* cape */s.poly([[ch[0]-2,ch[1]-6],[ch[0]-13,ch[1]+2],[X-17+sw*.5,Y+4],[X-25+sw,Y+17],[X-18+sw,Y+16],[X-13+sw*.7,Y+20],[X-7+sw*.4,Y+16],[X+1,Y+2]],K.b);s.line(ch[0]-8,ch[1]+4,X-17+sw*.8,Y+15,K.b[0]);s.line(ch[0]-5,ch[1]+6,X-10+sw*.5,Y+16,K.b[0]);s.line(X-25+sw,Y+17,X-18+sw,Y+16,gold[1]);s.line(X-18+sw,Y+16,X-13+sw*.7,Y+20,gold[1]);s.line(X-13+sw*.7,Y+20,X-7+sw*.4,Y+16,gold[1]);
 const eB=pt(ch,p.aB,9),hB=pt(eB,p.eB,8);s.cap(ch[0]-5,ch[1]+1,...eB,4,3.6,K.d);s.cap(...eB,...hB,3.8,3.4,K.p);s.ell(...hB,3,3,K.d);
 const leg=(a,k,m)=>{const n=pt(hip,a,10),f=pt(n,k,9);s.cap(...hip,...n,4.6,4,K.d);s.cap(...n,...f,4,3.5,m);s.ell(n[0]+.6,n[1],3.4,3,K.p);s.px(n[0]+1,n[1],gold[2]);s.poly([[f[0]-3,f[1]-2],[f[0]+3,f[1]-2],[f[0]+8,f[1]+3],[f[0]-3,f[1]+3]],m);s.line(...pt(pt(n,k,4),k+90,3.4),...pt(pt(n,k,4),k-90,3.4),gold[1])};leg(p.lB,p.kB,K.d);leg(p.lF,p.kF,K.p);
 s.cap(...hip,...ch,6.6,9,K.p);s.poly([[ch[0]-1,ch[1]-5],[ch[0]+7,ch[1]-4],[ch[0]+7,ch[1]+4],[X+4,Y-3],[X-1,Y-3]],K.b);
 /* crest on the chest */s.line(ch[0]+3,ch[1]-3,ch[0]+2.4,ch[1]+7,gold[1],1);s.line(ch[0]+3+1,ch[1]-3,ch[0]+3.4,ch[1]+7,gold[2]);s.line(ch[0],ch[1],ch[0]+6,ch[1],gold[1]);s.ell(ch[0]+3,ch[1],1.5,1.5,K.v);
 s.cap(X-6,Y-1,X+6,Y-1,2,2,gold);s.poly([[X-3,Y+1],[X+5,Y+1],[X+6+sw*.4,Y+13],[X+1+sw*.3,Y+17],[X-4+sw*.3,Y+13]],K.b);s.line(X+1,Y+2,X+1+sw*.3,Y+15,gold[1]);for(const u of[-6,6])s.cap(X+u,Y+1,X+u*1.2,Y+6,2.6,2,K.p);
 /* fur, shoulder plates */for(let i=0;i<8;i++)s.ell(ch[0]-10+i*2.7,ch[1]-5+Math.sin(i*2.3)*1,2.8,2.8,K.f);for(const[o,r]of[[4.4,3.6],[2,4.6],[-.6,5.2]])s.ell(ch[0]-9-o*.3,ch[1]-1+o,r,r*.72,K.p);s.line(ch[0]-13,ch[1]+1,ch[0]-6,ch[1]+1,gold[1]);
 /* great helm: swept gold horns, a cross of light, a thin crest */const h=[hd[0]+1,hd[1]-2];
 const horn=(x,y,a,l,r,m,b)=>{let q=[x,y];for(let i=0;i<l;i++){const k=i/l;s.ell(...q,r*(1-k*.85),r*(1-k*.85),m);q=pt(q,a+k*b,1.1)}};horn(h[0]+4,h[1]-4,118,15,2.3,[gold[0],gold[0],gold[1]],92);
 s.poly([[h[0]-6,h[1]-3],[h[0]-3,h[1]-8],[h[0]+3,h[1]-8],[h[0]+7,h[1]-3],[h[0]+7,h[1]+4],[h[0]+4,h[1]+8],[h[0]-4,h[1]+7],[h[0]-6,h[1]+3]],K.p);s.poly([[h[0]-6,h[1]-3],[h[0]-3,h[1]-8],[h[0]-1,h[1]-8],[h[0]-2,h[1]+7],[h[0]-4,h[1]+7],[h[0]-6,h[1]+3]],K.d);
 s.line(h[0]-6,h[1]-3,h[0]+7,h[1]-3,gold[1]);s.line(h[0]+3,h[1]-8,h[0]+3,h[1]-3,gold[1]);s.poly([[h[0],h[1]-1],[h[0]+7,h[1]-1],[h[0]+7,h[1]+1],[h[0],h[1]+1]],F(K.d[0]));s.line(h[0]+3,h[1]-1,h[0]+3,h[1]+6,K.d[0]);s.line(h[0]+1,h[1],h[0]+6,h[1],K.v[1]);s.px(h[0]+3,h[1],K.v[2]);s.px(h[0]+4,h[1],K.v[2]);for(const u of[1,5])s.px(h[0]+u,h[1]+4,K.d[0]);
 horn(h[0]-3,h[1]-3,-104,18,2.8,gold,-100);
 const eF=pt([ch[0]+4,ch[1]],p.aF,9),hF=pt(eF,p.eF,10),kn=pt(hF,p.eF,4);s.cap(ch[0]+4,ch[1],...eF,4.4,4.6,K.p);for(const[o,r]of[[3.6,4],[1,5],[-1.6,5.6]])s.ell(ch[0]+4.6,ch[1]+.4+o,r,r*.66,o<0?K.p:[K.d[1],K.p[0],K.p[1]]);s.line(ch[0]+1,ch[1]+1,ch[0]+9,ch[1]+1,gold[1]);WEAP.bastion[wk('bastion')](s,eF,hF,p.eF,t);return{hand:hF,tip:kn}}}

/* ---------- Hex: Astral Court ---------- */
{const K={n:R('#0e0b2c','#251d63','#5a48bd'),v:R('#2f1458','#7434a4','#d66fd8'),h:R('#4a1c74','#b04cc0','#ffa6d8'),st:R('#ffe08a','#fff4c4','#ffffff'),w:R('#8f86c4','#d9d2f6','#ffffff'),pl:R('#c2502c','#ff9a52','#ffe0a0'),pb:R('#1c6a94','#4cc4e0','#c8fbff')};glow([K.st[1],K.st[2]]);
SK.hex=(s,p,t)=>{const dn=p.hd>20?9:0,hip=[60,63+Math.sin(t*2)*2+dn],ch=pt(hip,180-p.lean,13),hd=pt(ch,180-p.lean-p.hd,8),sw=Math.sin(t*2.4)*3,X=hip[0],Y=hip[1];
 /* three small worlds instead of crystals */const orb=i=>{const a=t*1.5+i*2.094,x=X+Math.cos(a)*22,y=Y-6+Math.sin(a)*7,m=[K.pl,K.pb,K.w][i];if(i===0){s.line(x-5.5,y+1.6,x+5.5,y-1.6,K.st[0])}s.ell(x,y,[2.7,3.1,2.2][i],[2.7,3.1,2.2][i],m);if(i===0){s.line(x-5,y+2,x-2,y+1.4,K.st[1]);s.line(x-1,y+1,x+3,y-.2,K.st[1])}},z=i=>Math.sin(t*1.5+i*2.094);for(let i=0;i<3;i++)if(z(i)<0)orb(i);
 /* a crescent behind the head */for(let i=0;i<=34;i++){const g=(-205+i*6.6)*.01745,w=2.1*Math.sin(i/34*3.14)+.35;s.ell(hd[0]-2+Math.cos(g)*12,hd[1]-3+Math.sin(g)*12,w,w,gold)}
 /* hair like a night sky */const hp=(u,v)=>[hd[0]-3+u,hd[1]+v],W2=i=>Math.sin(t*2.2-i*.9)*1.8;s.poly([hp(0,-6),hp(-9,-5+W2(1)),hp(-19,1+W2(2)),hp(-30,6+W2(3)),hp(-24,9+W2(3)),hp(-31,17+W2(4)),hp(-22,17+W2(3)),hp(-24,27+W2(4)),hp(-14,22+W2(2)),hp(-11,31+W2(3)),hp(-5,18+W2(1)),hp(1,6)],K.v);[[-88,-58,30,2.2],[-70,-38,31,2.4],[-52,-20,30,2.2]].forEach(([a,b,l,r],i)=>ribbon(s,[hd[0]-4,hd[1]-2+i*1.4],a,b,l,r,.5,K.h,t+i*.4,9));for(let i=0;i<9;i++){const a=(-86+i*7)*.01745,l=9+i*2.6;if(Math.sin(t*3+i*2)>-.3)s.px(hd[0]-3+Math.sin(a)*l,hd[1]+Math.cos(a)*l+i,K.st[2])}
 const eB=pt(ch,p.aB,7),hB=pt(eB,p.eB,7);s.cap(...ch,...eB,2,2.2,K.n);s.poly([pt(eB,p.eB+90,2.4),pt(hB,p.eB+90,4.4),pt(hB,p.eB-90,4.4),pt(eB,p.eB-90,2.4)],K.v);s.ell(...hB,1.6,1.6,C.skin);
 /* gown: a cone of layers, pale lining, starfield */s.poly([[X-3,Y-3],[X+3,Y-3],[X+11+sw*.3,Y+13],[X+5+sw*.4,Y+18],[X-2+sw*.6,Y+24-dn],[X-9+sw*.8,Y+18],[X-17+sw,Y+18],[X-9,Y+5]],K.w);s.poly([[X-4,Y-3],[X+4,Y-3],[X+10+sw*.3,Y+10],[X+3+sw*.3,Y+14],[X-3+sw*.5,Y+20-dn],[X-8+sw*.7,Y+13],[X-15+sw,Y+14],[X-8,Y+4]],K.n);
 for(const[x,y]of[[-7,9],[-2,5],[3,8],[-4,14],[6,10],[0,11],[-10,12]])s.px(X+x+sw*.4,Y+y,Math.sin(t*4+x*3)>0?K.st[2]:K.st[0]);s.line(X+4,Y-2,X+10+sw*.3,Y+10,gold[1]);s.line(X+10+sw*.3,Y+10,X+3+sw*.3,Y+14,gold[1]);s.line(X+3+sw*.3,Y+14,X-3+sw*.5,Y+20-dn,gold[1]);
 s.cap(...hip,...ch,3,4,K.n);s.poly([[ch[0],ch[1]-3],[ch[0]+4,ch[1]-2],[X+2,Y-4],[X,Y-4]],K.w);s.cap(X-3,Y-3,X+3,Y-3,1.2,1.2,gold);s.cap(ch[0]-4,ch[1]-2,ch[0]+4,ch[1]-2,1.8,1.8,K.v);s.ell(ch[0]+2,ch[1]-1,1.4,1.4,K.st);
 s.cap(...ch,...pt(ch,180-p.lean,4),1.5,1.5,C.skin);s.ell(hd[0]-1.4,hd[1]-1,5.4,5.6,K.h);face1(s,hd,K.h[1],C.skin);s.poly([[hd[0]-5,hd[1]-2],[hd[0]-2,hd[1]-7],[hd[0]+3,hd[1]-7],[hd[0]+6,hd[1]-3],[hd[0]+5,hd[1]],[hd[0]+3,hd[1]-2],[hd[0]+1,hd[1]-1],[hd[0]-.6,hd[1]+3],[hd[0]-1,hd[1]+8],[hd[0]-4,hd[1]+4]],K.h);s.line(hd[0]-1,hd[1]-6,hd[0]+3,hd[1]-5,K.h[2]);
 /* star circlet */s.line(hd[0]-3,hd[1]-5,hd[0]+5,hd[1]-3,gold[1]);const c=[hd[0]+3,hd[1]-6];s.poly([[c[0],c[1]-4],[c[0]+1.4,c[1]-1],[c[0]+3.6,c[1]],[c[0]+1,c[1]+1.4],[c[0],c[1]+3],[c[0]-1.4,c[1]+1],[c[0]-3.4,c[1]],[c[0]-1.4,c[1]-1]],K.st);
 const eF=pt(ch,p.aF,7),hF=pt(eF,p.eF,7),tip=pt(hF,p.w,13);WEAP.hex[wk('hex')](s,hF,p.w,t);s.cap(...ch,...eF,2,2.2,K.n);s.poly([pt(eF,p.eF+90,2.2),pt(pt(hF,p.eF,-1),p.eF+90,4.6),pt(pt(hF,p.eF,-1),p.eF-90,4.6),pt(eF,p.eF-90,2.2)],K.v);s.line(...pt(pt(hF,p.eF,-1),p.eF+90,4.6),...pt(pt(hF,p.eF,-1),p.eF-90,4.6),gold[1]);s.ell(...hF,1.7,1.7,C.skin);
 for(let i=0;i<3;i++)if(z(i)>=0)orb(i);return{hand:hF,tip}}}

/* ---------- Tallow: Candle King ---------- */
{const K={v:R('#5a0c1e','#a81f34','#e85a58'),f:R('#b8a898','#f4ead8','#ffffff'),n:R('#2a1420','#4a2436','#7a4450'),w:R('#c9a68c','#f3e4c8','#fffaf0'),g:R('#8a5424','#e6aa42','#ffeaa8')};
SK.tallow=(s,p,t)=>{const L=7,hip=[60,88-step2(p,L)],ch=pt(hip,180-p.lean,11+Math.sin(t*1.7)*.6),hd=pt(ch,180-p.lean-p.hd,9),sw=Math.sin(t*2)*1.5,X=hip[0],Y=hip[1],h=hd;
 const candle=(x,y,l,k,r=1.6)=>{s.cap(x,y,x,y-l,r,r*.85,K.w);s.px(x-r,y-l+2,K.w[2]);s.px(x-r,y-l+3,K.w[1]);const f=Math.sin(t*9+k*2.3)>0?1:-1;y-=l+1;s.px(x,y-1,C.hot[1]);s.px(x+1,y-1,C.hot[0]);s.px(x,y-2,C.hot[2]);s.px(x+f,y-2,C.hot[1]);s.px(x,y-3,C.hot[2]);s.px(x,y-4,C.hot[1])};
 /* train of the mantle on the floor behind */s.poly([[ch[0]-6,ch[1]],[X-13,Y+1],[X-23+sw,Y+11],[X-27+sw,Y+14],[X-8,Y+14],[X,Y+4]],K.v);s.cap(X-26+sw,Y+13,X-9,Y+13,1.7,1.7,K.f);for(const u of[-23,-18,-13])s.px(X+u+sw*.6,Y+13,INK);
 const eB=pt(ch,p.aB,7),hB=pt(eB,p.eB,6);s.cap(...ch,...eB,3.8,4,K.v);s.cap(...eB,...hB,4,4,K.v);s.cap(...pt(hB,p.eB+90,3),...pt(hB,p.eB-90,3),1.6,1.6,K.f);s.ell(...pt(hB,p.eB,2),2,2,C.skin);
 const leg=(a,k)=>{const n=pt(hip,a,L),f=pt(n,k,L);s.cap(...hip,...n,4,3.4,K.n);s.cap(...n,...f,3.2,2.8,K.n);s.cap(f[0],f[1]+.5,f[0]+4,f[1]+1,2.2,1.8,K.g);s.cap(f[0]+4,f[1],f[0]+6,f[1]-2,1.1,.6,K.g)};leg(p.lB,p.kB);leg(p.lF,p.kF);
 /* round body: cream tunic under a heavy mantle */s.cap(...hip,...ch,10.4,8.4,K.v);s.poly([[ch[0]+1,ch[1]],[ch[0]+7,ch[1]+1],[X+11+sw*.3,Y+8],[X+3,Y+10],[X-1,Y+8]],K.w);s.line(ch[0]+5,ch[1]+4,X+6,Y+8,K.g[1]);for(let i=0;i<3;i++)s.ell(ch[0]+4.6+i*.6,ch[1]+6+i*4,1.1,1.1,K.g);
 s.poly([[ch[0]-7,ch[1]],[ch[0]+1,ch[1]],[X-1,Y+2],[X+1+sw*.3,Y+10],[X-9+sw*.6,Y+11],[X-13+sw*.5,Y+7]],K.v);s.cap(ch[0]+1,ch[1]+2,X+.6,Y+9,1.5,1.7,K.f);for(const k of[.2,.5,.8])s.px(lerp(ch[0]+1,X+.6,k),lerp(ch[1]+2,Y+9,k),INK);s.line(ch[0]-5,ch[1]+5,X-9+sw*.4,Y+8,K.v[0]);
 s.cap(X+1,Y-1,X+10,Y-1,1.5,1.5,K.g);s.ell(X+6,Y-1,2.2,2.2,K.g);s.px(X+6,Y-1,C.hot[1]);
 /* fur collar, chain */for(let i=0;i<8;i++)s.ell(ch[0]-9+i*2.5,ch[1]-1.6+Math.sin(i*.45)*2.4,2.9,2.7,K.f);for(const[u,v]of[[-7,0],[-2,2],[3,2],[7,0]])s.px(ch[0]+u,ch[1]+v-1,INK);
 /* candles still grow out of the shoulders */candle(ch[0]-9,ch[1]-3,6,0);candle(ch[0]-13,ch[1],3,1);
 /* head: the same round glasses, a beard like melted wax */s.ell(h[0]-1,h[1],6.6,6.4,K.w);s.ell(h[0]+2,h[1]+.6,4.6,5,C.skin);
 s.poly([[h[0]-4,h[1]+2],[h[0]+1,h[1]+3],[h[0]+7,h[1]+3],[h[0]+7.4,h[1]+7],[h[0]+6+sw*.2,h[1]+13],[h[0]+4.4,h[1]+9],[h[0]+3+sw*.3,h[1]+16],[h[0]+1,h[1]+10],[h[0]-1+sw*.2,h[1]+13],[h[0]-3,h[1]+8]],K.w);s.line(h[0]+3,h[1]+3,h[0]+7,h[1]+4,K.w[2]);s.line(h[0]+1,h[1]+6,h[0]+2,h[1]+10,K.w[0]);s.ell(h[0]+7,h[1]+2,1.5,1.3,C.skin);
 s.ell(h[0]+4,h[1],2,2,C.brass);s.px(h[0]+4,h[1],WHITE);s.px(h[0]+5,h[1],INK);s.line(h[0]-1,h[1],h[0]+2,h[1],C.brass[0]);s.cap(h[0]+2,h[1]-3,h[0]+6,h[1]-3,.9,.7,K.w);
 /* the crown is gold, its points are lit candles */const B=h[1]-5;for(const[u,l,k]of[[-6,5,2],[-3,8,3],[1,10,4],[5,7,5],[8,4.6,6]])candle(h[0]+u,B-1,l,k,1.5);s.poly([[h[0]-8,B-3],[h[0]-5,B-1],[h[0]-3,B-4],[h[0]-1,B-1],[h[0]+1,B-5],[h[0]+3,B-1],[h[0]+6,B-4],[h[0]+7,B-1],[h[0]+9.6,B-3],[h[0]+8,B+2],[h[0]-6.6,B+2]],K.g);s.line(h[0]-6,B+1,h[0]+8,B+1,K.g[0]);s.ell(h[0]+2,B,1.4,1.4,C.hot);s.px(h[0]-3,B,K.v[2]);s.px(h[0]+6,B,K.v[2]);
 const eF=pt(ch,p.aF,7),hF=pt(eF,p.eF,6),w=p.w+Math.sin(t*2.2)*9,tip=WEAP.tallow[wk('tallow')](s,hF,w,t);s.cap(...ch,...eF,3.8,4,K.v);s.cap(...eF,...hF,4,4.2,K.v);s.cap(...pt(hF,p.eF+90,3.2),...pt(hF,p.eF-90,3.2),1.7,1.7,K.f);s.ell(...pt(hF,p.eF,1.6),2.1,2.1,C.skin);return{hand:hF,tip}}}

/* ---------- Fathom: Blacktide Captain ---------- */
{const K={c:R('#0b161c','#173039','#3b6c74'),l:R('#7a1426','#dc3f48','#ff9c86'),w:R('#9a94ac','#ece6ea','#ffffff'),b:R('#17100f','#3a2622','#7a5442')};
SK.fathom=(s,p,t,m={})=>{const hip=[60,88-drops(p,11)],ch=pt(hip,180-p.lean,14+Math.sin(t*2)*.5),nk=pt(ch,180-p.lean,3),hd=pt(nk,180-p.lean-p.hd,5.5),sw=Math.sin(t*2.6)*2,X=hip[0],Y=hip[1];
 /* heavy captain's coat, red inside, gold edge */const tail=[[ch[0]-2,ch[1]-3],[ch[0]-10,ch[1]+5],[X-15+sw*.6,Y+2],[X-28+sw*1.3,Y+11],[X-23+sw*1.1,Y+20],[X-14+sw*.7,Y+15],[X-9+sw*.4,Y+22],[X-3,Y+8],[X,Y]];s.poly(tail,K.c);s.poly([[X-6,Y+1],[X-19+sw,Y+12],[X-23+sw*1.1,Y+20],[X-14+sw*.7,Y+15],[X-9+sw*.4,Y+22],[X-3,Y+8],[X-1,Y+1]],K.l);for(let i=3;i<6;i++)s.line(...tail[i],...tail[i+1],gold[1]);s.line(ch[0]-6,ch[1]+6,X-21+sw,Y+10,K.c[0]);
 const eB=pt(ch,p.aB,8),hB=pt(eB,p.eB,8);s.cap(...ch,...eB,2.8,2.6,K.c);s.cap(...eB,...hB,2.4,2.2,K.c);s.cap(...pt(eB,p.eB,3),...pt(eB,p.eB,5.4),3.2,3.2,K.l);s.ell(...hB,1.8,1.8,K.b);
 const leg=(a,k,mm)=>{const n=pt(hip,a,11),f=pt(n,k,11);s.cap(...hip,...n,3.2,2.6,K.w);s.cap(...pt(n,k,1),...f,2.7,2.1,mm);s.cap(...pt(pt(n,k,1),k+90,3),...pt(pt(n,k,1),k-90,3),1.5,1.5,K.b);s.cap(f[0],f[1]+.2,f[0]+4,f[1]+.9,1.8,1.3,mm);s.px(f[0]+2,f[1]-1,gold[2])};leg(p.lB,p.kB,K.b);leg(p.lF,p.kF,K.b);
 s.cap(...hip,...ch,3.7,5,K.w);s.poly([[ch[0]-5,ch[1]-3],[ch[0],ch[1]-4],[ch[0]+1,ch[1]+4],[X-1,Y+1],[X-5,Y+3]],K.c);s.poly([[ch[0]+4,ch[1]-3],[ch[0]+6,ch[1]],[X+5,Y+6],[X+3,Y-1]],K.c);s.line(ch[0],ch[1]-3,X-1,Y,gold[1]);for(let i=0;i<3;i++)s.px(ch[0]-2-i*.2,ch[1]+i*3,gold[2]);
 s.cap(X-4,Y-2,X+4,Y-2,2.1,2.1,K.l);s.poly([[X-3,Y-1],[X-7+sw*.5,Y+8],[X-3+sw*.5,Y+10],[X-1,Y]],K.l);s.ell(X+2,Y-2,1.8,1.8,gold);s.line(ch[0]-4,ch[1]-1,X+4,Y-4,K.b[2]);
 s.poly([[nk[0]-1,nk[1]],[nk[0]+4,nk[1]],[nk[0]+5,nk[1]+5],[nk[0]+2,nk[1]+7],[nk[0],nk[1]+4]],K.w);
 /* hair loose down the back, earring, tricorne and its plume */const h=hd;ribbon(s,[h[0]-3,h[1]-1],-34,-22,15,3.6,.8,KP.silver,t,14);ribbon(s,[h[0]-2,h[1]+1],-12,-10,12,2.6,.6,KP.silver,t+1,12);s.ell(h[0]-1.4,h[1]-.6,5,5.4,KP.silver);face1(s,h,KP.lin[1]);s.poly([[h[0]-2,h[1]-4],[h[0]+5,h[1]-4],[h[0]+3,h[1]-1],[h[0]+1.4,h[1]+2],[h[0]+.4,h[1]-1],[h[0]-1.6,h[1]+4]],KP.silver);s.px(h[0]-1,h[1]+4,gold[2]);
 ribbon(s,[h[0]-4,h[1]-8],-128,-48,19,2.7,.7,K.l,t,16);
 s.poly([[h[0]-12,h[1]-4],[h[0]-9,h[1]-9],[h[0]-3,h[1]-8],[h[0]-1,h[1]-12],[h[0]+4,h[1]-11],[h[0]+6,h[1]-7],[h[0]+13,h[1]-6],[h[0]+7,h[1]-2],[h[0]-3,h[1]-3]],K.c);s.line(h[0]-12,h[1]-4,h[0]-9,h[1]-9,gold[1]);s.line(h[0]-9,h[1]-9,h[0]-2,h[1]-6,gold[1]);s.line(h[0]-2,h[1]-6,h[0]+6,h[1]-6,gold[2]);s.line(h[0]+6,h[1]-6,h[0]+13,h[1]-6,gold[1]);s.ell(h[0]+1,h[1]-7,1.5,1.5,WHT);s.px(h[0]+1,h[1]-7,K.c[0]);
 const eF=pt(ch,p.aF,8),hF=pt(eF,p.eF,8);const tip=WEAP.fathom[wk('fathom')](s,hF,p.w,t);if(wk('fathom')===0)links(s,pt(hF,p.w,-5),[X+2,Y+1],7);
 s.cap(...ch,...eF,3,2.6,K.c);s.cap(...eF,...hF,2.5,2.2,K.c);s.cap(...pt(eF,p.eF,3),...pt(eF,p.eF,5.6),3.4,3.4,K.l);s.line(...pt(pt(eF,p.eF,3),p.eF+90,3),...pt(pt(eF,p.eF,3),p.eF-90,3),gold[1]);s.ell(...hF,2,2,K.b);
 s.cap(ch[0]-5,ch[1]+.4,ch[0]-1,ch[1]-.4,1.4,1.4,gold);for(let i=0;i<4;i++)s.px(ch[0]-6+i*1.7,ch[1]+2.4,gold[i%2]);
 if(m.bird!==0&&p.hd<20)drawCrow(ghost(s),[hB[0]-2,hB[1]-8+Math.sin(t*2)*.4],-8,.95,'perch',t);return{hand:hF,tip}}}

/* ---------- Ode: Nocturne ---------- */
{const K={k:R('#0c0814','#21142e','#5c3268'),r:R('#5a0a2c','#b81848','#ff6a86'),h:R('#8f88ae','#e6e0f2','#ffffff'),m:R('#ff3f86','#ff9abf','#ffe4ee'),s:R('#a88a9c','#ecd2d4','#fff4f0')};glow(K.m);
SK.ode=(s,p,t,m={})=>{const hip=[60,64+Math.sin(t*1.9)*1.4+(p.dy||0)],ch=pt(hip,180-p.lean,12),nk=pt(ch,180-p.lean,3),hd=pt(nk,180-p.lean-p.hd,5.5),sw=Math.sin(t*2.2)*2,X=hip[0],Y=hip[1];
 /* black swan wings, lit along the edge */const G=ghost(s,{behind:true,rim:K.m[0],al:.95}),fp=Math.sin(t*2.4)*3;for(const[g,l,r]of[[-176+fp,30,3],[-162+fp,38,3.6],[-147+fp,43,3.9],[-131+fp*.8,43,3.9],[-114+fp*.7,38,3.6],[-97+fp*.6,31,3.2],[-80,23,2.7],[-62,16,2.2]]){const b=[ch[0]-3,ch[1]],n=pt(b,g,l*.6),e=pt(b,g-6,l);G.cap(...b,...n,1.6,r,K.k);G.cap(...n,...e,r,.5,K.k)}
 for(let i=0;i<4;i++){const k=(t*.22+i*.25)%1,x=X-26+i*7+Math.sin(t*1.6+i*2)*4,y=Y-20+k*46;s.cap(x,y,x+2.4,y+1.4,.9,.4,K.k)}
 ribbon(s,[hd[0]-4,hd[1]-2],-46,-14,30,3.4,.7,K.h,t,14);ribbon(s,[hd[0]-3,hd[1]-1],-26,-6,26,2.8,.6,K.h,t+.8,12);
 const eF=pt([ch[0]+1,ch[1]],p.aF,7),hF=pt(eF,p.eF,7),eB=pt(ch,p.aB,7),hB=pt(eB,p.eB,7);s.cap(...ch,...eB,1.9,1.6,K.s);s.cap(...pt(ch,p.aB,4),...eB,1.9,1.8,K.k);s.cap(...eB,...hB,1.8,1.7,K.k);s.ell(...hB,1.7,1.7,K.k);
 const leg=(a,k)=>{const n=pt(hip,a,11),f=pt(n,k,10);s.cap(...hip,...n,2.5,1.9,K.s);s.cap(...pt(hip,a,7),...n,2.1,1.9,K.k);s.cap(...n,...f,1.9,1.1,K.k);s.cap(...f,f[0]+1.4,f[1]+3,1.3,.8,K.r)};leg(p.lF,p.kF);
 /* feathered train, blood red inside */s.poly([[X-2,Y-3],[X+3,Y-3],[X+2,Y+7],[X-2,Y+17],[X-6+sw*.6,Y+23],[X-13+sw,Y+25],[X-21+sw*1.2,Y+22],[X-13+sw*.6,Y+10],[X-6,Y+2]],K.r);s.poly([[X-3,Y-3],[X+1,Y-3],[X-2,Y+6],[X-6+sw*.3,Y+13],[X-9+sw*.7,Y+19],[X-14+sw,Y+17],[X-17+sw*1.1,Y+22],[X-21+sw*1.2,Y+16],[X-26+sw*1.3,Y+18],[X-16+sw*.7,Y+7],[X-7,Y+1]],K.k);for(const[a,b,c,d]of[[-6,4,-14,14],[-9,4,-20,14],[-3,5,-9,16]])s.line(X+a,Y+b,X+c+sw,Y+d,K.k[0]);
 for(const[u,l]of[[1,10],[4,12],[7,9]])s.cap(X+u*.5,Y-2,X+u+3+sw*.3,Y-2+l,2,.5,K.k);
 s.cap(...hip,...ch,2.6,3.6,K.k);s.cap(ch[0]-2,ch[1]-2,ch[0]+2.4,ch[1]-2,1.8,1.6,K.s);s.poly([[ch[0]+1,ch[1]],[ch[0]+4,ch[1]-1],[X+2,Y-3],[X+1,Y-3]],K.r);s.cap(X-3,Y-2.4,X+3,Y-2.4,1,1,K.r);s.px(X+2,Y-2,K.m[2]);s.cap(...ch,...nk,1.5,1.5,K.s);s.line(nk[0]-1,nk[1]+1,nk[0]+2,nk[1]+1,K.k[0]);s.px(nk[0]+1,nk[1]+2,K.m[1]);feathers(s,[ch[0]-2,ch[1]-1],K.k,-10);
 odeHead2(s,hd,t,p);
 const tip=WEAP.ode[wk('ode')](s,hF,p.w,t);s.cap(ch[0]+1,ch[1],...eF,1.9,1.7,K.s);s.cap(...pt(ch,p.aF,5),...eF,2,1.9,K.k);s.cap(...eF,...hF,1.8,1.7,K.k);s.ell(...hF,1.8,1.8,K.k);noteRing(s,t,[X,Y+2],m.song??1);return{hand:hF,tip}};
const odeHead2=(s,h,t,p)=>{s.ell(h[0]-1.4,h[1]-1,5.4,5.6,K.h);face1(s,h,K.m[0],K.s);if(p.sing>.5){s.px(h[0]+4,h[1]+4,K.r[0]);s.px(h[0]+3,h[1]+4,K.r[1])}else s.px(h[0]+3,h[1]+4,K.r[1]);
 s.poly([[h[0]-5,h[1]-3],[h[0]-2,h[1]-7],[h[0]+3,h[1]-7],[h[0]+6,h[1]-3],[h[0]+5,h[1]+1],[h[0]+4,h[1]-2],[h[0]+1,h[1]-1],[h[0],h[1]+3],[h[0]-1,h[1]+10],[h[0]-3,h[1]+7],[h[0]-5,h[1]+3]],K.h);
 /* thorn crown and a feather */for(const[u,v,l]of[[-5,-4,6],[-2,-6,8],[1.4,-6.6,9.4],[4.6,-5,6.4]])s.poly([[h[0]+u-1.4,h[1]+v+1],[h[0]+u*1.3,h[1]+v-l],[h[0]+u+1.4,h[1]+v+1]],K.k);s.line(h[0]-6,h[1]-3,h[0]+6,h[1]-4,K.r[1]);s.px(h[0]+1,h[1]-6,K.m[1]);s.px(h[0]+1,h[1]-7,K.m[2])}}

/* ---------- Vigil: Grand Finale ---------- */
{const K={c:R('#350a20','#7c1c3c','#d2506c'),b:R('#0f0c16','#221c2e','#4c4260'),w:R('#a99a9a','#f2e8dc','#ffffff'),l:R('#7a5016','#d99a34','#ffe08c')};
SK.vigil=(s,p,t,m={})=>{const L=11.5,fl=Math.sin(t*1.7)*.8,hip=[60,87-step2(p,L)+(p.dy||0)+fl*.4],ch=pt(hip,180-p.lean,14),nk=pt(ch,180-p.lean,3),hd=pt(nk,180-p.lean-p.hd,5.6),sw=Math.sin(t*1.9)*2.4,X=hip[0],Y=hip[1],lit=m.lit??5;
 /* the dial as a gear of footlights: same eight lamps */const D=[ch[0]-7,ch[1]-8],R0=22,sp=t*.12;for(let a=0;a<360;a+=2.5){const k=a*.01745+sp,o=a%30<14?1:0,c=Math.cos(k),d=Math.sin(k);s.px(D[0]+c*(R0+o*2),D[1]+d*(R0+o*2),VP.gold[1]);s.px(D[0]+c*(R0-3),D[1]+d*(R0-3),VP.gold[0]);if(o)s.px(D[0]+c*(R0+1),D[1]+d*(R0+1),VP.gold[0])}for(let i=0;i<8;i++){const a=(i*45-90)*.01745+sp;gem(s,D[0]+Math.cos(a)*(R0-1),D[1]+Math.sin(a)*(R0-1),3.4,i<lit)}
 /* swallowtail coat and short opera cape */for(const[a,b]of[[0,0],[5,3]])s.poly([[X-3+a*.5,Y-3],[X-9+a+sw*.4,Y+4],[X-21+a*1.4+sw*1.2,Y+15+b],[X-24+a*1.6+sw*1.3,Y+22+b],[X-13+a+sw*.7,Y+15+b],[X+a*.4,Y+2]],a?K.c:K.l);
 s.poly([[ch[0]-1,ch[1]-4],[ch[0]-10,ch[1]+2],[ch[0]-19+sw*.8,ch[1]+11],[ch[0]-13+sw*.6,ch[1]+13],[ch[0]-10+sw*.4,ch[1]+17],[ch[0]-2,ch[1]+10]],K.b);s.poly([[ch[0]-3,ch[1]+8],[ch[0]-14+sw*.6,ch[1]+12],[ch[0]-10+sw*.4,ch[1]+17],[ch[0]-2,ch[1]+10]],K.l);
 const eB=pt([ch[0]-2,ch[1]],p.aB,8),hB=pt(eB,p.eB,8);s.cap(ch[0]-2,ch[1],...eB,2.7,2.3,K.c);s.cap(...eB,...hB,2.3,1.9,K.c);s.line(...pt(pt(eB,p.eB,6),p.eB+90,2),...pt(pt(eB,p.eB,6),p.eB-90,2),K.w[2]);s.ell(...hB,1.8,1.8,K.w);
 const leg=(a,k,f0)=>{const n=pt(hip,a,L),f=pt(n,k,L);s.cap(...hip,...n,3,2.3,K.b);s.cap(...n,...f,2.3,1.5,K.b);s.line(...pt(hip,a,3),...n,K.l[1]);s.line(...n,...f,K.l[1]);s.cap(f[0],f[1]+.4,f[0]+3.6,f[1]+(f0?1.4:3),1.5,.9,K.w);s.cap(f[0]+1,f[1]+1,f[0]+4,f[1]+(f0?1.6:3),1,.8,K.b)};leg(p.lB,p.kB,0);leg(p.lF,p.kF,1);
 s.cap(...hip,...ch,3.3,4.6,K.c);s.poly([[ch[0],ch[1]-3],[ch[0]+5,ch[1]-2],[ch[0]+5,ch[1]+4],[X+3.6,Y-1],[X+2,Y+3],[X,Y-1]],K.w);s.line(ch[0],ch[1]-3,X,Y-1,K.l[1]);for(let i=0;i<3;i++)s.px(ch[0]+3-i*.2,ch[1]+2+i*3,K.l[1]);
 s.cap(...ch,...nk,1.8,1.7,VP.skin);s.poly([[nk[0]-4,nk[1]+3],[nk[0]-3,nk[1]-2],[nk[0],nk[1]+1],[nk[0]+3,nk[1]-1],[nk[0]+4,nk[1]+3]],K.w);s.poly([[nk[0],nk[1]+2],[nk[0]+5,nk[1]],[nk[0]+5,nk[1]+4]],K.c);s.poly([[nk[0]+2,nk[1]+2],[nk[0]-1,nk[1]],[nk[0]-1,nk[1]+4]],K.c);
 const h=hd;s.cap(h[0]-3,h[1],h[0]-6+sw*.3,h[1]+7,3,.8,VP.hair);s.ell(h[0]-1.4,h[1]-.6,5.2,5.2,VP.hair);face1(s,h,VP.gold[1],VP.skin);s.px(h[0]+3,h[1]+4,VP.skin[0]);if(p.shut||m.shut)for(const u of[3,4]){s.px(h[0]+u,h[1],VP.skin[1]);s.px(h[0]+u,h[1]+1,VP.skin[0])}
 s.poly([[h[0]-5,h[1]-3],[h[0]+6,h[1]-4],[h[0]+5.6,h[1]],[h[0]+4,h[1]-2],[h[0]+2,h[1]-1.6],[h[0]+1,h[1]+2],[h[0]-1,h[1]-1],[h[0]-2,h[1]+5],[h[0]-5,h[1]+3]],VP.hair);
 /* tall hat, tipped back, with a lamp in the band */const T=(u,v)=>[h[0]-1+u+v*-.2,h[1]-4-v+u*-.06];s.poly([T(-5,1),T(-6,12),T(6.6,12),T(5,1)],K.b);s.cap(...T(-9,0),...T(9.5,0),1.4,1.2,K.b);s.poly([T(-5,1.4),T(-5.2,4.4),T(5.2,4.4),T(5,1.4)],K.c);s.line(...T(-6,12),...T(6,12),K.b[2]);gem(s,...T(3.4,3.6),2.6,1);ribbon(s,T(-5,4),-120,-70,10,1.6,.5,K.l,t,20);
 const eF=pt([ch[0]+2,ch[1]],p.aF,8),hF=pt(eF,p.eF,8),o=pt(hF,p.w,12);
 if(m.thread!==0)for(let i=0;i<10;i++){const q=k=>[lerp(hF[0],hB[0],k),lerp(hF[1],hB[1],k)+Math.sin(k*3.14)*13+Math.sin(t*2+k*6)*1.2];s.line(...q(i/10),...q((i+1)/10),VP.thr)}
 s.cap(ch[0]+2,ch[1],...eF,2.8,2.4,K.c);s.cap(...eF,...hF,2.4,2,K.c);s.cap(...pt(eF,p.eF,5),...pt(eF,p.eF,6),2.5,2.5,K.w);s.ell(...hF,1.9,1.9,K.w);if(!m.away)lantern(s,o,t,m.big||1,m.orb!==0);return{hand:hF,tip:o}}}

/* ---------- Maul: Lionheart. The mane, the bare chest and the crystals stay, everything he wears is new ---------- */
{const K={w:R('#a897a6','#f0e6dc','#ffffff'),r:R('#6a0c1c','#c0242e','#ff6a50'),g:R('#8a5018','#e4a238','#ffe9a0'),b:R('#5a3020','#94583a','#d09462')};
SK.maul=(s,p,t,m={})=>{const L=11,hip=[60,88-step2(p,L)],ch=pt(hip,180-p.lean,15+Math.sin(t*2)*.6),nk=pt(ch,180-p.lean,4.5),hd=pt(nk,180-p.lean-p.hd,6.4),sw=Math.sin(t*2.4)*2,X=hip[0],Y=hip[1],wv=p.wind||0,h=hd,TN=[MP.tan[1],MP.tan[1],MP.tan[2]];
 const T=(x,y,k=1)=>[x-wv*k,y-wv*k*.55];
 /* a king's cape: red, gold sun at the hem */const cp=[[ch[0]-2,ch[1]-4],T(ch[0]-13,ch[1]+3,.4),T(X-19+sw*.6,Y-1,.7),T(X-31+sw*1.3,Y+13),T(X-26+sw*1.2,Y+22),T(X-15+sw,Y+19),T(X-6+sw*.4,Y+22,.8),[X+1,Y]];s.poly(cp,K.r);for(let i=3;i<6;i++){s.line(...cp[i],...cp[i+1],K.g[1]);s.line(cp[i][0]+1,cp[i][1]-1.6,cp[i+1][0]+1,cp[i+1][1]-1.6,K.g[2])}for(const[a,b,c,d]of[[-7,6,-22,12],[-5,8,-15,16],[-3,9,-9,17]])s.line(ch[0]+a,ch[1]+b,...T(X+c+sw,Y+d),K.r[0]);
 const eB=pt([ch[0]-4,ch[1]],p.aB,9),hB=pt(eB,p.eB,8);s.cap(ch[0]-4,ch[1],...eB,3.7,3,MP.tan);claw(s,eB,hB,p.eB,t,0,m);
 /* gold greaves over bare legs, sandals */const leg=(a,k)=>{const n=pt(hip,a,L),f=pt(n,k,L);s.cap(...hip,...n,4.2,3.2,MP.tan);s.cap(...n,...f,2.9,2.2,MP.tan);s.cap(...pt(n,k,1),...pt(n,k,8),3.2,2.5,K.g);s.ell(...n,3,2.8,K.g);s.px(...n,MP.cry[2]);s.line(...pt(pt(n,k,9),k+90,2.4),...pt(pt(n,k,9),k-90,2.4),K.b[0]);s.cap(f[0]-1,f[1]+.4,f[0]+5,f[1]+1,1.8,1.3,MP.tan);s.line(f[0]-3,f[1]+2.4,f[0]+6,f[1]+2.4,K.b[1])};leg(p.lB,p.kB);leg(p.lF,p.kF);
 /* chest: same crystal cracks as ever */s.cap(...hip,...ch,4.8,7.4,MP.tan);s.ell(ch[0]+3.5,ch[1]+.5,4.6,3.4,TN);s.line(ch[0],ch[1]+4,ch[0]+7,ch[1]+3,MP.tan[0]);s.line(X+1,Y-6,X+5,Y-7,MP.tan[0]);s.line(X+1,Y-10,X+5,Y-10,MP.tan[0]);s.line(X+2,Y-8,X+2,Y-3,MP.tan[0]);
 s.line(ch[0]+1,ch[1]-1,ch[0]+4,ch[1]+2,MP.cry[1]);s.line(ch[0]+4,ch[1]+2,ch[0]+3,ch[1]+7,MP.cry[1]);s.line(ch[0]+4,ch[1]+2,ch[0]+7,ch[1],MP.cry[2]);s.px(ch[0]+3,ch[1]+8,MP.cry[2]);
 /* white drape over one shoulder, down to a kilt */s.poly([[ch[0]-7,ch[1]-4],[ch[0]-2,ch[1]-5],[ch[0]-1,ch[1]+3],[X+5,Y-4],[X+5,Y],[X-5,Y],[ch[0]-9,ch[1]+5]],K.w);s.line(ch[0]-2,ch[1]-5,ch[0]-1,ch[1]+3,K.g[1]);s.line(ch[0]-1,ch[1]+3,X+5,Y-4,K.g[1]);s.line(ch[0]-6,ch[1]+1,X,Y-2,K.w[0]);
 s.poly([[X-6,Y-1],[X+6,Y-1],[X+9+sw*.4-wv*.3,Y+9],[X+4,Y+10],[X+1,Y+8],[X-3,Y+11],[X-8+sw*.4,Y+9]],K.w);for(const u of[-4,0,4])s.line(X+u*.7,Y+1,X+u*1.3+sw*.2,Y+8,K.w[0]);s.line(X-8+sw*.4,Y+9,X-3,Y+11,K.g[1]);s.line(X+4,Y+10,X+9+sw*.4-wv*.3,Y+9,K.g[1]);
 s.poly([[X+1,Y],[X+5,Y],[X+7+sw*.4-wv*.4,Y+14],[X+4+sw*.3-wv*.4,Y+12],[X+1+sw*.3-wv*.3,Y+15]],K.r);s.cap(X-5,Y-1.4,X+5,Y-1.4,2,2,K.g);s.ell(X+3,Y-1,3,3,K.g);s.px(X+3,Y-1,MP.cry[2]);s.px(X+4,Y-1,MP.cry[1]);
 /* the mane, a little bigger and brighter */const e=(g,l)=>{const q=pt([0,0],g,l);return[h[0]+q[0]-2-wv*.35*(q[0]<0?1:0),h[1]+q[1]-1]};
 for(const[a,l,r]of[[-176,14,3.2],[-154,17,3.4],[-132,18,3.6],[-110,18,3.6],[-88,17,3.4],[-66,15,3],[-44,13,2.6]]){const g=a+Math.sin(t*2.2+a)*4,b=pt([h[0]-2,h[1]-1],g,l*.55);s.cap(h[0]-2,h[1]-1,...b,r,r*.85,MP.hair);s.cap(...b,...e(g,l),r*.8,.5,MP.tip)}
 s.cap(ch[0]+1,ch[1]-3,...nk,3,2.6,[MP.tan[0],MP.tan[0],MP.tan[1]]);s.cap(nk[0]-3,nk[1]+3,nk[0]+3,nk[1]+3.4,1.3,1.3,K.g);
 s.ell(h[0]-1.4,h[1]-1.4,5.6,5.6,MP.hair);s.ell(h[0]+1,h[1]+.2,4.5,4.9,TN);s.poly([[h[0]+1,h[1]+2],[h[0]+5.4,h[1]+1],[h[0]+3.6,h[1]+5.6],[h[0]+1,h[1]+5]],TN);
 s.line(h[0]+2,h[1]-1,h[0]+5,h[1],MP.tip[0]);s.px(h[0]+3,h[1]+1,MP.gold[2]);s.px(h[0]+4,h[1]+1,INK);s.px(h[0]+3,h[1]+2,MP.gold[1]);s.px(h[0]+1,h[1]+3,MP.cry[1]);s.px(h[0]+1,h[1]+4,MP.cry[1]);if(m.roar)s.ell(h[0]+4,h[1]+4,1.3,1.4,F(MP.K[0]));else s.px(h[0]+4,h[1]+4,MP.tan[0]);
 s.poly([[h[0]-5,h[1]-3],[h[0]-3,h[1]-8],[h[0]+1,h[1]-6],[h[0]+4,h[1]-9],[h[0]+4,h[1]-6],[h[0]+7,h[1]-5],[h[0]+5.6,h[1]-1],[h[0]+4,h[1]-3],[h[0]+2,h[1]],[h[0]+1,h[1]-3],[h[0]-1,h[1]+1],[h[0]-2,h[1]+5],[h[0]-5,h[1]+2]],MP.hair);s.line(h[0]-2,h[1]-7,h[0]+3,h[1]-5,MP.hair[2]);
 /* thin gold crown of leaves */for(const[u,v,g]of[[-4,-3,-150],[-2,-4.4,-165],[.6,-5,178],[3,-5,165],[5.4,-4.4,150]])s.cap(h[0]+u,h[1]+v,...pt([h[0]+u,h[1]+v],g,3.6),1.2,.4,K.g);s.line(h[0]-5,h[1]-2,h[0]+6,h[1]-4,K.g[1]);s.px(h[0]+3,h[1]-4,MP.cry[2]);
 let b=[h[0]-3,h[1]+3];for(let i=0;i<5;i++){s.ell(...b,1.5,1.6,i>3?MP.tip:MP.hair);b=[b[0]-.3-wv*.12+Math.sin(t*2+i)*.3,b[1]+2.6]}s.ell(...b,1,1,K.g);
 /* a gold lion's head on the shoulder, still growing crystal */const q=[ch[0]-8,ch[1]-1.4];for(let i=0;i<9;i++){const a=(i/9*360)*.01745;s.cap(...q,q[0]+Math.cos(a)*6.4,q[1]+Math.sin(a)*5.8,1.8,.7,[K.g[0],K.g[0],K.g[1]])}s.ell(q[0]+.6,q[1],3.8,3.8,K.g);s.px(q[0]-.6,q[1]-1,INK);s.px(q[0]+2.4,q[1]-1,INK);s.px(q[0]+1,q[1]+1,K.g[0]);s.line(q[0],q[1]+2.4,q[0]+2,q[1]+2.4,K.g[0]);shardAt(s,[q[0]-3,q[1]-4],206,8,1.6);shardAt(s,[q[0]-5,q[1]-1],236,6,1.4);
 const sh=[ch[0]+4,ch[1]],eF=pt(sh,p.aF,9),hF=pt(eF,p.eF,9);s.cap(...sh,...eF,3.7,3,MP.tan);s.line(...pt(sh,p.aF,2),...pt(sh,p.aF,8),MP.cry[1]);s.cap(...pt(pt(sh,p.aF,5),p.aF+90,2.8),...pt(pt(sh,p.aF,5),p.aF-90,2.8),1.2,1.2,K.g);claw(s,eF,hF,p.eF,t,1,m);return{hand:hF,tip:pt(hF,p.eF,9)}}}

return SK})();
const SKN={vesper:'Winter Ronin',bastion:'Silver Oath',hex:'Astral Court',tallow:'Candle King',fathom:'Blacktide Captain',ode:'Nocturne',vigil:'Grand Finale',maul:'Lionheart'};
/* a skin is won once and can be worn or taken off at any time, in practice too */
const hasSkin=i=>!!(META&&META.skins&&META.skins[i]),worn=i=>hasSkin(i)&&META.skins[i]>1;
let bareLook=null;
for(const i in SKIN){const own=HERO[i];HERO[i]=(s,p,t,m)=>(bareLook===null?worn(i):bareLook)?SKIN[i](s,p,t,m):own(s,p,t,m)}
/* draws somebody with (true) or without (false) the skin, whatever they are wearing */
const lookAs=(b,f)=>{const o=bareLook;bareLook=b;try{return f()}finally{bareLook=o}};
/* pictures of the hero are kept, so they are made again after a change */
function wearSkin(i,on){if(!hasSkin(i))return;META.skins[i]=on?2:1;store.set('meta',META);faces()}
