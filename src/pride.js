/* ---------- Maul's and Vigil's moves, skill point charging, and the big shapes they draw ---------- */
/* solid shapes in the scene: SOL over the fighters, SOLB behind them, GH after-images. TOP is a hero drawn over SOL */
let TOP=null;const LS1=new Spr(W,H),LS0=new Spr(W,H),SOL=[],SOLB=[],GH=[],GHP=[];let ghn=0;
const shape=(L,d,f)=>{for(let i=L.length;i--;)if(now-L[i].t>=L[i].d||L[i].off)L.splice(i,1);const o={t:now,d,f};L.push(o);return o},sol=(d,f)=>shape(SOL,d,f),solB=(d,f)=>shape(SOLB,d,f);
const clearShapes=()=>{SOL.length=SOLB.length=GH.length=0;TOP=null};
const runSol=(L,s)=>{for(let i=L.length;i--;)if((now-L[i].t)/L[i].d>=1||L[i].off)L.splice(i,1);if(!L.length)return false;s.clear();for(const o of L)o.f(s,clamp((now-o.t)/o.d,0,1),now-o.t);s.done();return true};
function drawBehind(){if(runSol(SOLB,LS0)){w.drawImage(LS0.c,0,0);q.globalAlpha=.22;q.drawImage(LS0.e,0,0);q.globalAlpha=1}}
function drawOver(){for(let i=GH.length;i--;){const g=GH[i],k=(now-g.t)/g.d;if(k>=1){GH.splice(i,1);continue}q.globalAlpha=(1-k)*.4;q.drawImage(g.c,g.x,g.y)}q.globalAlpha=1;
 if(runSol(SOL,LS1)){w.drawImage(LS1.c,0,0);q.globalAlpha=.3;q.drawImage(LS1.e,0,0);q.globalAlpha=1;if(TOP)w.drawImage(TOP.spr.c,Math.round(TOP.x)-atX(TOP),Math.round(TOP.y)-atY(TOP))}}
const ghostOf=(c,d=.22,col='#d42433')=>{const e=GHP[ghn]||(GHP[ghn]=mk(240,176));ghn=(ghn+1)%16;const g=e.getContext('2d');g.globalCompositeOperation='copy';g.drawImage(c.spr.c,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,240,176);GH.push({c:e,x:Math.round(c.x)-atX(c),y:Math.round(c.y)-atY(c),t:now,d})};
const trail=async(c,T,n=6)=>{for(let i=0;i<n;i++){ghostOf(c);await wait(T/n)}};
/* where a hero's front hand is on the stage */
const handOf=c=>{const p=c.po,L=11,drop=Math.max(Math.cos(p.lF*.01745)*L+Math.cos(p.kF*.01745)*L,Math.cos(p.lB*.01745)*L+Math.cos(p.kB*.01745)*L),hip=[60,88-drop],ch=pt(hip,180-p.lean,15),h=pt(pt([ch[0]+4,ch[1]],p.aF,9),p.eF,9);return[c.x-60+h[0],c.y-88+h[1]]};
/* the seven colours of the weapon in use, dark to light */
const ramp=()=>armed('maul','sunfang')?MP.G:MP.K,RC=['#ffeccb','#ff9a72','#ff4d42','#d42433','#9a1426'],RG=['#ffffff','#fff0b8','#ffd878','#e8b04a','#b87a24'],bits=()=>armed('maul','sunfang')?RG:RC;
/* crystal chips that spin and fall */
const chips=(x,y,n,v,up1=60)=>{const l=[];for(let i=0;i<n;i++){const a=i*2.399,s=v*(.4+(i*37%10)/10);l.push([Math.cos(a)*s,Math.sin(a)*s*.7-up1*(.5+(i*13%7)/9),i*50,3+i%4*1.8])}sol(.75,(s,k,t)=>{for(const[vx,vy,r,z]of l)shardAt(s,[x+vx*t,Math.min(194,y+vy*t+230*t*t)],r+t*500,z*(1-k*k)*1.9,z*(1-k*k)*.42,1)});burst(x,y,bits(),n*2,v*1.3,220)};
/* claw marks, thick in the middle */
const rake=(x,y,ang,len,wd,n=3,d=.3,gap=9,K=ramp())=>sol(d,(s,k)=>{const g=EZ.out(Math.min(1,k*3.4)),th=k<.3?1:1-(k-.3)/.7;for(let i=0;i<n;i++){const u=i-(n-1)/2,c=pt([x,y],ang+90,u*gap),l=len*(1-Math.abs(u)*.13),at=(v,o)=>pt(pt(c,ang,(v-.5)*l),ang+90,-Math.sin(v*3.1416)*len*.2+o);for(const[w0,col]of[[wd*1.5,2],[wd,4],[wd*.45,6]]){const A=[],Z=[];for(let m=0;m<=12;m++){const v=m/12*g,z=Math.sin(Math.min(1,v/g+.02)*3.1416)*w0*th;A.push(at(v,-z*.7));Z.unshift(at(v,z*.5))}s.poly([...A,...Z],F1(K[col]))}}});
/* crystals breaking out of the floor under one spot */
const erupt=(x,y,n,h,sp,d=.9,wd=6)=>sol(d,(s,k,t)=>{const L=[...Array(n).keys()].sort((a,b)=>Math.abs(b-(n-1)/2)-Math.abs(a-(n-1)/2));for(const i of L){const u=i-(n-1)/2,dl=Math.abs(u)*.028,g=t<dl?0:Math.min(1,EZ.out(Math.min(1,(t-dl)/.1)))*(k>.8?1-(k-.8)*5:1);spike(s,x+u*sp,y+(i%3)*2,h*(1-Math.abs(u)/(n*.62))*(.8+(i*7%5)*.1),wd*(1-Math.abs(u)/n*.7),u*5,g,i%2?0:1)}});
/* a push that never moves a boss or someone who is already down */
const shove=(f,to,d,then)=>{if(f.d.boss||!f.alive)return;tween(f,to,d,'out').then(()=>{if(then&&f.alive)tween(f,{x:f.hx,y:f.hy},then,'in')})};

/* ---------- Rend: one row for each number of charges. m: ATK of each blow, c: Cadence, w: the last blow also hits everyone else for half ---------- */
const REND=[{m:[1],c:[10]},{m:[.7,1.1],c:[6,12]},{m:[.65,.65,1.3],c:[6,6,14],w:1},{m:[3.8],c:[40],w:1}],PRIDE={n:14,blow:.08,last:1,per:4,top:80},prideUp=()=>Math.min(PRIDE.top,PRIDE.per*(G.used||0));
/* Crimson Pride. armsCad() applies it in a fight, this is for the texts and the forecast */const rendCad=ch=>ch&&armed('maul','pride')?1.5:1,rendAll=ch=>REND[ch].m.reduce((a,b)=>a+b,0);
const rend=(c,f,ch,i,o={})=>{if(!f||f.hp<=0)return;const s=spot(f),r=REND[ch],k=o.splash?.5:1;deal(c,f,stat(c,'atk')*r.m[i]*k,{cad:r.c[i]*k,...o});burst(s.bx,s.by,bits(),14,120,160);fxAdd('ring',{x:s.sx,y:s.sy,c:wc(c).c,d:.2,r:22})};
const rendWide=(c,f,ch,i,o={})=>{const l=foes();rend(c,f,ch,i,o);for(const e of l)if(e!==f)rend(c,e,ch,i,{...o,splash:1})};
/* a point goes into the fists. It can be taken back until the blow lands */
async function chargeUp(u){if(u.ch>=3||!canSpend())return;G.sp--;if(G.free>0){G.free--;G.sp++;u.gave++}else u.paid++;u.ch++;ui();pose(u,u.ch%2?'cast':'roar',.1);SFX.charge(u.ch);quake(1+u.ch);fxAdd('ring',{x:u.x,y:u.y-26,c:wc(u).c,d:.35,r:20+u.ch*12});burst(...handOf(u),bits(),10+u.ch*8,50+u.ch*20,-80);pop(u.x,u.y-62,n0(rendAll(u.ch)*100)+'% ATK'+(u.ch===2?', reaches everyone':''),wc(u).c2,22,1);await wait(.2);pose(u,'idle',.25)}
function uncharge(u){const n=u.paid+u.gave;if(!n)return;G.sp=Math.min(Math.max(G.sp,spMax()),G.sp+u.paid);G.free+=u.gave;u.ch-=n;u.paid=u.gave=0;SFX.pick();pose(u,'idle',.2)}

const lunge=async(c,x,y,T=.16)=>{SFX.whoosh();pose(c,'wind',T*.8);trail(c,T,5);await tween(c,{x,y},T,'io')};
const CLAWS=[
 /* a clean cross-cut */
 async(c,f)=>{const s=spot(f);look(250,122,1.35);await lunge(c,front(f)+4,lane(f),.2);await wait(.08);pose(c,'strike',.06);await wait(.05);rake(s.sx,s.sy,72,42,3.2,3,.28,8);chips(s.sx,s.sy,4,60,30);rend(c,f,0,0);await wait(.3)},
 /* a body blow, then an uppercut that pulls crystal out of the floor */
 async(c,f)=>{const s=spot(f);fxAdd('dark',{d:1.4});look(252,122,1.4);await lunge(c,front(f)+2,lane(f));pose(c,'strike',.05);await wait(.05);fxAdd('ring',{x:s.sx,y:s.sy,c:wc(c).c2,d:.22,r:26});rend(c,f,1,0);shove(f,{x:f.hx+7},.06);await wait(.15);pose(c,'low',.1);await wait(.13);pose(c,'up',.07);trail(c,.12,3);rake(s.sx+2,s.sy-4,172,64,4,3,.34,10);erupt(s.sx+2,(f.d.boss?186:f.y)+3,5,62,8,.62,6);quake(5);chips(s.sx,s.sy,9,90,90);rend(c,f,1,1);shove(f,{x:f.hx,y:f.hy-10},.1,.16);await wait(.42)},
 /* claws left and right, then the ground tears open to the far side */
 async(c,f)=>{const s=spot(f);fxAdd('dark',{d:2.6});look(262,122,1.35);await lunge(c,front(f)-6,lane(f),.14);
  for(const[i,a]of[[0,52],[1,128]]){pose(c,i?'slash':'strike',.05);await wait(.045);c.x+=5;rake(s.sx+6,s.sy-2,a,86,5.5,4,.3,12);SFX.whoosh();fxAdd('ring',{x:s.sx,y:s.sy,c:wc(c).c,d:.2,r:34});rend(c,f,2,i);shove(f,{x:f.hx+5+i*4},.05);ghostOf(c);await wait(.14);pose(c,'wind',.07);await wait(.07)}
  pose(c,'leap',.1);await tween(c,{y:c.y-20},.13,'out');await wait(.05);pose(c,'slam',.06);await tween(c,{y:lane(f)},.07,'in');quake(9);SFX.heavy();const y0=lane(f)+2,x0=c.x+22;look(290,122,1.22,.2);
  sol(1.05,(s2,k,t)=>{for(let i=0;i<10;i++){const dl=i*.034,g=t<dl?0:EZ.out(Math.min(1,(t-dl)/.09))*(k>.82?1-(k-.82)*5.5:1);spike(s2,x0+i*17,y0+(i%2?3:-3),30+i*5.2+(i%3)*8,5.5+i*.55,8+i*1.4,g,i%2)}});
  const l=foes();if(!l.includes(f))l.unshift(f);for(const e of l){const p=spot(e);await wait(.08);rend(c,e,2,2,e===f?{}:{splash:1});chips(p.sx,(e.d.boss?186:e.y)-10,8,90,100);shove(e,{x:e.hx,y:e.hy-9},.08,.15)}await wait(.6)},
 /* the lion */
 async(c,f)=>{const tx=f.d.boss?B.x:f.x,ty=f.d.boss?184:f.y;fxAdd('dark',{d:3.5});pose(c,'low',.14);look(c.x+20,130,1.5,.2);await wait(.18);SFX.whoosh();quake(4);erupt(c.x,c.y+2,5,22,8,.4,4);pose(c,'leap',.1);look(212,96,1.15,.32);trail(c,.34,9);await tween(c,{x:tx-108,y:116},.34,'out');TOP=c;
  /* shards fly in from everywhere and close round the fist */
  const L={form:0,open:.08,z:.5,ang:-14,off:6};SFX.cast();
  const lion=sol(6,(s,k,t)=>{const h=handOf(c),a=L.ang*.01745;drawLion(s,[h[0]+Math.cos(a)*L.off,h[1]+Math.sin(a)*L.off],L.ang,L.z,L.open,t,L.form)});
  sol(.42,(s,k)=>{const h=handOf(c);for(let i=0;i<16;i++){const a=i*22.5+k*60,r=(1-EZ.io(k))*(80+(i%3)*22)+10;shardAt(s,pt(h,a,r),a+180,10+(i%3)*5,2.4,1,1)}});
  look(tx-60,86,1.22,.3);tween(L,{form:1,z:1.05,off:14},.36,'out');tween(c,{y:c.y-6},.6,'out');pose(c,'hold',.2);await wait(.42);
  if(packed){snd('lion',{in:.74});c.cued=1}else SFX.falter();tween(L,{open:1,z:1.3},.1,'out');if(!calm)whiteout=.35;quake(8);for(const r of[60,100,150])fxAdd('ring',{x:c.x+20,y:c.y-30,c:'#ff4d42',d:.45,r});burst(c.x+20,c.y-34,RC,34,190,0);await wait(.34);
  pose(c,'dive',.09);tween(L,{ang:44,z:1.5,open:1,off:20},.12,'io');look(tx-40,108,1.15,.2);await wait(.12);trail(c,.16,7);SFX.whoosh();
  sol(.24,s=>{for(let i=0;i<12;i++){const u=(i*37%60)-30,l=40+(i*23%40),x0=c.x-20-i*4+u*.6,y0=c.y-60-u*.9-i*2;s.line(x0-l*.7,y0-l*.72,x0,y0,MP.K[i%3?4:6],i%4?1:2)}});await tween(c,{x:tx-42,y:ty-14},.15,'in');tween(L,{ang:26,off:22,z:1.7},.05);tween(c,{y:ty+2},.05);await wait(.05);
  pose(c,'slam',.04);tween(L,{open:0},.05,'in');await wait(.05);if(!calm)whiteout=.9;quake(16);const l=foes();rendWide(c,f,3,0,{big:1});
  fxAdd('ring',{x:tx,y:ty,c:'#ffeccb',d:.5,r:170,flat:1});fxAdd('ring',{x:tx,y:ty-24,c:'#ff4d42',d:.45,r:90});fxAdd('pillar',{x:tx,y:ty,c:'#ff4d42',d:.4});
  await wait(.1);lion.off=1;TOP=null;c.vis.charge=0;erupt(tx+2,ty+6,13,104,15,1.15,10);chips(tx,ty-34,22,190,110);chips(tx-10,ty-24,12,120,150);for(const e of l)shove(e,{y:e.hy-16},.1,.22);look(tx-14,116,1.12,.3);await wait(.85);pose(c,'idle',.25);await wait(.1);delete c.vis.charge}];

DO.maul={
 async basic(c){const f=tgt(),n=c.ch;await CLAWS[n](c,f);energy(c,20+5*n);if(n){if(duo('vm')&&f.alive&&f.hp>0){f.mark=3;pop(spot(f).cx,spot(f).ty,'Seam','#f0668c',22,1.2)}if(duo('tm'))rekindle(c,.15*n);if(duo('om'))sing1(n);if(n===3&&dusk('m1')&&f.hp>0){f.torn=2;pop(spot(f).cx,spot(f).ty,'Torn open','#ff9a72',22,1.2)}if(dusk('m2'))c.dug=n;if(n===3&&duo('bm')){c.shield=Math.max(c.shield,S.shield(G.h.bastion)/2);c.shT=2;pop(c.x,c.y-52,'Shield','#ffd98a',22)}}await back(c)},
 /* the turn loop calls this for each point; it does not end the turn */
 skill:chargeUp,
 async ult(c){const n=PRIDE.n,L=foes(),up0=L.filter(f=>!f.falter),mx=L[Math.floor(L.length/2)].d.boss?B.x-20:L[Math.floor(L.length/2)].x,y0=f=>f.d.boss?186:f.y;if(c.paid||c.gave)uncharge(c);fxAdd('dark',{d:6.2});look(c.x+6,146,1.95,.35);uls(c,'open')||SFX.cast();pose(c,'roar',.2);await wait(.28);pose(c,'guard',.06);await wait(.07);c.vis.charge=1;quake(6);SFX.parry();fxAdd('ring',{x:c.x+16,y:c.y-34,c:'#ffeccb',d:.35,r:50});chips(c.x+16,c.y-34,10,120,60);erupt(c.x,c.y+3,7,30,9,.6,5);await wait(.24);c.vis.charge=2;pose(c,'low',.1);await wait(.14);
  /* fourteen blows, each faster than the last, and every one leaves crystal in its target */
  const stuck=[],st=sol(9,s=>{for(const o of stuck)if(o.f.alive)shardAt(s,[o.f.x+o.x,y0(o.f)+o.y],o.a,o.l*Math.min(1,(now-o.t)*12),2.6,1,1)});look(mx-10,126,1.32,.2);
  const P1=['strike','slash','up','low'];for(let i=0;i<n;i++){const l=foes();if(!l.length)break;const f=l[i%l.length],s=spot(f),T=lerp(.13,.055,i/n),side=i%2?-1:1;pose(c,'wind',T*.4);trail(c,T*.5,2);await tween(c,{x:front(f)-6+side*4,y:lane(f)-(i%3)*7},T*.5,'io');pose(c,P1[i%4],T*.3);await wait(T*.35);
   rake(s.sx,s.sy-4+(i%3)*5,[62,128,172,20][i%4]+i*5,54+i*2,4,3,.22,9);sol(.16,(s2,k)=>{const h=handOf(c);for(let j=0;j<4;j++)shardAt(s2,[lerp(h[0],s.sx+8,k)-j*7,lerp(h[1],s.sy,k)+(j%2?4:-4)],90,13,2.6,2,1)});stuck.push({f,x:-10+(i*7%20),y:-f.d.tall*(.25+(i*3%5)*.13),a:200+i*47,l:13+i%3*4,t:now});uls(c,'blow-'+Math.min(7,(i>>1)+1),{g:-3.5+i*.15});deal(c,f,stat(c,'atk')*PRIDE.blow,{cad:1,blow:1});shove(f,{x:f.hx+5},.03,.08);await wait(T*.4)}
  /* he walks away from it. Something in the dark opens its eyes */
  if(foes().length){pose(c,'wind',.1);trail(c,.22,5);await tween(c,{x:Math.max(120,Math.min(...foes().map(o=>o.x))-92),y:182},.24,'out');pose(c,'guard',.2);look(mx-26,112,1,.4);const J={g:0},ey={o:0};
   const eyes=sol(3.2,s=>{if(ey.o<=0)return;for(const g of[-1,1]){const X=mx+g*34,Y=J.g>.4?lerp(38,46,J.g):40,h=11*ey.o;s.poly([[X-g*24,Y-h*1.2],[X+g*2,Y-h*.4],[X+g*18,Y+h*.7],[X-g*6,Y+h*.6]],F1(MP.K[4]));s.poly([[X-g*15,Y-h*.6],[X+g*1,Y-h*.1],[X+g*9,Y+h*.4],[X-g*4,Y+h*.35]],F1(MP.K[6]));s.line(X-g*3,Y-h*.5,X-g*3,Y+h*.5,MP.K[0],2)}});await wait(.16);tween(ey,{o:1},.12,'out');uls(c,'eyes')||SFX.heavy();quake(5);await wait(.42);
   /* the whole floor is the mouth */
   const jaw=sol(4,s=>{if(J.g<=0)return;const g=J.g,n1=8,sp=21,x0=mx-(n1-1)*sp/2,gy=lerp(-52,58,g),K=MP.K,gum=u=>gy-u*u*20;for(let i=0;i<10;i++){const u0=-1.12+i*.224,u1=u0+.224,a=[mx+u0*92,gum(u0)],b=[mx+u1*92,gum(u1)],m=[mx+(u0+u1)*38,gy-34-(i%2)*7],d=[mx+u0*66,-60],e=[mx+u1*66,-60];s.poly([a,b,m],F1(K[2+i%2]));s.poly([a,m,d],F1(K[1+i%2]));s.poly([b,e,d,m],F1(K[1]));s.line(...a,...m,K[4])}
    s.poly([[mx-17,gy-3],[mx+17,gy-3],[mx+9,gy+7],[mx-9,gy+7]],F1(K[0]));
    for(const lay of[0,1])for(let i=0;i<n1+lay;i++){const x=x0+i*sp-(lay?sp/2:0),u=(x-mx)/92,big=1.15-Math.abs(u)*.3+(Math.abs(Math.abs(u)-.42)<.13?.45:0),l=(lay?44:32)*big,yb=202-u*u*8;if(Math.abs(u)>1.06)continue;const b=gum(u)-2,tp=b+l;s.poly([[x-8,b],[x,b],[x-u*7,tp]],F1(K[lay?6:4]));s.poly([[x,b],[x+8,b],[x-u*7,tp]],F1(K[lay?5:3]));s.line(x-7,b,x-u*7,tp,K[6]);spike(s,x+sp/2,yb,(lay?70:50)*big*g,8.5,-u*8,1,lay?1:0)}});tween(J,{g:.34},.3,'out');quake(7);await wait(.38);uls(c,'bite',{in:.14,g:1});pose(c,'up',.05);await wait(.06);await tween(J,{g:1},.07,'in');
   if(!calm)whiteout=.95;const l=foes();aoe(c,tgt(),stat(c,'atk')*PRIDE.last,{cad:20+PAUSE(),big:1});quake(18);for(const f of l)fxAdd('ring',{x:f.x,y:y0(f)-24,c:'#ff4d42',d:.5,r:90});fxAdd('ring',{x:mx,y:190,c:'#ffeccb',d:.6,r:190,flat:1});await wait(.3);
   st.off=jaw.off=eyes.off=1;quake(12);for(const f of l){chips(f.x,y0(f)-34,14,200,130);shove(f,{y:f.hy-14},.1,.2)}chips(mx,40,16,200,-20);fxAdd('ring',{x:mx,y:120,c:'#ff4d42',d:.6,r:150});await wait(.45)}
  st.off=1;c.vis.charge=0;pose(c,'cast',.2);look(c.x+20,136,1.5,.3);await wait(.18);const orb=[];sol(1.1,(s,k,t)=>{const h=handOf(c);for(let i=0;i<orb.length;i++){const a=t*4+i*2.09,r=lerp(40,17,Math.min(1,(now-orb[i])*4));shardAt(s,[h[0]+Math.cos(a)*r,h[1]+Math.sin(a)*r*.6+5],180,12,3.4,2,1)}});
  for(let i=0;i<3;i++){orb.push(now);c.vis.charge=i+1;fxAdd('ring',{x:c.x+4,y:c.y-40,c:'#ff9a72',d:.3,r:24+i*8});uls(c,'fire-'+(i+1),{g:-1})||SFX.cast();await wait(.15)}c.ch=3;delete c.vis.charge;pop(c.x,c.y-64,'3 free charges','#ff9a72',24,1.2);if(dusk('m3')&&up0.some(f=>f.falter)&&!over()){if(G.active===c)c.late-=1e4;else{c.dist=0;c.first=now}pop(c.x,c.y-78,'Acts again','#ffd878',22,1.2)}await wait(.35);await back(c)}};

/* ---------- Vigil ---------- */
/* gold for Midnight Orrery, violet for Black Corona */
const lamps=()=>{const x=WFX.vigil[gear.vigil];return armed('vigil','corona')?['#a58cff','#efe6ff','#6a4ad0']:armed('vigil','orrery')?['#ffd45c','#fffbe6','#f0b84a']:[x.c,x.c2,x.c]},hoop=()=>armed('vigil','corona')?EC:VP.gold;
const bigDial=(x,y,R0,st)=>solB(9,(s,k,t)=>{const g0=VP.gold,r=R0*EZ.out(Math.min(1,st.k));if(r<3)return;for(const[f,c,wd]of[[1,1,2],[.93,0,1],[.62,1,1],[.58,0,1],[.2,2,1]])for(let a=0;a<360;a+=1.2){const g=a*.01745;s.px(x+Math.cos(g)*r*f,y+Math.sin(g)*r*f,g0[c]);if(wd>1)s.px(x+Math.cos(g)*(r*f-1),y+Math.sin(g)*(r*f-1),g0[2])}
 for(let i=0;i<48;i++){const g=(i*7.5+t*8)*.01745,l=i%6?.06:.13;s.line(x+Math.cos(g)*r*.92,y+Math.sin(g)*r*.92,x+Math.cos(g)*r*(.92-l),y+Math.sin(g)*r*(.92-l),g0[i%6?0:2])}for(let i=0;i<8;i++){const g=(i*45+22.5-t*14)*.01745;s.line(x+Math.cos(g)*r*.22,y+Math.sin(g)*r*.22,x+Math.cos(g+.3)*r*.57,y+Math.sin(g+.3)*r*.57,g0[1])}
 for(const[sp,l,wd]of[[st.h1,.52,3],[st.h2,.82,2]]){const e=pt([x,y],180-sp,r*l);s.poly([pt([x,y],270-sp,wd),e,pt([x,y],90-sp,wd)],g0);s.line(x,y,...e,g0[2])}s.ell(x,y,4,4,VP.lamp);
 for(let i=0;i<8;i++){const g=(i*45-90)*.01745;gem(s,x+Math.cos(g)*r,y+Math.sin(g)*r,i<G.sp?r*.13+Math.sin(t*6+i)*.8:r*.09,i<G.sp)}});
/* a glowing thread that hangs between two points */
const thread=(a,b,d,sag=10)=>sol(d,(s,k)=>{const A=a(),Z=b(),g=Math.min(1,k*4),e=k>.75?(1-k)*4:1;for(let i=0;i<40*g;i++){const u=i/40;if(e<1&&(i*7%10)/10>e)continue;const p=[lerp(A[0],Z[0],u),lerp(A[1],Z[1],u)+Math.sin(u*3.14)*sag];s.px(...p,VP.thr);s.px(p[0],p[1]+1,VP.gold[0])}});
const fly=async(a,b,T,z=1,arc=20)=>{const o={k:0},X=()=>lerp(a[0],b[0],o.k),Y=()=>lerp(a[1],b[1],o.k)-Math.sin(o.k*3.14)*arc;sol(T+.02,s=>lantern(s,[X(),Y()],now,z,true));fxAdd('orb',{o:{get x(){return X()},get y(){return Y()}},c:lamps()[0],d:T});await tween(o,{k:1},T,'io')};
/* a parry: the eight lamps swing out as a shield */
const lampRing=c=>{const X=c.x+6,Y=c.y-30;sol(.4,(s,k,t)=>{const r=16+EZ.out(k)*24;for(let i=0;i<140;i++){const g=i*.0449;if(k>.5&&i%3===0)continue;s.px(X+Math.cos(g)*r,Y+Math.sin(g)*r,VP.gold[i%17<9?2:1])}for(let i=0;i<8;i++){const g=i*.785+t*9;gem(s,X+Math.cos(g)*r,Y+Math.sin(g)*r,4)}})};
DO.vigil={
 /* the lantern goes out on its thread, shuts round the target like a cage, and comes home with a lamp */
 async basic(c){const f=tgt(),s=spot(f),L=lamps(),h=hoop();look(205,122,1.15,.3);pose(c,'wind',.14);await wait(.16);pose(c,'strike',.07);SFX.whoosh();const a=[c.x+26,c.y-34],b=[s.sx,s.sy];c.vis.away=1;swing(c,f,.42);thread(()=>[c.x+16,c.y-34],()=>b,.8,14);await fly(a,b,.22,1.15,16);
  sol(.34,(s2,k,t)=>{const r=lerp(44,17,EZ.in(Math.min(1,k*1.7)));for(let j=0;j<4;j++)for(let i=0;i<60;i++){const g=i*.1047,sq=Math.cos(j*.785+t*5);s2.px(b[0]+Math.cos(g)*r*(j<2?sq:1),b[1]+Math.sin(g)*r*(j<2?1:sq),h[(i+j)%3])}lantern(s2,b,now,1.2+k*.5,false)});await wait(.2);mark(c,f);deal(c,f,BASIC.vigil(c),{cad:8});burst(...b,L,24,140);fxAdd('star',{o:{x:b[0],y:b[1]},c:L[1],d:.3});await wait(.14);
  pose(c,'idle',.2);await fly(b,a,.22,1,-12);c.vis.away=0;SFX.pick();fxAdd('ring',{x:c.x-7,y:c.y-44,c:L[0],d:.4,r:32});energy(c,20);await wait(.15);await home()},
 /* one lamp leaves the dial and becomes an ally's own */
 async skill(c,a){const L=lamps(),X=()=>a.x-4,Y=()=>a.y-32;look((c.x+a.x)/2,146,1.55,.3);pose(c,'cast',.18);SFX.cast();await wait(.25);const o={k:0},from=[c.x-7,c.y-66],g1=sol(.6,s=>gem(s,lerp(from[0],X(),o.k),lerp(from[1],Y()-20,o.k)-Math.sin(o.k*3.14)*22,5));for(let i=0;i<4;i++)thread(()=>[c.x+10-i*5,c.y-60],()=>[X()+(i%2?9:-9),Y()+10-i*8],1.1,-14+i*7);await tween(o,{k:1},.36,'io');g1.off=1;
  fxAdd('ring',{x:X(),y:Y()+4,c:L[0],d:.5,r:46});fxAdd('ring',{x:a.x,y:a.y+2,c:L[0],d:.6,r:60,flat:1});burst(a.x,a.y-14,L,30,70,-130);
  solB(1,(s,k,t)=>{const r=24*EZ.out(Math.min(1,k*5))*(k>.85?(1-k)/.15:1),x0=X(),y0=Y()-4;for(let i=0;i<120;i++){const g=i*.05236;s.px(x0+Math.cos(g)*r,y0+Math.sin(g)*r,VP.gold[i%15<7?2:1])}for(let i=0;i<8;i++){const g=i*.785+t*1.2;gem(s,x0+Math.cos(g)*r,y0+Math.sin(g)*r,3.4,1)}});
  buff(a,{n:'Burning Late',t:armed('vigil','orrery')?3:2,sk:LATE.dmg,scd:LATE.cd});if(dusk('g2'))for(const b of alive())if(b!==a&&!b.buffs.some(x=>x.n==='Burning Late'&&x.sk>=LATE.dmg)){buff(b,{n:'Burning Late',t:armed('vigil','orrery')?3:2,sk:LATE.dmg/2,scd:LATE.cd/2});fxAdd('ring',{x:b.x,y:b.y+2,c:L[0],d:.5,r:36,flat:1})}pop(a.x,a.y-60,'Stronger skills',L[0],24,1.1);if(duo('bg')){a.shield=Math.max(a.shield,S.shield(G.h.bastion)/2);a.shT=2}if(duo('hg')&&pull(a,.25))pop(a.x,a.y-74,'Moved up','#5fd0bb',20,1);energy(c,30);await wait(.55);pose(c,'idle',.25);await home()},
 /* the hour itself comes down, and the points with it */
 async ult(c){const n=3+Math.min(2,G.perf),st={k:0,h1:0,h2:0},T=alive(),L=lamps();fxAdd('dark',{d:3.6});look(c.x,c.y-34,1.9,.3);pose(c,'cast',.25);uls(c,'open')||SFX.cast();burst(c.x,c.y-30,L,50,80,-60);tween(c,{y:c.y-26},.9,'io');await wait(.5);look(112,108,1.08,.4);const D=bigDial(104,92,74,st);tween(st,{k:1},.4,'out');tween(st,{h1:300,h2:1500},1.1,'io');quake(4);uls(c,'dial',{g:-3.5})||SFX.heavy();fxAdd('ring',{x:104,y:92,c:'#ffd45c',d:.7,r:110});await wait(.7);c.vis.big=1.5;
  for(let i=0;i<n;i++){const g=(Math.min(7,G.sp)*45-90)*.01745,X=104+Math.cos(g)*74,Y=92+Math.sin(g)*74;point1();ui();freeze=.04;quake(5+i*2);uls(c,'lamp-'+(i+6-n),{g:-1})||SFX.pick();fxAdd('star',{o:{x:X,y:Y},c:'#fffbe6',d:.4});for(let j=0;j<2;j++)fxAdd('ring',{x:X,y:Y,c:j?'#fffbe6':'#ffd45c',d:.4+j*.12,r:34+j*20});burst(X,Y,['#ffe07a','#fffbe6'],26,140,0);await wait(.18)}
  G.perf=0;if(dusk('g3'))G.heavy=1;if(duo('og'))sing1(2*n);quake(8);uls(c,'end',{g:1.5});for(const a of T){fxAdd('ring',{x:a.x,y:a.hy+2,c:L[0],d:.6,r:48,flat:1});if(a!==c){thread(()=>[104,92],()=>[a.x,a.y-34],.8,0);pose(a,'cast',.2)}}pop(c.x,c.y-64,'+'+n+' skill points','#ffd45c',28,1.3);await wait(.5);
  tween(st,{k:0},.3,'in');tween(c,{y:c.hy},.35,'io');await wait(.3);D.off=1;c.vis.big=1;for(const a of T)if(a.alive)pose(a,'idle',.3);await wait(.15);await home()}};
