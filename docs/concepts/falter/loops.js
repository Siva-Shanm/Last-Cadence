/* A short loop for every hero: poses blended over time, with the effects. t runs 0..1 over LEN seconds */
(()=>{const N=NH,{K,SW,SH,GY,X0}=N,LEN={parry:4.4,archer:4.8,warden:4.4,jelly:4.6,noble:4.6},EL_={lin:k=>k,out:k=>1-(1-k)**3,io:k=>k*k*(3-2*k),in:k=>k*k*k};
const mix=(a,b,k)=>{const o={...b};if(a.lift||b.lift)o.lift=lerp(a.lift||0,b.lift||0,k);for(const q in a){if(typeof a[q]==='number'&&typeof(b[q]??(q==='pull'||q==='wind'||q==='up'||q==='x'?0:undefined))==='number')o[q]=lerp(a[q],b[q]??0,k);else if(Array.isArray(a[q])&&Array.isArray(b[q]))o[q]=a[q].map((v,i)=>Array.isArray(v)?[lerp(v[0],b[q][i][0],k),lerp(v[1],b[q][i][1],k)]:lerp(v,b[q][i],k))}return o};
/* keys: [time, pose, easing] */
const at=(keys,T)=>{let i=0;while(i+1<keys.length&&keys[i+1][0]<=T)i++;const a=keys[i],b=keys[i+1];if(!b)return a[1];const k=(EL_[b[2]||'io'])((T-a[0])/(b[0]-a[0]));return mix(a[1],b[1],k)};
const bit=(T,a,b)=>clamp((T-a)/(b-a),0,1),on=(T,a,b)=>T>=a&&T<b;
const spark=(s,x,y,T,t0,n,cols,sp=60,life=.4)=>{const u=T-t0;if(u<0||u>life)return;const k=u/life;for(let i=0;i<n;i++){const a=i*2.399,v=sp*(.4+(i*37%10)/14),d=v*u*(1.6-k),px=x+Math.cos(a)*d,py=y+Math.sin(a)*d+30*u*u;s.line(px,py,px-Math.cos(a)*5*(1-k),py-Math.sin(a)*5*(1-k),cols[Math.min(cols.length-1,Math.floor(k*cols.length))])}};
const ring=(s,x,y,r,c,sq=1)=>{const n=Math.ceil(r*7);for(let i=0;i<n;i++){const a=i/n*6.283;s.px(x+Math.cos(a)*r,y+Math.sin(a)*r*sq,c)}};
const fx=()=>new Spr(SW,SH),fxDone=x=>{x.ed.set(x.d);x.g.putImageData(x.im,0,0);x.eg.putImageData(x.ei,0,0);return x};
const loops={
 parry(T,v,sig){const[draw,P]=N.heroes.parry,I=P.idle,G=P.guard,Gx={...G,lean:-9,x:-3,wind:7},R0=P.release,C=P.cut;
  const keys=[[0,I],[.95,I],[.951,{...G,wind:-3}],[1.05,G,'out'],[1.12,Gx,'out'],[1.5,G],[1.501,G],[1.8,{...R0,wind:2},'out'],[2.6,{...R0,wind:6,lean:-3},'lin'],[2.72,{...C,x:9,wind:14},'out'],[3.35,{...C,x:9,wind:9},'lin'],[3.6,{...I,wind:4}],[4.4,I]];
  const p=at(keys,T),back=T<.95||T>=3.42;if(!back)delete p.back;else{p.back=1;p.w=I.w}if(!on(T,.95,1.5)&&!on(T,2.62,3.4))delete p.two;
  const n=T<1.05?4:T<2.7?6:T<3.5?0:Math.min(4,Math.floor((T-3.4)*5)),hot=on(T,1.85,3.3)?1:0,s=new Spr(SW,SH),x=fx(),open=Math.max(EL_.out(bit(T,1.02,1.1))*(1-EL_.io(bit(T,1.35,1.55))),EL_.out(bit(T,1.85,2.05))*(1-EL_.io(bit(T,3.2,3.45)))),o={v,n,hot,sig,open};const J=draw(s,p,T,o);
  spark(x,132,GY-46,T,1.05,30,[WHITE,K.lil[2],K.lil[1],K.lil[0]],95,.42);if(on(T,1.05,1.2))ring(x,132,GY-46,4+(T-1.05)*150,K.lil[2]);
  if(on(T,1.8,2.62))for(let i=0;i<14;i++){const k=((T*1.5+i*.37)%1),l=lerp(-34,60,(i*.618)%1),q=pt(pt(J.hand,90,l),(i%2?0:180),lerp(15,2,k));x.px(...q,K.lil[k>.6?2:1])}
  if(on(T,2.8,3.4))for(let i=0;i<26;i++){const k=bit(T,2.8,3.4),u=(i*.618%1),px=u*SW,py=GY-44+(px-SW/2)*-.12+(i%2?1:-1)*(2+EL_.out(k)*(8+i*7%26))+k*k*14,z=(1.5+i%4)*(1-k*.7),a=i*2+k*5;x.poly([[px+Math.cos(a)*z*1.6,py+Math.sin(a)*z*1.6],[px+Math.cos(a+2.2)*z,py+Math.sin(a+2.2)*z],[px+Math.cos(a+4)*z,py+Math.sin(a+4)*z]],K.lil)}
  s.done();
  /* the second self: one beat behind, or already ahead of him */
  const e=new Spr(SW,SH),ep=back?{...P.guard,x:0}:on(T,1.5,2.62)?{...C,x:4,two:1,wind:8}:at(keys,Math.max(.951,T-.16));if(on(T,.95,1.5)){ep.two=1;delete ep.back}if(on(T,2.62,3.4)){ep.two=1;delete ep.back}draw(e,ep,T*.8+1,{v,n:0,sig});e.done();
  const echo={c:e.c,dx:back?-11:on(T,1.5,2.62)?-17:-15,dy:0,a:back?.34+.06*Math.sin(T*3):.5};
  /* the cut: a line through everything, and the picture slides apart along it */
  const cut=on(T,2.68,3.5)?{k:T<2.8?0:T<2.9?EL_.out(bit(T,2.8,2.9)):T<3.2?1:1-EL_.io(bit(T,3.2,3.4)),a:1-bit(T,3.25,3.5),y:GY-44,m:-.12}:0;
  return{s,x:fxDone(x),echo,cut,dark:on(T,1.6,3.4)?.55*Math.min(bit(T,1.6,1.9),1-bit(T,3.1,3.4)):on(T,1.05,1.25)?.5:0,flash:on(T,1.05,1.09)||on(T,2.68,2.74)?.55:0}},
 archer(T,v){const[draw,P]=N.heroes.archer,I=P.idle,D=P.draw,A=P.air,rel={...D,pull:0,lean:-9,wind:13,braid:[[-9,-8],[-20,-14],[-33,-10],[-43,-18],[-54,-14]]};
  const a1=1.2,a2=2.62,a3=2.84,a4=3.06,Ar={...A,pull:.1,lean:-14},L={...D,x:-6,lean:-2,pull:0,wind:11,lF:40,kF:4,lB:-34,kB:-46,braid:[[-8,-10],[-17,-20],[-30,-22],[-40,-32],[-50,-34]]};
  const keys=[[0,I],[.7,I],[.98,{...D,pull:.1,wind:4}],[1.14,D,'out'],[a1,D],[a1+.04,rel,'out'],[1.65,{...rel,wind:8}],[1.95,{...I,lean:4,up:0,lF:34,kF:-16,lB:-22,kB:-46,wind:2}],[2.3,{...A,pull:.2},'out'],[2.5,A],[a2,{...A,up:29}],[a2+.03,{...Ar,up:29}],[a3-.04,{...A,up:29}],[a3,{...A,up:29}],[a3+.03,{...Ar,up:28}],[a4-.04,{...A,up:26}],[a4,{...A,up:25}],[a4+.03,{...Ar,up:24}],[3.42,{...L,up:0},'in'],[3.8,{...L,up:0,wind:5}],[4.3,I],[4.8,I]];
  const p=at(keys,T),hot=on(T,2.0,4.2)?1:0,mask=v?(hot?2:0):hot?2:1;p.arrow=on(T,.95,a1)||on(T,2.2,a2)||on(T,a2+.08,a3)||on(T,a3+.08,a4)?1:0;const s=new Spr(SW,SH),x=fx();draw(s,p,T,{v,mask,hot});
  const shot=(t0,X,Y,a)=>{const u=T-t0;if(u<0||u>.3)return;const d=u*1100,q=l=>pt([X,Y],a,l);for(let i=0;i<3;i++)x.line(...q(Math.max(0,d-90+i*14)),...q(d),K.fire[i],1);for(const o of[-1,1])x.line(...pt(q(Math.max(0,d-46)),a+90,o),...pt(q(d),a+90,o),K.fire[1]);if(u<.14){for(let i=0;i<10;i++){const g=a+90*(i%2?1:-1),r=u*90*(1+i%3*.4);x.line(...pt(pt([X,Y],a,6-r*.4),g,r),...pt(pt([X,Y],a,3-r*.6),g,r+3),K.fire[2])}}};
  shot(a1,143,GY-47,90);shot(a2,142,GY-72,68);shot(a3,142,GY-71,64);shot(a4,142,GY-67,60);spark(x,152,GY-47,T,a1,12,[K.fire[2],K.fire[1],K.fire[0]],50,.3);if(on(T,2.0,2.25))ring(x,X0,GY-46,(T-2)*200,K.fire[1]);if(on(T,3.42,3.8))for(let i=0;i<14;i++){const k=bit(T,3.42,3.8),d=(i%2?1:-1)*(4+(i*5%16)+k*22);x.px(X0-6+d,GY-1-Math.sin(k*3.14)*(i%5),K.fire[k<.5?1:0])}
  s.done();return{s,x:fxDone(x),dark:hot?.5*Math.min(bit(T,2,2.2),1-bit(T,3.9,4.2)):0,flash:on(T,2.0,2.05)?.4:0,trail:hot}},
 warden(T,v){const[draw,P]=N.heroes.warden,I=P.idle,D=P.draw,f=2.35,F={...D,pull:0,lean:-9,x:-6,wind:15,hF:[-13,-3],el:[-9,1]};
  const sh=on(T,1.7,f)?Math.sin(T*70)*.5:0,keys=[[0,I],[.9,I],[1.25,{...D,pull:0,wind:3}],[1.9,{...D},'out'],[f,{...D,lean:-8,wind:5},'lin'],[f+.05,F,'out'],[2.9,{...F,wind:9,x:-6}],[3.6,I],[4.4,I]],p=at(keys,T);p.x=(p.x||0)+sh;p.arrow=on(T,1.15,f)?1:0;const s=new Spr(SW,SH),x=fx(),J=draw(s,p,T,{v}),yy=Math.round(J.hand[1]);
  if(on(T,1.5,f))for(let i=0;i<18;i++){const k=(T*1.7+i*.382)%1,a=i*2.4,r=lerp(26,3,k);x.px(172+Math.cos(a)*r,yy+Math.sin(a)*r*.8,K.org[k>.5?2:1])}
  const u=T-f;if(u>=0&&u<.26){const X=140+u*900;x.line(134,yy,X,yy,K.org[2],2);x.line(150,yy-2,X-20,yy-2,K.org[1]);x.line(150,yy+3,X-20,yy+3,K.org[1]);x.line(140,yy+1,X,yy+1,WHITE)}
  if(u>=0&&u<.5){for(const q of[0,.07,.14]){const r=(u-q)*150;if(r>0&&u-q<.3)for(let i=0;i<90;i++){const a=i/90*6.283;x.px(148+q*220+Math.cos(a)*r*.28,yy+Math.sin(a)*r,K.org[u-q<.12?2:1])}}for(let i=0;i<16;i++)x.px(90-(i*7%40)-u*30,GY-1-Math.abs(Math.sin(i))*u*24,K.sil[1])}
  s.done();return{s,x:fxDone(x),dark:on(T,1.5,2.9)?.35*Math.min(bit(T,1.5,1.8),1-bit(T,2.6,2.9)):0,flash:on(T,f,f+.05)?.5:0,shake:u>=0&&u<.3?(1-u/.3)*2.4:0}},
 jelly(T,v,id='jelly'){const[draw,P]=N.heroes[id],I=P.idle,S=P.stab,h=1.2,H={...I,lean:-6,hd:8,w:172,hF:[13,-3],up:id==='jelly'?5:2,wind:-2},W={...S,lean:-6,x:-5,hF:[8,5],hB:[-5,9],w:96,wind:2,lF:26,kF:0,lB:-24,kB:-36};
  const keys=[[0,I],[.75,I],[1.08,W],[h,{...S,x:10,wind:12},'out'],[2.15,{...S,x:9,wind:6},'lin'],[2.6,{...H,up:0}],[2.85,H,'out'],[3.6,H],[4.1,I],[4.6,I]],p=at(keys,T);if(on(T,.95,2.35))p.two=1;else delete p.two;
  const fill=T<h?.2:T<2.15?lerp(.2,1,bit(T,h,2.1)):T<2.9?1:T<3.7?lerp(1,.2,bit(T,2.9,3.6)):.2,s=new Spr(SW,SH),F=fx(),J=draw(s,p,T,{fill}),A=id==='jelly'?K.blood:K.seal,B=id==='jelly'?K.seal:K.blood;
  spark(F,204,GY-36,T,h,18,[WHITE,A[1],A[0]],60,.35);
  if(on(T,h,2.2))for(let i=0;i<26;i++){const k=(T*1.3+i*.381)%1,y0=GY-34+((i*29)%50-25),x=lerp(238,J.tip[0]-6,k),y=lerp(y0,J.tip[1],1-(1-k)**2)+Math.sin(k*9+i)*3*(1-k);F.ell(x,y,1.5*(1-k)+.4,1.5*(1-k)+.4,A);F.px(x+2,y,A[0])}
  if(on(T,2.85,3.7)){const k=bit(T,2.85,3.7);if(k<.6)for(const q of[0,.12]){const r=(k-q)*110;if(r>0)ring(F,X0+4,GY-34,r,B[2],.7)}for(let i=0;i<26;i++){const u=((T-2.85)*1.1+i*.27)%1,x=X0-44+(i*37%104);F.line(x,GY-2-u*62,x,GY-5-u*62-3*(1-u),B[u<.5?2:1]);if(i%4===0){F.line(x-1,GY-4-u*62,x+1,GY-4-u*62,B[2])}}}
  s.done();return{s,x:fxDone(F),dark:on(T,1.1,3.7)?.32*Math.min(bit(T,1.1,1.3),1-bit(T,3.4,3.7)):0,flash:on(T,h,h+.04)?.35:0}},
 noble(T,v){return loops.jelly(T,v,'noble')}};
/* one finished frame at z times the size. bg paints the backdrop in world units */
const echoCv=(c,a)=>{const o=document.createElement('canvas');o.width=c.width;o.height=c.height;const g=o.getContext('2d');g.drawImage(c,0,0);const d=g.getImageData(0,0,o.width,o.height),q=d.data;for(let i=0;i<q.length;i+=4)if(q[i+3]){const l=(q[i]*.3+q[i+1]*.59+q[i+2]*.11)/255;q[i]=110+l*145;q[i+1]=80+l*160;q[i+2]=225+l*30;q[i+3]=255*a*(l<.1?1:.55+l*.45)}g.putImageData(d,0,0);return o};
const TINT={parry:['#2a1f4d','#6a4a9c','#d9a5c8'],archer:['#1d1038','#4a2466','#c8745a'],warden:['#2b2238','#7a4038','#eca05a'],jelly:['#0c2f3c','#1f6a70','#a7d8b8'],noble:['#1d0d20','#4d1c3a','#b0606a']};
function backdrop(g,id,W,H){const c=TINT[id],l=g.createLinearGradient(0,0,0,GY);l.addColorStop(0,c[0]);l.addColorStop(.62,c[1]);l.addColorStop(1,c[2]);g.fillStyle=l;g.fillRect(0,0,W,H);
 /* bands instead of a smooth fade, then a ruined skyline and the floor */
 const im=g.getImageData(0,0,W,H),q=im.data,B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4,b=(B[(y%4)*4+x%4]/16-.5)*14;for(let k=0;k<3;k++)q[i+k]=Math.round((q[i+k]+b)/14)*14}g.putImageData(im,0,0);
 g.fillStyle='rgba(255,240,210,.5)';g.beginPath();g.arc(W*.76,GY-44,17,0,7);g.fill();g.fillStyle=c[0]+'99';for(const[x,w,h]of[[4,12,58],[20,7,34],[36,16,72],[60,9,40],[150,10,48],[170,8,30],[196,18,66],[222,9,42]]){g.fillRect(x,GY-h,w,h);g.beginPath();g.moveTo(x-1,GY-h);g.lineTo(x+w/2,GY-h-w*.9);g.lineTo(x+w+1,GY-h);g.fill()}
 g.fillStyle='#150d1c';g.fillRect(0,GY,W,H-GY);g.fillStyle=c[1];g.fillRect(0,GY,W,1);g.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<9;i++)g.fillRect((i*53)%W,GY+3+i*2%14,26,1)}
const BG={};
function frame(id,T,v,Z){const F=loops[id](T,v,LP.sig),w=SW*Z,h=SH*Z,mk=(a,b)=>{const c=document.createElement('canvas');c.width=a;c.height=b;return c};if(!BG[id]){BG[id]=mk(SW,SH);backdrop(BG[id].getContext('2d',{willReadFrequently:true}),id,SW,SH)}
 const o=mk(w,h),g=o.getContext('2d');g.imageSmoothingEnabled=false;const dx=(F.shake||0)*Math.sin(T*90)*Z;g.drawImage(BG[id],dx,0,w,h);if(F.dark){g.fillStyle=`rgba(10,5,20,${F.dark})`;g.fillRect(0,0,w,h)}
 if(F.echo)g.drawImage(echoCv(F.echo.c,F.echo.a),Math.round(F.echo.dx)*Z,0,w,h);g.drawImage(F.s.c,Math.round(dx/Z)*Z,0,w,h);if(F.x)g.drawImage(F.x.c,0,0,w,h);
 g.globalCompositeOperation='lighter';g.imageSmoothingEnabled=true;for(const[b,a]of[[2.2,.55],[6,.6]]){g.filter=`blur(${b*Z}px)`;g.globalAlpha=a;g.drawImage(F.s.e,0,0,w,h);if(F.x)g.drawImage(F.x.e,0,0,w,h)}g.filter='none';g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(F.cut){const c=F.cut,y=x=>(c.y+(x-SW/2)*c.m)*Z,src=mk(w,h);src.getContext('2d').drawImage(o,0,0);g.fillStyle='#0a0614';g.fillRect(0,0,w,h);for(const u of[-1,1]){g.save();const ox=u*Math.round(c.k*13)*Z,oy=u*Math.round(c.k*3)*Z;g.beginPath();g.moveTo(ox-20*Z,y(-20)+oy);g.lineTo(ox+w+20*Z,y(SW+20)+oy);g.lineTo(w+30*Z,u<0?-30*Z:h+30*Z);g.lineTo(-30*Z,u<0?-30*Z:h+30*Z);g.clip();g.drawImage(src,ox,oy);g.restore()}
  g.globalCompositeOperation='lighter';for(const[lw,a,col]of[[14,.25,'#8d6be0'],[5,.6,'#c9a8ff'],[1.6,1,'#ffffff']]){g.globalAlpha=a*c.a;g.strokeStyle=col;g.lineWidth=lw*Z*(.3+c.a*.7);g.beginPath();g.moveTo(-10,y(-2));g.lineTo(w+10,y(SW+2));g.stroke()}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
 if(F.flash){g.globalCompositeOperation='lighter';g.fillStyle=`rgba(205,185,235,${F.flash*.8})`;g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over'}return o}
Object.assign(window,{LP:{frame,LEN,at,bit,on,E:EL_}})})();
