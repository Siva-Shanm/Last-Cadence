'use strict';
const $=i=>document.getElementById(i),W=400,H=225,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rnd=(a=1,b=0)=>b+Math.random()*(a-b),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
/* ---------- settings: they belong to this device, not to a save. settings.js has the window ---------- */
/* vol 0 to 1, shake 1/0, soft: weaker full-screen flashes, quality auto/high/low, bg: title picture auto/road/fire, speed: how fast attacks play out */
const SET={vol:.8,mus:.6,shake:1,soft:0,quality:'auto',bg:'auto',speed:1,text:1,sig:1};try{Object.assign(SET,JSON.parse(localStorage.getItem('lastcadence.settings')))}catch(e){}
/* ---------- clock, waits, tweens: everything runs on game time ---------- */
let now=0,freeze=0,paused=false,waits=[],tweens=[],speed=1,hold=false,tick=null;
const wait=s=>new Promise(r=>waits.push({t:now+s,r}));
const EZ={out:t=>1-(1-t)**3,in:t=>t*t*t,io:t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2,lin:t=>t};
function tween(o,to,d,e='out'){tweens=tweens.filter(w=>w.o!==o||!Object.keys(to).some(k=>k in w.to));
 const from={};for(const k in to)from[k]=o[k];return new Promise(r=>tweens.push({o,to,from,s:now,d,e,r}))}
function step(dt){
 if(paused||hold)return;if(freeze>0){freeze-=dt;return}
 /* the speed setting never touches a defence, a lesson or a choice */if(speed===1&&SET.speed>1&&G.busy&&!react.on)dt*=SET.speed;dt*=speed;now+=dt;if(tick)tick();
 for(const w of tweens){const t=clamp((now-w.s)/w.d,0,1),e=EZ[w.e](t);for(const k in w.to)w.o[k]=lerp(w.from[k],w.to[k],e);if(t>=1){w.done=1;w.r()}}
 tweens=tweens.filter(w=>!w.done);
 const due=waits.filter(w=>w.t<=now);if(due.length){waits=waits.filter(w=>w.t>now);due.forEach(w=>w.r())}
 for(const p of parts){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.g||0)*dt}parts=parts.filter(p=>p.l>0);
 pops=pops.filter(p=>now-p.t<p.d);fx=fx.filter(f=>now-f.t<f.d);shake=Math.max(0,shake-dt*22);whiteout=Math.max(0,whiteout-dt*4)}
/* ---------- sound ---------- */
let ac,mute=false;const out=()=>{const g=ac.vol=ac.vol||ac.createGain();if(!g.on){g.on=1;/* a limiter, so a crowd of hits never crackles */const l=ac.createDynamicsCompressor();l.threshold.value=-3;l.knee.value=2;l.ratio.value=20;l.attack.value=.002;l.release.value=.12;g.connect(l).connect(ac.destination)}g.gain.value=SET.vol*1.25;return g};
function tone(f,d,v=.12,type='sine',to){if(!ac||mute)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(out());o.start(t);o.stop(t+d)}
function noise(d,v=.2,f=1200){if(!ac||mute)return;const n=ac.sampleRate*d|0,b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n)**2;const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;q.type='lowpass';q.frequency.value=f;g.gain.value=v;s.connect(q).connect(g).connect(out());s.start()}
const SFX={gold(){tone(784,.16,.12,'triangle');setTimeout(()=>tone(1175,.16,.12,'triangle'),70);setTimeout(()=>tone(1568,.3,.12,'triangle'),140)},coin(){tone(1320,.08,.08,'square');setTimeout(()=>tone(1760,.18,.07,'square'),70)},chest(){noise(.3,.25,500);[330,440,554,660].forEach((f,i)=>setTimeout(()=>tone(f,.5,.09,'triangle'),180+i*90))},pick(){tone(660,.12,.1,'triangle',990)},hit(){noise(.16,.35,1800);tone(150,.15,.2,'square',50)},heavy(){noise(.4,.5,700);tone(90,.45,.35,'sine',35)},parry(){tone(1900,.35,.14,'triangle');tone(2850,.25,.08);noise(.06,.2,8000)},glint(){tone(1250,.11,.13,'square')},red(){tone(330,.22,.15,'sawtooth',220)},bell(){[110,221,277,415,560].forEach((f,i)=>tone(f,2.2-i*.3,.1/(1+i*.4)))},cast(){tone(420,.4,.09,'triangle',980)},caw(){tone(620,.09,.07,'sawtooth',380);setTimeout(()=>tone(700,.13,.07,'sawtooth',330),90);noise(.2,.1,2600)},sing(){[660,880,1320].forEach((f,i)=>setTimeout(()=>tone(f,.4,.07,'triangle'),i*70))},whoosh(){noise(.18,.12,3000)},falter(){[660,440,220,110].forEach((f,i)=>tone(f,.9,.1,'triangle',f/2));noise(.6,.4,900)}};
/* ---------- pixel rasteriser: shapes shade themselves, light from the right ---------- */
const hex=h=>{const n=parseInt(h.slice(1),16);return(255<<24|(n&255)<<16|(n>>8&255)<<8|n>>16)>>>0};
const R=(...a)=>a.map(hex);
const INK=hex('#1c0d1b'),WHITE=hex('#fff6ea'),EM=new Set();
class Spr{
 constructor(w,h){this.w=w;this.h=h;this.c=document.createElement('canvas');this.c.width=w;this.c.height=h;this.g=this.c.getContext('2d',{willReadFrequently:true});this.im=this.g.createImageData(w,h);this.d=new Uint32Array(this.im.data.buffer);this.e=document.createElement('canvas');this.e.width=w;this.e.height=h;this.eg=this.e.getContext('2d');this.ei=this.eg.createImageData(w,h);this.ed=new Uint32Array(this.ei.data.buffer)}
 clear(){this.d.fill(0);this.n=(this.n||0)+1}
 px(x,y,c){x|=0;y|=0;if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=c}
 cap(x0,y0,x1,y1,r0,r1,m){const r=Math.max(r0,r1)+1,dx=x1-x0,dy=y1-y0,L=dx*dx+dy*dy||1;
  for(let y=Math.floor(Math.min(y0,y1)-r);y<=Math.max(y0,y1)+r;y++)for(let x=Math.floor(Math.min(x0,x1)-r);x<=Math.max(x0,x1)+r;x++){const t=clamp(((x-x0)*dx+(y-y0)*dy)/L,0,1),rr=lerp(r0,r1,t),ax=x-x0-dx*t,ay=y-y0-dy*t;if(ax*ax+ay*ay<=rr*rr){const s=(ax*.65-ay*.6)/rr;this.px(x,y,m[s>.38?2:s<-.3?0:1])}}}
 ell(cx,cy,rx,ry,m){for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const a=(x-cx)/rx,b=(y-cy)/ry;if(a*a+b*b<=1){const s=a*.65-b*.6;this.px(x,y,m[s>.38?2:s<-.3?0:1])}}}
 poly(p,m){let a=1e9,b=-1e9;for(const q of p){a=Math.min(a,q[1]);b=Math.max(b,q[1])}
  for(let y=Math.ceil(a);y<=b;y++){const xs=[];for(let i=0;i<p.length;i++){const u=p[i],v=p[(i+1)%p.length];if((u[1]<=y)!==(v[1]<=y))xs.push(u[0]+(y-u[1])/(v[1]-u[1])*(v[0]-u[0]))}xs.sort((i,j)=>i-j);
   for(let i=0;i+1<xs.length;i+=2){const l=Math.round(xs[i]),r=Math.round(xs[i+1]);for(let x=l;x<=r;x++){const f=(x-l)/(r-l||1);this.px(x,y,m[f>.74?2:f<.36?0:1])}}}}
 line(x0,y0,x1,y1,c,w=1){const n=Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0)))||1;for(let i=0;i<=n;i++){const x=Math.round(lerp(x0,x1,i/n)),y=Math.round(lerp(y0,y1,i/n));for(let k=0;k<w;k++)this.px(x,y+k,c)}}
 done(flash){const{d,w,h}=this,o=[];for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;if(!d[i]&&((d[i-1])||(d[i+1])||(d[i-w])||(d[i+w])))o.push(i)}const e=this.ed;e.fill(0);let lc=0,lg=false;for(let i=0;i<d.length;i++){const c=d[i];if(!c)continue;if(c!==lc){lc=c;lg=EM.has(c)}if(lg)e[i]=c}for(const i of o)d[i]=INK;if(flash)for(let i=0;i<d.length;i++)if(d[i]){if(flash===2)/* the biggest ones only turn pale, or every hit would light up the whole screen */d[i]=(0xff000000|((d[i]>>>1&0x7f7f7f)+0x6f6f6f))>>>0;else d[i]=e[i]=WHITE}if(this.gh)this.spirit(d,e,w,h);this.g.putImageData(this.im,0,0);this.eg.putImageData(this.ei,0,0)}
 /* the see-through layer, drawn with ghost(): crow and wings. Same shapes, lit rim, no ink outline */
 spirit(d,e,w,h){const{d:b,rim,al,behind}=this.gh,mix=(u,v,a)=>{let o=0xff000000;for(const s of[0,8,16])o=(o|((u>>>s&255)*a+(v>>>s&255)*(1-a)&255)<<s)>>>0;return o};this.gh=null;
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x,on=b[i],edge=!on&&(b[i-1]||b[i+1]||b[i-w]||b[i+w]);if(!on&&!edge||behind&&d[i])continue;const c=on||rim,solid=!edge&&EM.has(c),a=solid?1:edge?.8:al;d[i]=d[i]?mix(c,d[i],a):(c&0xffffff|Math.round(a*255)<<24)>>>0;if(edge||solid)e[i]=(c&0xffffff|(edge?0x50:0xff)<<24)>>>0}}
}
const ghost=(s,o={})=>{const G=s.gs=s.gs||new Spr(s.w,s.h);if(!s.gh)G.clear();return s.gh=Object.assign(G,{rim:KP.rim[0],al:.86,behind:false},o)};
const pt=(p,a,l)=>[p[0]+Math.sin(a*Math.PI/180)*l,p[1]+Math.cos(a*Math.PI/180)*l];
