/* concept only: Maul in a real fight */
DEF.maul={name:'Maul',el:'flame',col:'#ff4d42',weap:'Gauntlets',maxE:120,st:{hp:1050,atk:140,def:65,spd:104,cr:20,cd:70,dis:0,er:100,ehr:0,res:10},W:[{n:'First Claim',b:{},t:''},{n:'x',b:{},t:''}]};
DEF.vigil={name:'Vigil',el:'echo',col:'#ffd45c',weap:'Lantern',maxE:120,st:{hp:980,atk:90,def:65,spd:116,cr:5,cd:50,dis:0,er:100,ehr:0,res:20},W:[{n:'Small Hours',b:{},t:''},{n:'x',b:{},t:''}]};
for(const i of['maul','vigil']){ALL.push(i);gear[i]=0;c0[i]=new Spr(130,100);WFX[i]=[{k:'spray',c:DEF[i].col,c2:'#ffeccb'},{k:'spray',c:DEF[i].col,c2:'#ffeccb'}];AB[i]={basic:{n:'',d:()=>''},skill:{n:'',d:()=>''},ult:{n:'',d:()=>''},pas:{n:'',d:()=>''}};FACE[i]='';BASIC[i]=c=>1}
const VIS={maul:{charge:0},vigil:{lit:8}};for(const i of['maul','vigil']){const f=HERO[i];HERO[i]=(s,p,t,m)=>f(s,p,t,VIS[i])}
/* one big sheet for solid shapes, drawn over the fighters */
let TOP=null;const LS1=new Spr(W,H),LS0=new Spr(W,H),SOL=[],SOLB=[],GH=[];const runSol=(L,s)=>{for(let i=L.length;i--;)if((now-L[i].t)/L[i].d>=1||L[i].off)L.splice(i,1);if(!L.length)return 0;s.clear();for(const o of L)o.f(s,clamp((now-o.t)/o.d,0,1),now-o.t);s.done();return 1};const solB=(d,f)=>{const o={t:now,d,f};SOLB.push(o);return o};const sol=(d,f)=>{const o={t:now,d,f};SOL.push(o);return o};
const keepBird=drawBird;drawBird=function(t){keepBird(t);
 for(let i=GH.length;i--;){const g=GH[i],k=(now-g.t)/g.d;if(k>=1){GH.splice(i,1);continue}q.globalAlpha=(1-k)*.4;q.drawImage(g.c,g.x,g.y)}q.globalAlpha=1;
 const s=LS1,any=runSol(SOL,s);if(any){w.drawImage(s.c,0,0);q.globalAlpha=.3;q.drawImage(s.e,0,0);q.globalAlpha=1;if(TOP){w.drawImage(TOP.spr.c,Math.round(TOP.x)-60,Math.round(TOP.y)-88)}}};
const ghostOf=(c,d=.22,col='#d42433')=>{const e=document.createElement('canvas');e.width=130;e.height=100;const g=e.getContext('2d');g.drawImage(c.spr.c,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,130,100);GH.push({c:e,x:Math.round(c.x)-60,y:Math.round(c.y)-88,t:now,d})};
const trail=async(c,T,n=6)=>{for(let i=0;i<n;i++){ghostOf(c);await wait(T/n)}};
const handOf=c=>{const p=c.po,L=11,drop=Math.max(Math.cos(p.lF*.01745)*L+Math.cos(p.kF*.01745)*L,Math.cos(p.lB*.01745)*L+Math.cos(p.kB*.01745)*L),hip=[60,88-drop],ch=pt(hip,180-p.lean,15),h=pt(pt([ch[0]+4,ch[1]],p.aF,9),p.eF,9);return[c.x-60+h[0],c.y-88+h[1]]};
const RC=['#ffeccb','#ff9a72','#ff4d42','#d42433','#9a1426'];
/* crystal chips that spin and fall */
const chips=(x,y,n,v,up=60,col)=>{const l=[];for(let i=0;i<n;i++){const a=i*2.399,s=v*(.4+(i*37%10)/10);l.push([Math.cos(a)*s,Math.sin(a)*s*.7-up*(.5+(i*13%7)/9),i*50,3+i%4*1.8])}sol(.75,(s,k,t)=>{for(const[vx,vy,r,z]of l){const X=x+vx*t,Y=Math.min(194,y+vy*t+230*t*t);(col?shardLike(s,[X,Y],r+t*500,z*(1-k*k)*1.9,z*(1-k*k)*.5,col[r/50%col.length|0]):shardAt(s,[X,Y],r+t*500,z*(1-k*k)*1.9,z*(1-k*k)*.42,1))}});burst(x,y,col?['#f4fff4','#a4ecd0','#ff7fa2']:RC,n*2,v*1.3,220)};
/* three claw marks, thick in the middle */
const rake=(x,y,ang,len,wd,n=3,d=.3,gap=9,K=MP.K)=>sol(d,(s,k)=>{const g=EZ.out(Math.min(1,k*3.4)),th=k<.3?1:1-(k-.3)/.7;for(let i=0;i<n;i++){const u=i-(n-1)/2,c=pt([x,y],ang+90,u*gap),l=len*(1-Math.abs(u)*.13),at=(v,o)=>pt(pt(c,ang,(v-.5)*l),ang+90,-Math.sin(v*3.1416)*len*.2+o);for(const[w0,col]of[[wd*1.5,2],[wd,4],[wd*.45,6]]){const A=[],B0=[];for(let m=0;m<=12;m++){const v=m/12*g,z=Math.sin(Math.min(1,v/g+.02)*3.1416)*w0*th;A.push(at(v,-z*.7));B0.unshift(at(v,z*.5))}s.poly([...A,...B0],F1(K[col]))}}});
const hits=(c,f,mult,o={})=>{const n=fx.length,m=parts.length;deal(c,f,stat(c,'atk')*mult,{cad:0,...o});fx.length=n;parts.length=m;const s=spot(f);burst(s.bx,s.by,RC,14,120,160);fxAdd('ring',{x:s.sx,y:s.sy,c:'#ff9a72',d:.2,r:22})};
const erupt=(x,y,n,h,sp,d=.9,wd=6)=>sol(d,(s,k,t)=>{const L=[...Array(n).keys()].sort((a,b)=>Math.abs(b-(n-1)/2)-Math.abs(a-(n-1)/2));for(const i of L){const u=i-(n-1)/2,dl=Math.abs(u)*.028,g=t<dl?0:Math.min(1,EZ.out(Math.min(1,(t-dl)/.1)))*(k>.8?1-(k-.8)*5:1);spike(s,x+u*sp,y+(i%3)*2,h*(1-Math.abs(u)/(n*.62))*(.8+(i*7%5)*.1),wd*(1-Math.abs(u)/n*.7),u*5,g,i%2?0:1)}});
const crackle=(c,n)=>{VIS.maul.charge=n;fxAdd('ring',{x:c.x,y:c.y-26,c:'#ff4d42',d:.35,r:20+n*12});burst(...handOf(c),RC,10+n*8,50+n*20,-80);SFX.cast()};
/* standing still, pouring points into the fists */
const charge=async(c,n)=>{for(let i=1;i<=n;i++){pose(c,i%2?'roar':'cast',.12);crackle(c,i);quake(1+i);await wait(.24)}};
const go=async(c,x,y,T=.16)=>{SFX.whoosh();pose(c,'wind',T*.8);trail(c,T,5);await tween(c,{x,y},T,'io')};
const MV={
 /* 0 points: one clean cross-cut */
 async one(c,f){const s=spot(f);look(250,122,1.35);await go(c,front(f)+4,lane(f),.2);await wait(.08);pose(c,'strike',.06);await wait(.05);rake(s.sx,s.sy,72,42,3.2,3,.28,8);chips(s.sx,s.sy,4,60,30);hits(c,f,1);await wait(.34);await back(c)},
 /* 1 point: a body blow, then an uppercut that pulls crystal out of the floor */
 async two(c,f){const s=spot(f);fxAdd('dark',{d:2.2});await charge(c,1);look(252,122,1.4);await go(c,front(f)+2,lane(f),.16);pose(c,'strike',.05);await wait(.05);fxAdd('ring',{x:s.sx,y:s.sy,c:'#ff9a72',d:.22,r:26});hits(c,f,.7);tween(f,{x:f.hx+7},.06);await wait(.15);pose(c,'low',.1);await wait(.13);pose(c,'up',.07);trail(c,.12,3);rake(s.sx+2,s.sy-4,172,64,4,3,.34,10);erupt(s.sx+2,f.y+3,5,62,8,.62,6);quake(5);chips(s.sx,s.sy,9,90,90);hits(c,f,1.1);tween(f,{x:f.hx,y:f.hy-10},.1,'out').then(()=>tween(f,{y:f.hy},.16,'in'));await wait(.46);await back(c)},
 /* 2 points: claws of light left and right, then the ground tears open to the far side */
 async three(c,f){const s=spot(f),all=foes();fxAdd('dark',{d:3.6});await charge(c,2);look(262,122,1.35);await go(c,front(f)-6,lane(f),.14);
  for(const[i,a]of[[0,52],[1,128]]){pose(c,i?'slash':'strike',.05);await wait(.045);c.x+=5;rake(s.sx+6,s.sy-2,a,86,5.5,4,.3,12);SFX.whoosh();fxAdd('ring',{x:s.sx,y:s.sy,c:'#ff4d42',d:.2,r:34});hits(c,f,.7);tween(f,{x:f.hx+5+i*4},.05);quake(4);ghostOf(c);await wait(.15);pose(c,'wind',.07);await wait(.07)}
  pose(c,'leap',.1);await tween(c,{y:c.y-20},.13,'out');await wait(.05);pose(c,'slam',.06);await tween(c,{y:c.hy>lane(f)?lane(f):lane(f)},.07,'in');quake(9);SFX.heavy();const y0=f.y+4,x0=c.x+22;look(290,122,1.22,.2);
  sol(1.05,(s2,k,t)=>{for(let i=0;i<10;i++){const dl=i*.034,g=t<dl?0:EZ.out(Math.min(1,(t-dl)/.09))*(k>.82?1-(k-.82)*5.5:1);spike(s2,x0+i*17,y0+(i%2?3:-3),30+i*5.2+(i%3)*8,5.5+i*.55,8+i*1.4,g,i%2)}});
  for(const e of all){const p=spot(e);await wait(.085);hits(c,e,e===f?1.3:.7);chips(p.sx,e.y-10,8,90,100);tween(e,{y:e.hy-9},.08,'out').then(()=>tween(e,{y:e.hy},.15,'in'))}await wait(.55);chips(x0+80,y0-14,12,110,60);await wait(.2);tween(f,{x:f.hx},.2);await back(c)},
 /* 3 points: the lion */
 async four(c,f){const all=foes(),tx=f.x,ty=f.y;await charge(c,3);fxAdd('dark',{d:4.4});
  pose(c,'low',.14);look(c.x+20,130,1.5,.2);await wait(.2);SFX.whoosh();quake(4);erupt(c.x,c.y+2,5,22,8,.4,4);pose(c,'leap',.1);look(212,96,1.15,.32);trail(c,.34,9);await tween(c,{x:tx-108,y:116},.34,'out');TOP=c;
  /* shards fly in from everywhere and close round the fist */
  const L={form:0,open:.08,z:.5,ang:-14,off:6};let on=true;SFX.sing&&SFX.cast();
  const lion=sol(9,(s,k,t)=>{if(!on)return;const h=handOf(c),a=L.ang*.01745;drawLion(s,[h[0]+Math.cos(a)*L.off,h[1]+Math.sin(a)*L.off],L.ang,L.z,L.open,t,L.form)});
  sol(.5,(s,k)=>{const h=handOf(c);for(let i=0;i<16;i++){const a=i*22.5+k*60,r=(1-EZ.io(k))*(80+(i%3)*22)+10;const p=pt(h,a,r);shardAt(s,p,a+180,10+(i%3)*5,2.4,1,1)}});
  look(tx-60,86,1.22,.3);tween(L,{form:1,z:1.05,off:14},.42,'out');tween(c,{y:c.y-6},.7,'out');pose(c,'hold',.2);await wait(.5);
  /* it opens its eyes and roars */
  SFX.falter&&SFX.falter();tween(L,{open:1,z:1.3},.1,'out');whiteout=.35;quake(8);for(const r of[60,100,150])fxAdd('ring',{x:c.x+20,y:c.y-30,c:'#ff4d42',d:.45,r});burst(c.x+20,c.y-34,RC,34,190,0);await wait(.42);
  /* the fall */
  pose(c,'dive',.09);tween(L,{ang:44,z:1.5,open:1,off:20},.12,'io');look(tx-40,108,1.15,.2);await wait(.12);trail(c,.16,7);SFX.whoosh();
  const st=setStreaks(c);await tween(c,{x:tx-42,y:ty-14},.15,'in');tween(L,{ang:26,off:22,z:1.7},.05);tween(c,{y:ty+2},.05);await wait(.05);
  /* the bite */
  pose(c,'slam',.04);tween(L,{open:0},.05,'in');await wait(.05);whiteout=.9;freeze=.09;quake(16);SFX.heavy();SFX.bell();hits(c,f,3.8,{big:1});for(const e of all)if(e!==f)hits(c,e,1.9);
  fxAdd('ring',{x:tx,y:ty,c:'#ffeccb',d:.5,r:170,flat:1});fxAdd('ring',{x:tx,y:ty-24,c:'#ff4d42',d:.45,r:90});fxAdd('pillar',{x:tx,y:ty,c:'#ff4d42',d:.4});
  await wait(.1);on=false;TOP=null;erupt(tx+2,ty+6,13,104,15,1.15,10);chips(tx,ty-34,22,190,110);chips(tx-10,ty-24,12,120,150);for(const e of all)tween(e,{y:e.hy-16},.1,'out').then(()=>tween(e,{y:e.hy},.22,'in'));look(tx-14,116,1.12,.3);
  VIS.maul.charge=0;await wait(.8);chips(tx,ty-20,20,130,80);await wait(.35);pose(c,'idle',.3);await wait(.15);await back(c)}};
const setStreaks=c=>sol(.24,(s,k)=>{for(let i=0;i<12;i++){const u=(i*37%60)-30,l=40+(i*23%40),x=c.x-20-i*4+u*.6,y=c.y-60-u*.9-i*2;s.line(x-l*.7,y-l*.72,x,y,MP.K[i%3?4:6],i%4?1:2)}});

const popK=pop;
