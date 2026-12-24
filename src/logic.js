'use strict';
const $=i=>document.getElementById(i),W=400,H=225,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rnd=(a=1,b=0)=>b+Math.random()*(a-b),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
/* ---------- clock, waits, tweens: everything runs on game time ---------- */
let now=0,freeze=0,paused=false,waits=[],tweens=[],speed=1;
const wait=s=>new Promise(r=>waits.push({t:now+s,r}));
const EZ={out:t=>1-(1-t)**3,in:t=>t*t*t,io:t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2,lin:t=>t};
function tween(o,to,d,e='out'){tweens=tweens.filter(w=>w.o!==o||!Object.keys(to).some(k=>k in w.to));
 const from={};for(const k in to)from[k]=o[k];return new Promise(r=>tweens.push({o,to,from,s:now,d,e,r}))}
function step(dt){
 if(paused)return;if(freeze>0){freeze-=dt;return}
 dt*=speed;now+=dt;
 for(const w of tweens){const t=clamp((now-w.s)/w.d,0,1),e=EZ[w.e](t);for(const k in w.to)w.o[k]=lerp(w.from[k],w.to[k],e);if(t>=1){w.done=1;w.r()}}
 tweens=tweens.filter(w=>!w.done);
 const due=waits.filter(w=>w.t<=now);if(due.length){waits=waits.filter(w=>w.t>now);due.forEach(w=>w.r())}
 for(const p of parts){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.g||0)*dt}parts=parts.filter(p=>p.l>0);
 pops=pops.filter(p=>now-p.t<p.d);fx=fx.filter(f=>now-f.t<f.d);shake=Math.max(0,shake-dt*22)}
/* ---------- sound ---------- */
let ac,mute=false;
function tone(f,d,v=.12,type='sine',to){if(!ac||mute)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
function noise(d,v=.2,f=1200){if(!ac||mute)return;const n=ac.sampleRate*d|0,b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n)**2;const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;q.type='lowpass';q.frequency.value=f;g.gain.value=v;s.connect(q).connect(g).connect(ac.destination);s.start()}
const SFX={hit(){noise(.16,.35,1800);tone(150,.15,.2,'square',50)},heavy(){noise(.4,.5,700);tone(90,.45,.35,'sine',35)},parry(){tone(1900,.35,.14,'triangle');tone(2850,.25,.08);noise(.06,.2,8000)},glint(){tone(1250,.09,.07,'square')},red(){tone(330,.22,.1,'sawtooth',220)},bell(){[110,221,277,415,560].forEach((f,i)=>tone(f,2.2-i*.3,.1/(1+i*.4)))},cast(){tone(420,.4,.09,'triangle',980)},whoosh(){noise(.18,.12,3000)},falter(){[660,440,220,110].forEach((f,i)=>tone(f,.9,.1,'triangle',f/2));noise(.6,.4,900)}};
/* ---------- pixel rasteriser: shapes shade themselves, light from the right ---------- */
const hex=h=>{const n=parseInt(h.slice(1),16);return(255<<24|(n&255)<<16|(n>>8&255)<<8|n>>16)>>>0};
const R=(...a)=>a.map(hex);
const INK=hex('#1c0d1b'),WHITE=hex('#fff6ea'),EM=new Set();
class Spr{
 constructor(w,h){this.w=w;this.h=h;this.c=document.createElement('canvas');this.c.width=w;this.c.height=h;this.g=this.c.getContext('2d',{willReadFrequently:true});this.im=this.g.createImageData(w,h);this.d=new Uint32Array(this.im.data.buffer);this.e=document.createElement('canvas');this.e.width=w;this.e.height=h;this.eg=this.e.getContext('2d');this.ei=this.eg.createImageData(w,h);this.ed=new Uint32Array(this.ei.data.buffer)}
 clear(){this.d.fill(0)}
 px(x,y,c){x|=0;y|=0;if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=c}
 cap(x0,y0,x1,y1,r0,r1,m){const r=Math.max(r0,r1)+1,dx=x1-x0,dy=y1-y0,L=dx*dx+dy*dy||1;
  for(let y=Math.floor(Math.min(y0,y1)-r);y<=Math.max(y0,y1)+r;y++)for(let x=Math.floor(Math.min(x0,x1)-r);x<=Math.max(x0,x1)+r;x++){const t=clamp(((x-x0)*dx+(y-y0)*dy)/L,0,1),rr=lerp(r0,r1,t),ax=x-x0-dx*t,ay=y-y0-dy*t;if(ax*ax+ay*ay<=rr*rr){const s=(ax*.65-ay*.6)/rr;this.px(x,y,m[s>.38?2:s<-.3?0:1])}}}
 ell(cx,cy,rx,ry,m){for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const a=(x-cx)/rx,b=(y-cy)/ry;if(a*a+b*b<=1){const s=a*.65-b*.6;this.px(x,y,m[s>.38?2:s<-.3?0:1])}}}
 poly(p,m){let a=1e9,b=-1e9;for(const q of p){a=Math.min(a,q[1]);b=Math.max(b,q[1])}
  for(let y=Math.ceil(a);y<=b;y++){const xs=[];for(let i=0;i<p.length;i++){const u=p[i],v=p[(i+1)%p.length];if((u[1]<=y)!==(v[1]<=y))xs.push(u[0]+(y-u[1])/(v[1]-u[1])*(v[0]-u[0]))}xs.sort((i,j)=>i-j);
   for(let i=0;i+1<xs.length;i+=2){const l=Math.round(xs[i]),r=Math.round(xs[i+1]);for(let x=l;x<=r;x++){const f=(x-l)/(r-l||1);this.px(x,y,m[f>.74?2:f<.36?0:1])}}}}
 line(x0,y0,x1,y1,c,w=1){const n=Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0)))||1;for(let i=0;i<=n;i++){const x=Math.round(lerp(x0,x1,i/n)),y=Math.round(lerp(y0,y1,i/n));for(let k=0;k<w;k++)this.px(x,y+k,c)}}
 done(flash){const{d,w,h}=this,o=[];for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;if(!d[i]&&((d[i-1])||(d[i+1])||(d[i-w])||(d[i+w])))o.push(i)}const e=this.ed;e.fill(0);for(let i=0;i<d.length;i++)if(d[i]&&EM.has(d[i]))e[i]=d[i];for(const i of o)d[i]=INK;if(flash)for(let i=0;i<d.length;i++)if(d[i])d[i]=e[i]=WHITE;this.g.putImageData(this.im,0,0);this.eg.putImageData(this.ei,0,0)}
}
const pt=(p,a,l)=>[p[0]+Math.sin(a*Math.PI/180)*l,p[1]+Math.cos(a*Math.PI/180)*l];
/* ---------- poses: angles in degrees, 0 is down, 90 is toward the enemy ---------- */
const P=(lean,aF,eF,aB,eB,lF,kF,lB,kB,w,hd=0)=>({lean,aF,eF,aB,eB,lF,kF,lB,kB,w,hd});
const POSE={
 vesper:{idle:P(5,30,75,-35,-5,20,4,-18,-26,112),wind:P(-10,-60,40,40,85,28,-8,-14,-40,75),strike:P(30,86,90,-70,-95,58,2,-42,-62,90,-8),slash:P(18,120,140,-60,-80,45,4,-34,-50,150),guard:P(-6,70,140,-20,20,24,2,-24,-34,196),hit:P(-26,10,50,-50,-20,34,14,-6,-24,60,-14),cast:P(-4,150,172,-30,0,14,2,-16,-22,178),down:P(38,20,10,-5,20,78,-4,-12,-82,20,30)},
 bastion:{idle:P(6,26,68,-26,30,22,2,-22,-26,0),wind:P(-14,-70,-20,50,90,30,-6,-18,-44,0),strike:P(30,84,90,-60,-40,56,2,-44,-60,0,-6),slash:P(34,40,44,-60,-50,60,-4,-40,-66,0),guard:P(0,62,128,40,110,26,0,-26,-32,0),hit:P(-20,8,40,-40,0,32,10,-10,-28,0,-12),cast:P(-6,-20,70,-150,-170,24,0,-24,-28,0),down:P(36,24,6,0,20,78,-4,-12,-82,0,26)},
 hex:{idle:P(4,40,84,-26,20,0,0,0,0,150),wind:P(-10,10,130,-50,-20,0,0,0,0,200),strike:P(16,88,94,-60,-40,0,0,0,0,96),slash:P(10,120,120,-60,-70,0,0,0,0,130),guard:P(-8,60,130,30,100,0,0,0,0,180),hit:P(-24,10,40,-50,-10,0,0,0,0,70,-14),cast:P(-6,160,170,-160,-170,0,0,0,0,180,-8),down:P(40,14,4,0,10,0,0,0,0,30,30)}};
const C={coat:R('#23172b','#34233d','#54395a'),cream:R('#b98f86','#ead0b6','#fff1d8'),skin:R('#a8604f','#dd9a78','#f7c69c'),ash:R('#8e8296','#cfc6cf','#fbf2ee'),rose:R('#a32a57','#ef5c86','#ffc0c8'),
 iron:R('#30283a','#4c4152','#7f6e78'),brass:R('#8c4a22','#dd8b33','#ffd98a'),brown:R('#2c1a24','#4b2b30','#74453c'),robe:R('#152736','#214356','#3b7079'),teal:R('#2a8580','#5fd0bb','#d6fff0'),
 bell:R('#2a1c2f','#4a2f43','#75505a','#a9775f','#e2b07a'),hot:R('#c9342f','#ff7a45','#ffe9a6')};
const BL=R('#ff5f94','#ffd3df'),RED=R('#d11f1e','#ff4a3b','#ffb09b'),WHT=R('#ffd9a1','#fff6eb','#ffffff');for(const k of[...C.hot,C.teal[1],C.teal[2],...BL,...RED,...WHT])EM.add(k);
const HERO={
 vesper(s,p,t){const o=[60,88],drop=Math.max(Math.cos(p.lF*.01745)*10+Math.cos(p.kF*.01745)*11,Math.cos(p.lB*.01745)*10+Math.cos(p.kB*.01745)*11),hip=[o[0],o[1]-drop],br=Math.sin(t*2.6)*.6,ch=pt(hip,180-p.lean,13+br),nk=pt(ch,180-p.lean,3),hd=pt(nk,180-p.lean-p.hd,5),sw=Math.sin(t*3)*2;
  const leg=(a,k,m)=>{const n=pt(hip,a,10),f=pt(n,k,10);s.cap(...hip,...n,3,2.4,m);s.cap(...n,...f,2.4,1.6,C.iron);s.cap(f[0],f[1]+.5,f[0]+3,f[1]+1,1.3,1,C.iron)};
  const eB=pt(ch,p.aB,7),hB=pt(eB,p.eB,7);s.cap(...ch,...eB,2.3,2,C.coat);s.cap(...eB,...hB,2,1.4,C.coat);s.ell(...hB,1.6,1.6,C.skin);
  leg(p.lB,p.kB,C.coat);
  const n=[nk[0]-1,nk[1]+2];s.poly([n,[n[0]-9,n[1]+1+sw*.4],[n[0]-20,n[1]+5+sw],[n[0]-23,n[1]+10-sw],[n[0]-12,n[1]+7],[n[0],n[1]+4]],C.rose);
  s.poly([[hip[0]-3,hip[1]-3],[hip[0]+1,hip[1]-2],[hip[0]-4,hip[1]+12],[hip[0]-13+sw*.6,hip[1]+15],[hip[0]-10,hip[1]+6]],C.coat);
  s.line(hip[0]-4,hip[1]+13,hip[0]-13+sw*.6,hip[1]+15,C.cream[1]);
  leg(p.lF,p.kF,C.coat);
  s.cap(...hip,...ch,3.6,4.6,C.coat);s.line(hip[0]+1,hip[1]-1,ch[0]+3,ch[1]-1,C.cream[1]);s.cap(hip[0]-3,hip[1]-2,hip[0]+3,hip[1]-2,1.3,1.3,C.rose);
  s.poly([[hip[0],hip[1]-1],[hip[0]+4,hip[1]-1],[hip[0]+7+sw*.3,hip[1]+9],[hip[0]+1,hip[1]+10]],C.coat);s.line(hip[0]+4,hip[1],hip[0]+7+sw*.3,hip[1]+9,C.cream[2]);
  s.cap(...ch,...nk,2,2,C.skin);s.cap(nk[0]-2,nk[1]+1,nk[0]+3,nk[1]+1,1.7,1.7,C.rose);
  s.ell(hd[0]+.6,hd[1],4,4.6,C.skin);s.ell(hd[0]-1,hd[1]-2,4.8,4,C.ash);s.cap(hd[0]-3,hd[1],hd[0]-4,hd[1]+5,2.2,1,C.ash);s.cap(hd[0]+2,hd[1]-4,hd[0]+4,hd[1]-1,1.6,.8,C.ash);s.px(hd[0]+3,hd[1]+1,INK);s.px(hd[0]+3,hd[1]+2,INK);
  const eF=pt(ch,p.aF,7),hF=pt(eF,p.eF,7),tip=pt(hF,p.w,25),g1=pt(hF,p.w+90,3),g2=pt(hF,p.w-90,3),bk=pt(hF,p.w+180,4);
  s.line(...bk,...hF,C.iron[2]);s.line(...hF,...tip,BL[0],2);s.line(...pt(hF,p.w,4),...tip,BL[1]);s.line(...g1,...g2,C.brass[1],2);
  s.cap(...ch,...eF,2.8,2.2,C.coat);s.cap(...eF,...hF,2.3,1.8,C.coat);s.ell(...pt(eF,p.eF,5.4),1.9,1.9,C.cream);s.ell(...hF,1.7,1.7,C.skin);return{hand:hF,tip}},
 bastion(s,p,t){const o=[60,88],drop=Math.max(Math.cos(p.lF*.01745)*10+Math.cos(p.kF*.01745)*11,Math.cos(p.lB*.01745)*10+Math.cos(p.kB*.01745)*11),hip=[o[0],o[1]-drop],br=Math.sin(t*1.8)*.7,ch=pt(hip,180-p.lean,16+br),hd=pt(ch,180-p.lean-p.hd,10);
  const leg=(a,k)=>{const n=pt(hip,a,10),f=pt(n,k,9);s.cap(...hip,...n,4.6,4,C.brown);s.cap(...n,...f,3.8,3.6,C.iron);s.cap(f[0],f[1]+.5,f[0]+4,f[1]+1,2.4,2,C.iron)};
  const eB=pt(ch,p.aB,9),hB=pt(eB,p.eB,8);s.cap(ch[0]-5,ch[1]+1,...eB,4,3.4,C.skin);s.cap(...eB,...hB,3.4,2.8,C.brown);s.ell(...hB,2.8,2.8,C.skin);
  leg(p.lB,p.kB);leg(p.lF,p.kF);
  s.cap(...hip,...ch,6.5,9,C.brown);s.poly([[ch[0]-8,ch[1]-4],[ch[0]+8,ch[1]-5],[ch[0]+8,ch[1]+5],[hip[0]+5,hip[1]-3],[hip[0]-5,hip[1]-3],[ch[0]-9,ch[1]+5]],C.iron);s.line(ch[0]-7,ch[1]+5,ch[0]+8,ch[1]+4,C.brass[1]);
  s.cap(hip[0]-6,hip[1]-1,hip[0]+6,hip[1]-1,2,2,C.brass);s.poly([[hip[0]-2,hip[1]],[hip[0]+5,hip[1]],[hip[0]+4+Math.sin(t*2),hip[1]+11],[hip[0]-3,hip[1]+11]],C.brown);
  s.ell(ch[0]-7,ch[1]-2,4.5,4,C.iron);
  s.ell(hd[0]+1,hd[1],4.6,5,C.skin);s.ell(hd[0]+2,hd[1]+4,4.2,3.6,C.brown);s.poly([[hd[0]-5,hd[1]-1],[hd[0]-3,hd[1]-6],[hd[0]+4,hd[1]-6],[hd[0]+6,hd[1]-1]],C.iron);s.line(hd[0]-5,hd[1]-1,hd[0]+6,hd[1]-1,C.brass[1]);s.px(hd[0]+4,hd[1]+1,INK);
  const eF=pt([ch[0]+4,ch[1]],p.aF,9),hF=pt(eF,p.eF,10),kn=pt(hF,p.eF,4);
  s.cap(ch[0]+4,ch[1],...eF,4.4,4.6,C.iron);s.ell(ch[0]+5,ch[1]-2,5.4,4.6,C.brass);s.cap(...eF,...hF,5,7,C.brass);s.ell(...hF,7.6,7.6,C.brass);const q1=pt(kn,p.eF+90,5),q2=pt(kn,p.eF-90,5);s.line(...q1,...q2,C.brass[0],2);s.cap(...pt(eF,p.eF+90,4),...pt(eF,p.eF-90,4),1.4,1.4,C.iron);s.ell(...hF,2.2,2.2,C.hot);return{hand:hF,tip:kn}},
 hex(s,p,t){const fl=Math.sin(t*2)*2,dn=p.hd>20?9:0,hip=[60,63+fl+dn],ch=pt(hip,180-p.lean,13),hd=pt(ch,180-p.lean-p.hd,8),sw=Math.sin(t*2.4)*3;
  const shard=i=>{const a=t*1.5+i*2.094,x=hip[0]+Math.cos(a)*21,y=hip[1]-6+Math.sin(a)*7;s.poly([[x,y-5],[x+2.6,y],[x,y+5],[x-2.6,y]],C.teal)},z=i=>Math.sin(t*1.5+i*2.094);
  for(let i=0;i<3;i++)if(z(i)<0)shard(i);
  const eB=pt(ch,p.aB,7),hB=pt(eB,p.eB,7);s.cap(...ch,...eB,2.6,3,C.robe);s.cap(...eB,...hB,3,3.6,C.robe);s.ell(...hB,1.6,1.6,C.skin);
  s.poly([[hip[0]-5,hip[1]-3],[hip[0]+5,hip[1]-3],[hip[0]+8,hip[1]+9],[hip[0]+4+sw*.5,hip[1]+17],[hip[0]+1,hip[1]+12],[hip[0]-3+sw,hip[1]+22-dn],[hip[0]-6,hip[1]+13],[hip[0]-11+sw,hip[1]+17],[hip[0]-9,hip[1]+7]],C.robe);
  s.cap(...hip,...ch,4.6,4.8,C.robe);s.line(hip[0]+1,hip[1]+8,ch[0]+2,ch[1],C.teal[1]);s.cap(hip[0]-4,hip[1]-3,hip[0]+4,hip[1]-3,1.2,1.2,C.brass);s.cap(ch[0]-5,ch[1]-1,ch[0]+5,ch[1]-1,2.6,2.6,C.cream);
  s.ell(hd[0]+.5,hd[1],4,4.4,C.skin);s.cap(hd[0]-3,hd[1]-1,hd[0]-5,hd[1]+7,2.4,1.4,C.brown);s.px(hd[0]+3,hd[1]+1,INK);s.px(hd[0]+3,hd[1]+2,INK);
  s.poly([[hd[0]-11,hd[1]-1],[hd[0]-5,hd[1]-4],[hd[0]-3,hd[1]-10],[hd[0]-9+sw*.4,hd[1]-15],[hd[0]+1,hd[1]-13],[hd[0]+5,hd[1]-4],[hd[0]+11,hd[1]-2],[hd[0]+4,hd[1]-1]],C.robe);s.line(hd[0]-5,hd[1]-4,hd[0]+5,hd[1]-4,C.teal[1],2);
  const eF=pt(ch,p.aF,7),hF=pt(eF,p.eF,7),tip=pt(hF,p.w,13),bt=pt(hF,p.w+180,5);
  s.line(...bt,...tip,C.cream[0],2);s.ell(...tip,2.8,2.8,C.teal);s.cap(...ch,...eF,2.8,3,C.robe);s.cap(...eF,...hF,2.8,3.4,C.robe);s.ell(...hF,1.7,1.7,C.skin);
  for(let i=0;i<3;i++)if(z(i)>=0)shard(i);return{hand:hF,tip}}};
/* ---------- the boss: a hung bell with two chained fists ---------- */
const B={x:305,sway:0,lean:0,flash:0,f:[{x:264,y:158},{x:346,y:158}],glow:.4,gl:[0,0]};
const REST=[{x:264,y:158},{x:346,y:158}];
function drawBoss(s,t){const top=58,h=92,hang=G.boss.falter?14:Math.sin(t*1.1)*2,cx=y=>B.x+B.sway+Math.sin(t*(G.boss.falter?5:1.3))*(G.boss.falter?.05:.018)*(y-top)+B.lean*(y-top)/h;
 const chain=(x0,y0,x1,y1,sag)=>{const n=Math.max(3,Math.hypot(x1-x0,y1-y0)/5|0);for(let i=0;i<=n;i++){const k=i/n,x=lerp(x0,x1,k),y=lerp(y0,y1,k)+Math.sin(k*Math.PI)*sag;i%2?s.ell(x,y,1.6,2.6,C.iron):s.ell(x,y,2.8,1.6,C.iron)}};
 const T=top+hang*.4,sh=[[cx(T+34)-27,T+36],[cx(T+34)+27,T+36]];
 chain(B.x+B.sway*.4,0,cx(T),T-6,0);chain(...sh[1],B.f[1].x,B.f[1].y,G.busy?0:10);
 const cl=cx(T+h)+Math.sin(t*2)*9;s.cap(cx(T+h),T+h-6,cl,T+h+9,2,2,C.iron);s.ell(cl,T+h+12,5.5,5.5,C.brass);
 s.ell(cx(T)-0,T-4,6,6,C.bell.slice(1));s.ell(cx(T),T-4,2.6,2.6,[INK,INK,INK]);
 for(let y=0;y<=h;y++){const f=y/h,w=f<.16?Math.sqrt(1-(1-f/.16)**2)*21:21+9*(f-.16)+15*Math.max(0,(f-.62)/.38)**2.2,c=cx(T+y);
  for(let x=-Math.floor(w);x<=w;x++){let k=x/w,v=1.5+k*1.9-(k>.78?1.3:0)-f*.35+((x+y)&1?.22:-.22);if((y>20&&y<23)||(y>58&&y<62)||y>h-3)v-=1.2;if(y===23||y===62||y===h-6)v+=1;s.px(Math.round(c+x),Math.round(T+y),C.bell[clamp(Math.round(v),0,4)])}}
 for(let i=-2;i<=2;i++)s.ell(cx(T+40)+i*9.5,T+72,2.2,3.2,C.bell);
 const ph=G.boss.phase,hot=C.hot[(Math.sin(t*(4+ph*3))>0?1:0)+(B.glow>.7?1:0)];
 const cr=[[-4,8],[3,18],[-3,27],[5,36],[0,46],[8,56],[3,66],[11,76],[7,91]].slice(0,[0,5,7,9][ph]);for(let i=1;i<cr.length;i++){s.line(cx(T+cr[i-1][1])+cr[i-1][0],T+cr[i-1][1],cx(T+cr[i][1])+cr[i][0],T+cr[i][1],hot,1+ph);if(ph>1&&i%2)s.line(cx(T+cr[i][1])+cr[i][0],T+cr[i][1],cx(T)+cr[i][0]-9,T+cr[i][1]+6,hot)}
 const ex=cx(T+40)-9,ey=T+40;if(G.boss.falter){s.line(ex-6,ey-1,ex+5,ey+1,INK,2)}else{s.ell(ex,ey,7.5,ph>1?5.5:4,[INK,INK,INK]);s.ell(ex-2,ey,2.6,ph>1?3.6:2.6,C.hot)}
 for(const i of[1,0]){if(i===0)chain(...sh[0],B.f[0].x,B.f[0].y,G.busy?0:10);const f=B.f[i],m=B.gl[i]?(B.gl[i]===2?RED:WHT):C.bell.slice(1,4);
  s.ell(f.x+6,f.y-3,6,6,C.iron);s.ell(f.x,f.y,10,9,m);for(let k=0;k<4;k++)s.cap(f.x-9+(k===0||k===3?1:0),f.y-6+k*4,f.x-3,f.y-6+k*4,2.2,2.2,m);s.ell(...sh[i],4,4,C.brass)}}
/* ---------- backdrop ---------- */
const bg=document.createElement('canvas');bg.width=W;bg.height=H;
{const s=new Spr(W,H),cs=R('#432046','#712c55','#a63f5e','#d9635f','#f0935f','#f8bd7c'),bay=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
 const sky=(x,y,v)=>cs[clamp(Math.floor(v*5+(bay[(y&3)*4+(x&3)]/16)),0,5)];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=y<150?(y/150)**1.25:.86-(y-150)/75*.8;s.px(x,y,sky(x,y,v+Math.sin(x*.021+y*.12)*.05))}
 for(let y=-50;y<50;y++)for(let x=-50;x<50;x++)if(x*x+y*y<2400&&118+y<150&&!(y>6&&y%7<(y/11)))s.px(196+x,104+y,hex(x*x+y*y<2080?'#ffe7b4':'#fbcf93'));
 let q=7;const r=()=>(q=q*16807%2147483647)/2147483647;const sil=(x,w,h,c)=>{for(let y=150-h;y<151;y++)for(let i=0;i<w;i++)s.px(x+i,y,c)};
 const far=hex('#a4435e'),mid=hex('#6f2a4e');
 for(let x=-6;x<W;){const w=6+r()*14|0,h=8+r()*34|0;sil(x,w,h,far);if(r()>.6)for(let k=0;k<10;k++)sil(x+w/2-(10-k)/3|0,(10-k)*.7|0,h+k,far);x+=w+(r()*7|0)}
 for(const[x,h]of[[8,92],[52,70],[352,84],[384,104]]){sil(x,11,h,mid);sil(x-3,17,5,mid);for(let k=0;k<5;k++)sil(x-3+k*4,2,h+4,mid);s.poly([[x+9,150-h],[x+34,150-h+3],[x+30,150-h+8],[x+9,150-h+20]],[mid,mid,mid])}
 for(let i=0;i<150;i++){const y=152+r()*72|0,x=r()*W|0,l=(3+r()*20)*(y-140)/60|0,c=hex(Math.abs(x-196)<40+(y-150)*.4&&r()>.3?'#ffdca6':r()>.5?'#c9576a':'#51254a');for(let k=0;k<l;k++)s.px(x+k,y,c)}
 s.g.putImageData(s.im,0,0);bg.getContext('2d').drawImage(s.c,0,0)}
/* ---------- game data ---------- */
const SP_MAX=5;
const DEF={
 vesper:{name:'Vesper',col:'#f0668c',weap:'Sword',maxE:110,x:142,y:186,st:{hp:900,atk:130,def:50,spd:112,cr:35,cd:80,dis:0,er:100,ehr:0,res:10},
  W:[{n:'Second Opinion',b:{atk:24},t:'Each non-crit gives your next hit 20% more CRIT Rate, stacking until you crit.'},{n:'Hungry Edge',b:{cd:24},t:"Crits heal Vesper for 6% of the damage dealt."}]},
 bastion:{name:'Bastion',col:'#f2ad4a',weap:'Gauntlet',maxE:110,x:98,y:198,st:{hp:1400,atk:80,def:130,spd:90,cr:5,cd:50,dis:40,er:100,ehr:0,res:20},
  W:[{n:'Dead Weight',b:{def:30,spd:-6},t:'Shields drain twice as much Cadence when they are hit.'},{n:'Open Palm',b:{hp:200},t:'Hold the Line also heals the team for 2% of Bastion\'s max HP.'}]},
 hex:{name:'Hex',col:'#5fd0bb',weap:'Wand',maxE:120,x:58,y:184,st:{hp:950,atk:95,def:60,spd:122,cr:5,cd:50,dis:0,er:110,ehr:40,res:40},
  W:[{n:'Borrowed Time',b:{spd:8},t:"Quicken's bonuses are 50% stronger, but Hex's next turn comes 20% later."},{n:'Kind Static',b:{ehr:30},t:'Slowed enemies also deal 8% less damage.'}]}};
const LAB={hp:'HP',atk:'ATK',def:'DEF',spd:'SPD',cr:'CRIT Rate',cd:'CRIT DMG',dis:'Disruption',er:'Energy Regen',ehr:'Effect Hit',res:'Effect RES'},PCT=['cr','cd','dis','er','ehr','res'];
const IDS=['vesper','bastion','hex'];
let gear={vesper:0,bastion:0,hex:0};try{const g=JSON.parse(localStorage.getItem('lastcadence.gear'));for(const i of IDS)if(g&&(g[i]===0||g[i]===1))gear[i]=g[i]}catch(e){}
const G={boss:null,h:{},sp:3,on:false,busy:false,active:null,log:{parry:0,dodge:0,hurt:0,turns:0}};
const wp=c=>DEF[c.id].W[gear[c.id]];
function stat(c,k){const d=DEF[c.id];let v=d.st[k]+(wp(c).b[k]||0),m=0;for(const b of c.buffs){if(k==='atk'||k==='spd')m+=b[k]||0;else v+=b[k]||0}return k==='atk'||k==='spd'?v*(1+m/100):v}
const S={bas:c=>stat(c,'def')*.9,shield:c=>stat(c,'hp')*.1+stat(c,'def')*.5,line:c=>8*(1+stat(c,'dis')/100)*(gear.bastion===0?2:1),qa:c=>(15+Math.max(0,stat(c,'spd')-100)*.4)*(gear.hex===0?1.5:1),qs:()=>15*(gear.hex===0?1.5:1),slow:c=>clamp(.6*(1+stat(c,'ehr')/100)*.9,0,1)};
const n0=v=>Math.round(v);
const AB={
 vesper:{basic:{n:'Needlepoint',d:c=>`100% ATK (${n0(stat(c,'atk'))}). Drains 10 Cadence.`},skill:{n:'Open Seam',d:c=>`160% ATK (${n0(stat(c,'atk')*1.6)}). The team's next 3 hits each deal ${n0(stat(c,'atk')*.4)} extra.`},ult:{n:'Last Word',d:c=>`380% ATK (${n0(stat(c,'atk')*3.8)}). Drains 25 Cadence. Every 1% CRIT Rate over 100% becomes 2% CRIT DMG.`},pas:{n:'Flourish',d:c=>`Crits give ${n0(5*stat(c,'er')/100)} energy. Each parry adds 25% CRIT Rate to her next attack, up to 75%.`}},
 bastion:{basic:{n:'Knuckle Down',d:c=>`90% DEF (${n0(S.bas(c))}). Drains ${n0(15*(1+stat(c,'dis')/100))} Cadence.`},skill:{n:'Hold the Line',d:c=>`Shields the team for ${n0(S.shield(c))}, 2 turns. Hitting a shield costs the boss ${n0(S.line(c))} Cadence.`},ult:{n:'Faultline',d:c=>`260% DEF (${n0(stat(c,'def')*2.6)}). Drains ${n0(45*(1+stat(c,'dis')/100))} Cadence, then ${n0(12*(1+stat(c,'dis')/100))} after each of the boss's next 2 turns.`},pas:{n:'Heavy Hands',d:c=>`Disruption also lengthens Falter's delay, now ${n0(30*(1+stat(c,'dis')/100))}% of a turn.`}},
 hex:{basic:{n:'Static',d:c=>`80% ATK (${n0(stat(c,'atk')*.8)}). ${n0(S.slow(c)*100)}% chance to slow the boss by 15% for 2 turns.`},skill:{n:'Quicken',d:c=>`An ally acts next, with +${n0(S.qa(c))}% ATK and +${n0(S.qs())}% SPD for 2 turns.`},ult:{n:'Overture',d:()=>`Moves both allies forward half a turn, clears their debuffs, and gives +20% CRIT Rate and +40% CRIT DMG for 2 turns.`},pas:{n:'Unbothered',d:()=>`Resisting a debuff refunds 1 skill point, once per turn. Each ally can only be pulled forward once between Hex's turns.`}}};
const PH=[0,{spd:96,cad:90,slam:.27},{spd:110,cad:110,slam:.25},{spd:122,cad:125,slam:.23}];
/* hit: [wind-up seconds, fist, damage multiplier, red?] */
const MOVES=[0,
 [{n:'Knell',h:[[.75,0,.8],[.7,1,.8]]},{n:'Three Strikes',h:[[.75,0,.65],[.6,1,.65],[.95,0,.8]],mf:1}],
 [{n:'Late Knell',h:[[.6,0,.6],[.45,1,.6],[1.15,0,.95]],mf:1},{n:'Undertow',team:1,h:[[1.1,2,.75,1]]},{n:'Crosscut',h:[[.55,1,.6],[.8,0,.6,1],[.5,1,.7]]}],
 [{n:'Alarm',h:[[.5,0,.5],[.36,1,.5],[.36,0,.5],[.95,1,.9]]},{n:'Undertow',team:1,h:[[.8,2,.6,1],[1,2,.6,1]]},{n:'Broken Meter',h:[[.45,1,.5],[.85,0,.5],[.38,1,.5],[.38,0,.5],[1.1,1,.9,1]],mf:1}]];
/* ---------- fight state ---------- */
let parts=[],pops=[],fx=[],shake=0,cam={x:200,y:112,z:1},ultQ=[],pick=null,fightId=0;
const mkHero=id=>{const c={id,buffs:[],x:DEF[id].x,y:DEF[id].y,shield:0,shT:0,e:40,dist:10000,flash:0,po:{...POSE[id].idle},alive:true,flow:0,edge:0,pulled:false,ref:false,spr:c0[id]};c.hp=stat(c,'hp');return c},c0={};
for(const i of IDS)c0[i]=new Spr(130,100);
const bspr=new Spr(W,H);
function reset(){fightId++;waits=[];tweens=[];parts=[];pops=[];fx=[];ultQ=[];pick=null;freeze=0;cam={x:200,y:112,z:1};
 for(const i of IDS)G.h[i]=mkHero(i);G.boss={hp:10000,max:10000,cad:90,maxCad:90,phase:1,falter:false,atk:430,def:60,dist:10000,slow:0,mark:0,ground:0,charge:0,mv:0,cut:false,late:0};
 Object.assign(B,{sway:0,lean:0,flash:0,gl:[0,0]});B.f=REST.map(p=>({...p}));G.sp=3;G.active=null;G.busy=false;G.log={parry:0,dodge:0,hurt:0,turns:0};react.on=false}
const react={on:false,tg:[],press:null,lock:0};
const alive=()=>IDS.map(i=>G.h[i]).filter(c=>c.alive);
const bossSpd=()=>PH[G.boss.phase].spd*(G.boss.slow>0?.85:1);
const spdOf=u=>u===G.boss?bossSpd():stat(u,'spd');
const pose=(c,n,d=.14,e='out')=>tween(c.po,POSE[c.id][n],d,e);
const pop=(x,y,s,c='#fff6ea',z=30,d=.95)=>pops.push({x:x+rnd(6,-6),y,s,c,z,t:now,d});
function burst(x,y,c,n=16,v=90,g=160){for(let i=0;i<n;i++){const a=rnd(6.28),s=rnd(v,v*.2);parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-20,g,l:rnd(.6,.2),c:Array.isArray(c)?c[i%c.length]:c,s:Math.random()>.6?2:1})}}
const quake=v=>{if(!calm)shake=Math.max(shake,v)};
const look=(x,y,z,d=.35)=>calm?Promise.resolve():tween(cam,{x,y,z},d,'io');
const home=()=>look(200,112,1,.4);
function say(s,d=1.3){$('say').textContent=s;const t=now;sayT=now+d}let sayT=0;
const energy=(c,v)=>{if(c.alive)c.e=Math.min(DEF[c.id].maxE,c.e+v*stat(c,'er')/100)};
function drain(v){const b=G.boss;if(b.falter||b.hp<=0)return;b.cad=Math.max(0,b.cad-v);if(b.cad<=0)falter()}
function falter(){const b=G.boss,bs=G.h.bastion,d=3000*(1+(bs.alive?stat(bs,'dis')/100:0));b.falter=true;if(G.active===b){b.late+=d;b.cut=true}else b.dist+=d;
 if(b.charge){b.charge=0;say('Falter! Final Peal cancelled',1.8)}else say('Falter!',1.5);SFX.falter();freeze=.12;quake(9);burst(B.x,110,['#ffe9a6','#ff7a45','#fff6ea'],50,170);fx.push({k:'ring',x:B.x,y:110,c:'#fff6ea',t:now,d:.6,r:120});for(const i of[0,1])tween(B.f[i],{x:REST[i].x,y:182},.4,'in')}
function deal(c,val,o={}){const b=G.boss;if(b.hp<=0)return;
 let cr=stat(c,'cr')+(o.cr||0),cd=stat(c,'cd');if(c.id==='vesper')cr+=c.flow*25+c.edge*20;if(o.over)cd+=Math.max(0,cr-100)*2;
 const crit=Math.random()*100<cr;let raw=val;if(b.mark>0&&!o.sets){raw+=stat(G.h.vesper,'atk')*.4;b.mark--}
 let v=raw*100/(100+b.def)*(crit?1+cd/100:1)*(b.falter?1.2:.65);v=n0(v);b.hp=Math.max(0,b.hp-v);
 if(c.id==='vesper'){if(crit){c.edge=0;energy(c,5);if(gear.vesper===1)heal(c,v*.06)}else if(gear.vesper===0)c.edge=Math.min(4,c.edge+1)}
 B.flash=now+.07;pop(B.x-14,96,crit?v+'!':v,crit?'#ffd15c':'#fff6ea',crit?46:32);burst(B.x-24,118,[DEF[c.id].col,'#fff6ea'],o.big?40:16,o.big?190:110);SFX[o.big?'heavy':'hit']();freeze=o.big?.13:.055;quake(o.big?10:4);B.lean=o.big?22:9;tween(B,{lean:0},.5);
 drain(o.cad||0)}
function heal(c,v){if(!c.alive)return;v=Math.min(n0(v),stat(c,'hp')-c.hp);if(v>=1){c.hp+=v;pop(c.x,c.y-50,'+'+n0(v),'#9be88f',26)}}
const buff=(c,b)=>{c.buffs=c.buffs.filter(x=>x.n!==b.n);c.buffs.push(b)};
const pull=(c,p)=>{if(c.pulled||!c.alive)return false;c.pulled=true;c.dist=Math.max(0,c.dist-10000*p);return true};
const dash=async(c,x,y=182)=>{SFX.whoosh();pose(c,'wind',.16);look(260,120,1.3);await tween(c,{x,y},.24,'io')};
const back=async c=>{pose(c,'idle',.25);home();await tween(c,{x:DEF[c.id].x,y:DEF[c.id].y},.28,'io')};
const slash=(x,y,r,a0,a1,c)=>fx.push({k:'arc',x,y,r,a0,a1,c,t:now,d:.22});
const DO={
 vesper:{async basic(c){await dash(c,236);await wait(.08);pose(c,'strike',.07);await wait(.05);fx.push({k:'beam',x:250,y:c.y-34,x1:312,c:'#ffc0c8',t:now,d:.16});deal(c,stat(c,'atk'),{cad:10});c.flow=0;energy(c,20);await wait(.28);await back(c)},
  async skill(c){await dash(c,238);pose(c,'slash',.07);await wait(.05);slash(272,140,34,-2.2,.9,'#ff7f9f');SFX.whoosh();await wait(.12);pose(c,'wind',.1);await wait(.14);pose(c,'strike',.06);await wait(.05);slash(280,140,40,2.4,-.8,'#ffc0c8');deal(c,stat(c,'atk')*1.6,{cad:15,sets:1});c.flow=0;G.boss.mark=3;pop(B.x,76,'Seam opened','#f0668c',22,1.2);energy(c,30);await wait(.3);await back(c)},
  async ult(c){pose(c,'cast',.2);SFX.cast();fx.push({k:'dark',t:now,d:1.6});look(c.x,c.y-30,1.9,.4);burst(c.x,c.y-30,['#f0668c','#ffc0c8'],40,80,-60);await wait(.65);look(270,120,1.35,.2);pose(c,'wind',.08);await tween(c,{x:350,y:184},.12,'in');for(let i=0;i<6;i++){slash(B.x+rnd(16,-16),120+rnd(22,-22),rnd(60,34),rnd(6),rnd(6)+2.4,i%2?'#ffc0c8':'#f0668c');SFX.whoosh();await wait(.07)}pose(c,'strike',.05);await wait(.25);deal(c,stat(c,'atk')*3.8,{cad:25,big:1,over:1});c.flow=0;await wait(.5);await back(c)}},
 bastion:{async basic(c){await dash(c,244,190);await wait(.1);pose(c,'strike',.07,'in');await wait(.06);fx.push({k:'ring',x:282,y:140,c:'#ffd98a',t:now,d:.25,r:26});deal(c,S.bas(c),{cad:15*(1+stat(c,'dis')/100)});energy(c,20);await wait(.3);await back(c)},
  async skill(c){pose(c,'cast',.18);look(110,150,1.35);await wait(.25);pose(c,'slash',.08,'in');await wait(.08);SFX.heavy();quake(5);const v=S.shield(c);for(const a of alive()){a.shield=Math.max(a.shield,v);a.shT=2;fx.push({k:'ring',x:a.x,y:a.y-22,c:'#ffd98a',t:now,d:.5,r:32});pop(a.x,a.y-52,'Shield '+n0(v),'#ffd98a',22);if(gear.bastion===1)heal(a,stat(c,'hp')*.02)}energy(c,30);await wait(.6);pose(c,'idle',.3);await home()},
  async ult(c){pose(c,'cast',.2);SFX.cast();fx.push({k:'dark',t:now,d:1.5});look(c.x,c.y-30,1.9,.4);burst(c.x,c.y-30,['#f2ad4a','#ffd98a'],40,80,-60);await wait(.6);look(250,130,1.2,.3);pose(c,'wind',.1);tween(c,{x:235},.36,'lin');await tween(c,{y:100},.2,'out');await tween(c,{y:192},.14,'in');pose(c,'slash',.05);fx.push({k:'crack',x:240,y:192,t:now,d:1.2});for(let i=0;i<5;i++)burst(245+i*18,192,['#4a1d3c','#ffd98a','#a63f5e'],10,150);G.boss.ground=2;deal(c,stat(c,'def')*2.6,{cad:45*(1+stat(c,'dis')/100),big:1});await wait(.6);await back(c)}},
 hex:{async basic(c){pose(c,'wind',.16);look(200,112,1.1);await wait(.2);pose(c,'strike',.07);SFX.cast();const o={x:c.x+24,y:c.y-36};fx.push({k:'orb',o,c:'#5fd0bb',t:now,d:.32});await tween(o,{x:285,y:125},.3,'in');deal(c,stat(c,'atk')*.8,{cad:8});if(Math.random()<S.slow(c)&&G.boss.hp>0){G.boss.slow=2;pop(B.x,74,'Slowed','#5fd0bb',22,1.2)}else pop(B.x,74,'Resisted','#cba9b4',20,1);energy(c,20);await wait(.25);pose(c,'idle',.25);await home()},
  async skill(c,t){pose(c,'cast',.2);SFX.cast();look((c.x+t.x)/2,150,1.4);await wait(.35);fx.push({k:'orb',o:t,oy:-24,c:'#5fd0bb',t:now,d:.3},{k:'ring',x:t.x,y:t.y-22,c:'#d6fff0',t:now,d:.5,r:34});const ok=pull(t,1);if(ok)t.first=now;buff(t,{n:'Quicken',t:2,atk:S.qa(c),spd:S.qs()});pop(t.x,t.y-54,ok?'Acts next':'Boosted','#5fd0bb',24);burst(t.x,t.y-10,['#5fd0bb','#d6fff0'],24,60,-120);energy(c,30);if(gear.hex===0)c.late=2000;await wait(.5);pose(c,'idle',.25);await home()},
  async ult(c){pose(c,'cast',.2);SFX.cast();fx.push({k:'dark',t:now,d:1.3});look(c.x,c.y-34,1.9,.4);burst(c.x,c.y-34,['#5fd0bb','#d6fff0'],50,90,-60);await wait(.7);look(100,150,1.4,.3);await wait(.2);SFX.bell();for(const a of alive())if(a!==c){const ok=pull(a,.5);a.buffs=a.buffs.filter(b=>!b.bad);buff(a,{n:'Overture',t:2,cr:20,cd:40});fx.push({k:'ring',x:a.x,y:a.y-22,c:'#d6fff0',t:now,d:.6,r:40});pop(a.x,a.y-54,ok?'Pulled forward':'Boosted','#5fd0bb',22);burst(a.x,a.y-10,['#5fd0bb','#d6fff0'],24,60,-120)}await wait(.7);pose(c,'idle',.25);await home()}}};
/* ---------- defending in real time ---------- */
const PW=.11,DW=.28,GR=.034;
function press(k){if(!react.on||paused||now<react.lock)return;react.press={k,t:now};react.lock=now+.42;
 for(const c of react.tg)if(c.alive){if(k==='parry')pose(c,'guard',.05);else{pose(c,'wind',.06);tween(c,{x:DEF[c.id].x-22},.09).then(()=>c.alive&&tween(c,{x:DEF[c.id].x},.2,'io'))}}}
function judge(ti,red){const p=react.press;react.press=null;if(!p)return'hit';const e=ti-p.t;if(p.k==='parry')return!red&&e<=PW?'parry':'miss';return e<=DW?'dodge':'hit'}
function hurt(c,mult,miss){const b=G.boss;let v=b.atk*mult*100/(100+stat(c,'def'))*(miss?1.25:1)*(b.slow>0&&gear.hex===1?.92:1);v=n0(v);if(c.shield>0){const a=Math.min(c.shield,v);c.shield-=a;v-=a;const bs=G.h.bastion;pop(c.x+8,c.y-58,'Blocked '+n0(a),'#ffd98a',20);drain(S.line(bs))}
 c.hp=Math.max(0,c.hp-v);G.log.hurt+=v;c.flash=now+.08;if(v>0)pop(c.x,c.y-46,v,'#ff8a78',32);energy(c,8);pose(c,'hit',.05).then(()=>c.alive&&react.on&&pose(c,'idle',.3));
 if(c.hp<=0){c.alive=false;c.shield=0;c.buffs=[];pose(c,'down',.4);pop(c.x,c.y-30,'Down','#ff6a5a',34,1.4);if(c.id==='vesper')G.boss.mark=0}}
function debuff(c){if(!c.alive)return;const ch=1.1*(1-stat(c,'res')/100);if(Math.random()<ch){buff(c,{n:'Muffled',t:2,atk:-25,bad:1});pop(c.x,c.y-62,'Muffled','#cba9b4',20,1.2)}else{pop(c.x,c.y-62,'Resisted','#d6fff0',20,1.2);if(c.id==='hex'&&!c.ref){c.ref=true;G.sp=Math.min(SP_MAX,G.sp+1)}}}
async function strike(h,tg,team){const[wind,arm,mult,red]=h,sl=PH[G.boss.phase].slam,arms=arm===2?[0,1]:[arm];
 for(const i of arms)tween(B.f[i],{x:arm===2?B.x+(i?30:-60):(i?300:262),y:arm===2?38:70+i*8},wind*.6);tween(B,{lean:10},wind*.6);await wait(wind);
 if(!alive().length)return false;const t0=now;for(const i of arms){B.gl[i]=red?2:1;fx.push({k:'star',o:B.f[i],c:red?'#ff4a3a':'#ffffff',t:now,d:.2})}SFX[red?'red':'glint']();tween(B,{lean:-16},sl,'in');
 const p=team?{x:0,y:190}:{x:tg[0].x+14,y:tg[0].y-24};for(const i of arms)tween(B.f[i],team?{x:190+i*34,y:186}:p,sl,'in');
 await wait(sl);const ti=t0+sl;await wait(GR);B.gl=[0,0];const r=judge(ti,red);
 if(r==='parry'){react.lock=0;SFX.parry();freeze=.09;quake(5);const c=tg[0];fx.push({k:'ring',x:c.x+16,y:c.y-26,c:'#fff6ea',t:now,d:.3,r:40},{k:'star',o:{x:c.x+16,y:c.y-26},c:'#fff6ea',t:now,d:.25});burst(c.x+16,c.y-26,['#fff6ea',DEF[c.id].col,'#ffd15c'],26,190);pop(c.x+10,c.y-56,'Parry','#fff6ea',30);G.log.parry++;energy(c,5);if(c.id==='vesper')c.flow=Math.min(3,c.flow+1);tween(B.f[arm],{x:p.x+60,y:p.y-34},.2);drain(6)}
 else if(r==='dodge'){react.lock=0;G.log.dodge++;SFX.whoosh();pop(tg[0].x-8,tg[0].y-52,'Dodge','#cba9b4',24);if(team)quake(4)}
 else{if(!team||r)SFX[team?'heavy':'hit']();freeze=.07;quake(team?9:6);if(r==='miss')pop(tg[0].x,tg[0].y-66,red?"Can't parry red":'Mistimed','#ff8a78',20,1.1);for(const c of tg)if(c.alive){hurt(c,mult,r==='miss');burst(c.x+6,c.y-24,['#ff6a5a','#fff6ea'],14,120)}}
 if(team)fx.push({k:'ring',x:206,y:190,c:'#ff7a45',t:now,d:.5,r:190,flat:1});
 return r}
async function bossTurn(){const b=G.boss,short=b.falter;
 if(b.falter){b.falter=false;b.cad=b.maxCad;say('The Bellwarden finds its rhythm');for(const i of[0,1])tween(B.f[i],{...REST[i]},.4);await wait(.7)}
 let m;const L=MOVES[b.phase];
 if(b.phase===3&&!b.charge&&b.mv%4===0){b.mv++;b.charge=1;b.cad=Math.min(b.cad,75);say('Final Peal is charging. Break its Cadence!',2.4);SFX.bell();look(280,110,1.3);B.glow=1;for(let i=0;i<8;i++){const a=i/8*6.28;parts.push({x:B.x+Math.cos(a)*70,y:100+Math.sin(a)*60,vx:-Math.cos(a)*90,vy:-Math.sin(a)*80,l:.7,c:'#ffe9a6',s:2})}await wait(1.3);home();await endBoss();return}
 if(b.charge){b.charge=0;m={n:'Final Peal',team:1,h:[[1.4,2,1.9,1]]}}else m=L[b.mv++%L.length];
 let hits=m.h;if(short&&hits.length>1)hits=hits.slice(0,-1);
 const cs=alive(),tg=m.team?cs:[cs[Math.random()*cs.length|0]];
 say(m.n+(m.team?' · hits everyone':' · '+DEF[tg[0].id].name),1.6);SFX.bell();Object.assign(react,{on:true,tg,press:null,lock:0});ui();
 if(!m.team)look(clamp((tg[0].x+B.x)/2-14,130,220),128,1.22);await wait(.35);
 let clean=true;b.cut=false;let landed='hit';
 for(const h of hits){if(!tg.some(c=>c.alive))break;landed=await strike(h,tg.filter(c=>c.alive),m.team);if(landed!=='parry')clean=false;if(b.cut)break}
 if(m.mf&&(landed==='hit'||landed==='miss'))debuff(tg[0]);
 react.on=false;ui();
 if(!b.falter)for(const i of[0,1])tween(B.f[i],{...REST[i]},.4);tween(B,{lean:0},.4);
 if(clean&&tg[0].alive&&b.hp>0){const c=tg[0];await wait(.12);say('Counter!');await dash(c,240);pose(c,'strike',.06);await wait(.05);slash(276,140,40,-2.2,1,DEF[c.id].col);deal(c,Math.max(stat(c,'atk'),stat(c,'def'))*1.2,{cad:12});await wait(.3);await back(c)}
 for(const c of alive())pose(c,'idle',.3);await wait(.3);home();await endBoss()}
async function endBoss(){const b=G.boss,bs=G.h.bastion;if(b.slow>0)b.slow--;if(b.ground>0){b.ground--;fx.push({k:'crack',x:240,y:192,t:now,d:.8});pop(B.x,150,'Cracked ground','#f2ad4a',20,1);drain(12*(1+stat(bs,'dis')/100))}await wait(.25);b.dist=10000+b.late;b.late=0;B.glow=b.charge?1:.4}
async function phase(){const b=G.boss,p=b.hp/b.max>.6?1:b.hp/b.max>.25?2:3;if(b.hp<=0||p<=b.phase)return;b.cad=b.falter?0:b.cad/b.maxCad*PH[p].cad;b.phase=p;b.maxCad=PH[p].cad;b.mv=0;SFX.bell();SFX.heavy();look(300,110,1.4);say('Phase '+p+(p===3?' · the bell splits':' · the crack widens'),2);burst(B.x,110,['#ff7a45','#ffe9a6'],60,180);quake(10);await wait(1.5);await home()}
/* ---------- turn loop ---------- */
const ask=()=>new Promise(r=>{pick=r;ui()});let askFn=ask;
const next=()=>{const us=[...alive(),G.boss];let u=us[0];for(const v of us){const a=v.dist/spdOf(v),b=u.dist/spdOf(u);if(a<b-1e-9||(Math.abs(a-b)<1e-9&&(v.first||0)>(u.first||0)))u=v}return u};
function forecast(n){const us=[...alive(),G.boss].map(u=>({u,d:u.dist,s:spdOf(u),f:u.first||0})),o=G.active?[G.active]:[];if(G.active){const a=us.find(x=>x.u===G.active);if(a)a.d=10000+(a.u.late||0)}while(o.length<n&&us.length){us.sort((a,b)=>a.d/a.s-b.d/b.s||b.f-a.f);const x=us[0],t=x.d/x.s;for(const y of us)y.d-=t*y.s;x.d=10000;o.push(x.u)}return o}
const over=()=>G.boss.hp<=0||!alive().length;
async function runUlt(c){if(!c.alive||c.e<DEF[c.id].maxE||over())return;c.e=0;energy(c,5);G.busy=true;say(AB[c.id].ult.n,1.4);ui();await DO[c.id].ult(c);G.busy=false;await phase()}
async function drainUlts(){while(ultQ.length&&!over())await runUlt(ultQ.shift())}
async function fight(){reset();const id=fightId;G.on=true;$('over').hidden=true;document.body.classList.remove('title');SFX.bell();say('The Bellwarden wakes',1.8);ui();await wait(1.4);
 while(!over()){await drainUlts();if(over())break;const u=next(),t=u.dist/spdOf(u);for(const v of[...alive(),G.boss])v.dist=Math.max(0,v.dist-t*spdOf(v));G.active=u;u.first=0;G.log.turns++;
  if(u===G.boss){G.busy=true;ui();await bossTurn();G.busy=false}
  else{if(u.id==='hex'){for(const c of alive())c.pulled=false}u.ref=false;u.late=0;
   for(;;){const a=await askFn(u);pick=null;if(a.k==='ult'){await runUlt(G.h[a.c]);if(over())break;continue}
    if(a.k==='skill'&&(G.sp<1))continue;G.sp=clamp(G.sp+(a.k==='basic'?1:-1),0,SP_MAX);G.busy=true;ui();u.dist=10000;await DO[u.id][a.k](u,a.t);u.dist+=u.late;u.late=0;G.busy=false;break}
   u.buffs=u.buffs.filter(b=>{if(b.fresh!==u&&--b.t<=0)return false;return true});if(u.shT>0&&--u.shT===0)u.shield=0}
  G.active=null;ui();if(over())break;await phase();await wait(.1)}
 G.on=false;react.on=false;ui();const win=G.boss.hp<=0;
 if(win){say('');SFX.heavy();SFX.bell();for(let i=0;i<5;i++){burst(B.x+rnd(30,-30),110+rnd(40,-40),['#ffe9a6','#ff7a45','#fff6ea'],50,200);quake(10);await wait(.2)}for(const c of alive())pose(c,'cast',.4)}await wait(1);
 if(id!==fightId)return;$('ot').textContent=win?'The bell is silent':'The bell tolls on';$('op').textContent=`${G.log.turns} turns, ${G.log.parry} parries, ${G.log.dodge} dodges, ${n0(G.log.hurt)} damage taken.`;$('oq').textContent=win?'Swap weapons in Characters and try another build.':'Dodging is safer than parrying. Save ultimates for when it Falters, and break it while Final Peal charges.';$('over').hidden=false}
