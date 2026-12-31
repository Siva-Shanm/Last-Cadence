/* ---------- the moves of the four newest heroes ----------
   A move is a clip: a function of its own time that says how the hero stands and paints the rest into one picture (MV[name](T, o)).
   The rules run next to it on the same game clock: play() starts a clip and calls the hits at their moments. Nothing here is needed for a fight to be worked out, only to be seen */
const MV={},CL=new Spr(W,H);
/* where the clip takes place. HX, FL: the hero's own spot. Fx, Fy, Fl: the target's middle and floor. ALLF: every enemy as {x, y, l} */
let HX=0,FL=186,Fx=290,Fy=140,Fl=186,ALLF=[],WHO=null,ECHO=[];
const EPOOL=[];
const spotOf=f=>{const s=spot(f);return{x:s.cx-(f.d.boss?18:3),y:s.cy+(f.d.boss?18:0),l:f.d.boss?186:f.y,y0:f.y,f}};
/* cues: [moment, what happens]. Returns when the clip is over */
async function play(c,name,len,cues=[],o={}){const l=foes().map(spotOf),t=tgt();c.clip={t0:now,len,name,o,F:l,f:l.find(s=>s.f===t)||l[0]||{x:290,y:140,l:186},v:gear[c.id]};let T=0;
 for(const[a,f]of cues.filter(Boolean).sort((a,b)=>a[0]-b[0])){if(a>T){await wait(a-T);T=a}f()}if(len>T)await wait(len-T);c.clip=null}
const L4=(()=>{const{at,bit,on,E}=(()=>{
 const E={lin:k=>k,out:k=>1-Math.pow(1-k,3),io:k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,in:k=>k*k*k},
 mix=(a,b,k)=>{const o={...b};if(a.lift||b.lift)o.lift=lerp(a.lift||0,b.lift||0,k);for(const q in a){if(typeof a[q]==='number'&&typeof(b[q]??(q==='pull'||q==='wind'||q==='up'||q==='x'?0:undefined))==='number')o[q]=lerp(a[q],b[q]??0,k);else if(Array.isArray(a[q])&&Array.isArray(b[q]))o[q]=a[q].map((v,i)=>Array.isArray(v)?[lerp(v[0],b[q][i][0],k),lerp(v[1],b[q][i][1],k)]:lerp(v,b[q][i],k))}return o},
 at=(keys,T)=>{let i=0;while(i+1<keys.length&&keys[i+1][0]<=T)i++;const a=keys[i],b=keys[i+1];if(!b)return{...a[1]};const k=E[b[2]||'io'](clamp((T-a[0])/(b[0]-a[0]),0,1));return mix(a[1],b[1],k)};
 return{at,E,bit:(T,a,b)=>clamp((T-a)/(b-a),0,1),on:(T,a,b)=>T>=a&&T<b}})();
const{K,M,add,curve}=NH,PI=Math.PI,WHT=WHITE,V=K.fire,L=K.lil,GOLD=R('#d98a2c','#ffc95a','#fff0b8');for(const c of GOLD)EM.add(c);const polar=(p,a,l)=>pt(p,a,l),L3=NH.L3;
/* the painter's tools from the approved clips */
const ring=(s,x,y,r,c,sq=1,w=1)=>{const n=Math.ceil(r*7);for(let i=0;i<n;i++){const a=i/n*6.283;for(let k=0;k<w;k++)s.px(x+Math.cos(a)*(r-k),y+Math.sin(a)*(r-k)*sq,c)}};
const burst=(s,x,y,T,t0,n,cols,sp=90,life=.45,len=6)=>{const u=T-t0;if(u<0||u>life)return;const k=u/life;for(let i=0;i<n;i++){const a=i*2.399,v=sp*(.4+(i*37%10)/12),d=v*u*(1.7-k),px=x+Math.cos(a)*d,py=y+Math.sin(a)*d+40*u*u,z=len*(1-k);s.line(px,py,px-Math.cos(a)*z,py-Math.sin(a)*z,cols[Math.min(cols.length-1,Math.floor(k*cols.length))])}};
const star=(s,x,y,r,c)=>{for(const a of[0,90,180,270])s.poly([polar([x,y],a-90,r*.16),polar([x,y],a,r),polar([x,y],a+90,r*.16)],M(c));for(const a of[45,135,225,315])s.line(x,y,...polar([x,y],a,r*.5),c)};
const slash=(s,x,y,a,l,w,k,m)=>{/* thin crescent that opens then dies */const g=Math.sin(Math.min(1,k)*PI),A=[],B=[];for(let i=0;i<=16;i++){const u=i/16,q=polar([x,y],a,(u-.5)*l*Math.min(1,k*3)),b=Math.sin(u*PI)*w*g;A.push(polar(q,a+90,b));B.push(polar(q,a-90,b*.35))}s.poly([...A,...B.reverse()],m)};
const arrow=(s,x,y,a,l,fat=1)=>{const q=NH.Q([x,y],a);for(let i=0;i<4;i++)s.line(...q(-l*(1-i*.2)),...q(0),V[Math.min(2,i)]);if(fat>1){s.line(...q(-l*.6,-1),...q(-2,-1),V[1]);s.line(...q(-l*.6,1),...q(-2,1),V[1])}s.poly([q(-4*fat,-2*fat),q(5*fat,0),q(-4*fat,2*fat),q(-2*fat,0)],V)};
/* arrow that flies from A to B between t0 and t0+d, then bursts. bow = how far it curves */
const shot=(s,A,B,T,t0,d,o={})=>{const u=(T-t0)/d;if(u>=0&&u<1){const f=k=>[lerp(A[0],B[0],k),lerp(A[1],B[1],k)-Math.sin(k*PI)*(o.bow||0)],p=f(u),q=f(Math.max(0,u-.05)),a=Math.atan2(p[0]-q[0]||B[0]-A[0],p[1]-q[1]||.001)*180/PI;if(o.bow){for(let i=0;i<16;i++){const k=u-i*.018;if(k>0){const z=f(k);s.ell(...z,1.6-i*.09,1.6-i*.09,M(V[i<4?2:i<9?1:0]))}}}arrow(s,...p,a,o.bow?6:46,o.fat||1)}
 if(T>=t0&&T<t0+.16&&!o.quiet){const k=(T-t0)/.16;for(const g of[-1,1])for(let i=0;i<4;i++)s.line(A[0]+4-i*3,A[1]+g*(5+k*13+i),A[0]-2-i*3-k*5,A[1]+g*(7+k*16+i),V[2])}
 const h=T-t0-d;if(h>=0){const z=o.big||1;burst(s,...B,T,t0+d,14*z,[WHT,V[2],V[1],V[0]],70*z,.4,5*z);if(h<.1)star(s,...B,(9+h*60)*z,V[2]);if(z>1&&h<.35)for(const w of[0,.07])if(h>w)ring(s,...B,(h-w)*150,V[w?0:1],1,2)}};
/* the path a swung blade has just covered: hand, where it pointed a moment ago, where it points now */
const sweep=(s,h,w0,w1,r1=61,th=17,m=L)=>{const d=clamp(w1-w0,-210,210);if(Math.abs(d)<9)return;const A=[],B=[],n=18;for(let i=0;i<=n;i++){const u=i/n,w=w1-d*(1-u);A.push(polar(h,w,r1));B.push(polar(h,w,r1-th*Math.pow(u,.8)))}s.poly([...A,...[...B].reverse()],M(m[0]));for(let i=0;i<n;i++){s.line(...A[i],...A[i+1],m[i>n*.45?2:1]);if(i>n*.3)s.line(...L3(A[i],B[i],.45),...L3(A[i+1],B[i+1],.45),m[1])}};
/* sparks thrown one way */
const cone=(s,x,y,T,t0,dir,spread,n,cols=[WHT,L[2],L[1],L[0]],sp=190,life=.4,len=11)=>{const u=T-t0;if(u<0||u>life)return;const k=u/life;for(let i=0;i<n;i++){const a=dir+((i*.618%1)-.5)*spread,v=sp*(.35+(i*37%10)/11),q=polar([x,y],a,v*u*(1.6-k*.8)),e=polar(q,a+180,len*(1-k)*(.5+(i%3)*.4));s.line(q[0],q[1]+70*u*u,e[0],e[1]+70*u*u,cols[Math.min(cols.length-1,Math.floor(k*cols.length))])}};
const DUST=R('#6a5a94','#9a8ac0','#d2c6ea'),dust=(s,x,T,t0,dir,n=9,col=DUST,fl=FL)=>{const u=T-t0;if(u<0||u>.55)return;const k=u/.55;for(let i=0;i<n;i++){const v=(20+i*37%40)*E.out(k),r=(1.4+i%3)*(1-k)*(k<.15?k/.15:1);if(r>.3)s.ell(x+dir*v,fl-1.5-(i%4)*5*k-r*.5,r,r*.8,col)}};
/* the great eye in the sky. e: open 0-1 */
const sky=(s,x,y,e,t,z=1,blink=0)=>{const R0=76*z,h=k=>Math.sin(PI*k)*(1.2+30*z*e),A=[],B=[];for(let i=0;i<=40;i++){const k=i/40,X=x-R0+k*R0*2;A.push([X,y-h(k)-(k-.5)*5]);B.push([X,y+h(k)*.8-(k-.5)*5])}
 for(let i=1;i<10;i++){const k=i/10,g=Math.sin(PI*k),l=(9+17*g)*z*(.35+.65*e);for(const[u,P]of[[-1,A],[1,B]]){const q=P[Math.round(k*40)],lean=(k-.5)*26;s.poly([[q[0]-3.4*z,q[1]],[q[0]+lean*z,q[1]+u*l*(u>0?.7:1)],[q[0]+3.4*z,q[1]]],K.lildeep)}}
 if(e>.04){s.poly([...A,...[...B].reverse()],M(hex('#150b26')));const r=21*z*Math.min(1,e*1.1),cy=y-1;const clip=(X,Y)=>{const k=(X-x+R0)/(R0*2);return k>0&&k<1&&Y>y-h(k)-(k-.5)*5&&Y<y+h(k)*.8-(k-.5)*5};
  for(let j=-Math.ceil(r);j<=r;j++)for(let i=-Math.ceil(r);i<=r;i++){const d=Math.hypot(i,j)/r;if(d>1||!clip(x+i,cy+j))continue;const a=Math.atan2(j,i),sp=Math.sin(a*13+Math.sin(d*7)*1.4+t*.7);s.px(x+i,cy+j,Math.abs(i)<(1-Math.abs(j)/r)*4.6*z*(1-blink*.5)?hex('#0a0514'):d>.92?K.lildeep[2]:d>.7?L[0]:sp>.25?L[2]:L[1])}}
 for(let i=0;i<40;i++){s.line(...A[i],...A[i+1],L[2]);s.line(...B[i],...B[i+1],L[1]);s.line(A[i][0],A[i][1]-1,A[i+1][0],A[i+1][1]-1,L[0])}};
/* the hero of the clip, feet at x, y above the floor */
const me=(x,p,t,o={})=>{const s=WHO.spr,c=WHO,fl=o.fl??FL,dx=x-112,dy=fl-155-(o.y||0),w=q=>[q[0]+dx,q[1]+dy],m={...looks(c),...o};if(c.id==='sagitta')m.rope=ropeFor(c,p,x,fl-(o.y||0),o.rot||0);s.clear();const J=HERO[c.id](s,p,t,m);s.done(c.flash>now);
 return{x,y:fl-(o.y||0),fl,hand:w(J.hand),tip:w(J.tip),h:w(J.h),ch:w(J.ch),hip:w(J.hip),rot:0,sx:1}};
/* a second self, in one colour. al: how clearly it is seen */
const echo=(x,p,t,o={},al=.5,z={})=>{if(ECHO.length>=12||al<=.02)return;const s=EPOOL[ECHO.length]||(EPOOL[ECHO.length]=new Spr(240,176)),fl=o.fl??FL;s.clear();const c=WHO;HERO[c.id](s,p,t,{...looks(c),...o});s.done();const g=s.g;g.globalCompositeOperation='source-atop';g.fillStyle=z.col||'#a47cff';g.globalAlpha=.62;g.fillRect(0,0,240,176);g.globalAlpha=1;g.globalCompositeOperation='source-over';ECHO.push({c:s.c,x,y:fl-(o.y||0),al,rot:z.rot||0,sx:z.flip?-1:1})};
return{at,bit,on,E,V,L,GOLD,WHT,PI,ring,burst,star,slash,arrow,shot,sweep,cone,dust,sky,me,echo,polar,add}})();
/* ---------- Sagitta's braid: a rope that hangs from her head, pulled by its own weight and the wind, and kept off her back ---------- */
const ropeTurn=(p,c,a)=>{const x=p[0]-c[0],y=p[1]-c[1],k=Math.cos(a),z=Math.sin(a);return[c[0]+x*k-y*z,c[1]+x*z+y*k]};
function ropeFor(c,p,x,y,rot=0){const J=13,SEG=3.9,b=onFeet(c.spr,()=>NH.body(rich(p),{leg:14.6,torso:15.4,t:now,neck:3.8,head:5.6})),d=[x-112,y-155],pv=[x,y-40],w=q=>[q[0]+d[0],q[1]+d[1]],h=w(b.hd),ch=w(b.ch),hip=w(b.hip),wd=rich(p).wind||0,fl=(c.hy||y)-4;
 let r=c.rope;const k1={h,ch,hip,pv,a:rot,w:wd};if(!r||now<r.t||now-r.t>.6){r=c.rope={t:now-1.2,k:k1,q:[],old:[]};for(let j=0;j<J;j++){r.q.push([h[0]-6-j*.4,h[1]+j*SEG]);r.old.push([...r.q[j]])}}
 const q=r.q,old=r.old,n=Math.min(500,Math.ceil((now-r.t)*360)),dt=1/360,k0=r.k,mx=(a,b,m)=>[lerp(a[0],b[0],m),lerp(a[1],b[1],m)];
 for(let i=1;i<=n;i++){const m=i/n,k={h:mx(k0.h,h,m),ch:mx(k0.ch,ch,m),hip:mx(k0.hip,hip,m),pv:mx(k0.pv,pv,m),a:lerp(k0.a,rot,m),w:lerp(k0.w,wd,m)},t=r.t+(now-r.t)*m,R=[ropeTurn([k.h[0]-4,k.h[1]-1],k.pv,k.a),ropeTurn([k.h[0]-7.6,k.h[1]+.4],k.pv,k.a)];
  for(let j=0;j<J;j++){const v=[(q[j][0]-old[j][0])*.9875,(q[j][1]-old[j][1])*.9875],f=j/J,gust=Math.sin(t*2.1-j*.32)*16+Math.sin(t*3.7-j*.5+1)*9;old[j]=[...q[j]];q[j][0]+=v[0]+(-k.w*42*(.55+.45*f)+gust*(1+k.w*.35))*dt*dt;q[j][1]+=v[1]+(430-Math.abs(k.w)*9)*dt*dt}
  for(let e=0;e<9;e++){q[0]=[...R[0]];q[1]=[...R[1]];for(let j=1;j<J;j++){const a=q[j-1],b=q[j],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,z=(l-SEG)/l,wa=j<=2?0:.5;if(j>1){a[0]+=dx*z*wa;a[1]+=dy*z*wa;b[0]-=dx*z*(1-wa);b[1]-=dy*z*(1-wa)}}
   for(let j=2;j<J;j++){const a=q[j-2],b=q[j],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,mn=SEG*1.88;if(l<mn){const z=(l-mn)/l*.5;if(j>3){a[0]+=dx*z;a[1]+=dy*z}b[0]-=dx*z;b[1]-=dy*z}}
   for(let j=2;j<J;j++){const u=ropeTurn(q[j],k.pv,-k.a);if(u[1]>k.h[1]+3&&u[1]<k.hip[1]+22){const f=clamp((u[1]-k.ch[1])/(k.hip[1]-k.ch[1]),-.6,1.4),lim=lerp(k.ch[0]-7,k.hip[0]-8,f);if(u[0]>lim){u[0]=lerp(u[0],lim,.5);q[j]=ropeTurn(u,k.pv,k.a)}}if(q[j][1]>fl)q[j][1]=fl}}}
 r.t=now;r.k=k1;return q.map(u=>{const v=ropeTurn(u,pv,-rot);return[v[0]-d[0],v[1]-d[1]]})}
/* ---------- drawing a clip. render() calls these ---------- */
let clipDark=0,clipOn=false;
function runClip(c){const k=c.clip,T=now-k.t0;clipDark=0;if(T>k.len+.05)return null;WHO=c;HX=c.hx;FL=c.hy;Fx=k.f.x;Fy=k.f.y;Fl=k.f.l;ALLF=k.F;ECHO=[];CL.clear();clipOn=true;const r=MV[k.name](T,CL,k.o);CL.done();clipDark=r.dark||0;c.cl=r;r.echo=ECHO;
 if(r.cam&&!calm)Object.assign(cam,r.cam);if(r.flash&&!calm)whiteout=Math.max(whiteout,r.flash);if(r.shake)quake(r.shake*2.2);return r}
/* puts one layer where the clip wants it */
function putClip(g,im,a,al=1){g.save();g.globalAlpha=al;g.translate(Math.round(a.x),Math.round(a.y)-40);if(a.rot)g.rotate(a.rot);if(a.sx!==1)g.scale(a.sx,1);g.drawImage(im,-112,-115);g.restore()}
/* drops of light that swim from an enemy to whoever was healed */
let MOTES=[];function motes(a,to,cols,n=5){if(MOTES.length>60)MOTES=[];for(let i=0;i<n;i++)MOTES.push({a:[a[0]+(i*7%13)-6,a[1]+(i*11%17)-8],to,c:cols[i%cols.length],t:now+i*.045,k:i})}
/* Harrow's arrows, for as long as they are in somebody, and the drops */
const PINS=new Spr(W,H);function drawPins(){MOTES=MOTES.filter(m=>now<m.t+.62&&now>m.t-1);const l=G.foes.filter(f=>f.alive&&f.pin>0&&!(clipOn&&WHO&&WHO.clip&&WHO.clip.name==='har-skill'));if(!l.length&&!MOTES.length)return;PINS.clear();for(const f of l)T4.pin(PINS,f,now);
 for(const m of MOTES){const u=(now-m.t)/.6;if(u<0||u>=1)continue;const b=m.to(),c=hex(m.c);EM.add(c);for(let j=0;j<4;j++){const v=Math.max(0,u-j*.05),e=v*v*(3-2*v),x=lerp(m.a[0],b[0],e)+Math.sin(v*9+m.k)*4*(1-v),y=lerp(m.a[1],b[1],e)-Math.sin(v*Math.PI)*(16+m.k*5),r=(1.8-j*.4)*(1-v*.4);PINS.ell(x,y,r,r,[c,c,c])}}
 PINS.done();w.drawImage(PINS.c,0,0);q.globalAlpha=.3;q.drawImage(PINS.e,0,0);q.globalAlpha=1}
