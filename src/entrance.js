/* ---------- how a boss arrives and how it goes, each with one recording of its own that runs beside it (docs/concepts/music/bosses.py has the same times). No music meanwhile: the tune starts as it lands ---------- */
/* grand: off in the tests that only want the fight */
let grand=true;
/* what hides a boss while it is not quite there. Only for the one on the stage, never for its pictures */
const bossCut=s=>{const b=G.boss;if(s!==bspr||mode!=='battle'||!b)return;for(const d of s.gh?[s.d,s.gh.d]:[s.d]){if(b.po.die>0)melt({d,w:s.w,h:s.h},b.po.die);if(b.id==='perennial'&&N.rise>0)d.fill(0,194*s.w)}};
const flashy=v=>{if(!calm)whiteout=Math.max(whiteout,v)};
const grit4=(x,y,n,v=120)=>burst(x,y,['#8a7466','#5f5060','#c9ad8c'],n,v);
Object.assign(FOE.bell,{
 /* it comes down its own chain, out of the dark, and stops with a jerk. Then the fists, one after the other */
 async enter(f,name){const fist=async(i,t)=>{await wait(t);tween(B.f[i],{y:183},.16,'in');await wait(.16);quake(9);grit4(B.f[i].x,188,22,130);fxAdd('ring',{x:B.f[i].x,y:188,c:'#ff9a5a',d:.4,r:44,flat:1});await wait(.2);tween(B.f[i],{...REST[i]},.5,'io')};
  Object.assign(B,{dy:-190,shut:1,glow:0,sway:0,lean:0,dim:0});B.f.forEach((p,i)=>Object.assign(p,{x:REST[i].x,y:-30}));snd('in-bell',{g:-1.5})||SFX.cast();look(292,96,1.14,.9);
  for(let i=0;i<5;i++){wait(.25+i*.16).then(()=>{grit4(B.x+rnd(16,-16),6,5,40);quake(2)})}
  await wait(1.05);await tween(B,{dy:16},.2,'in');quake(18);flashy(.35);grit4(B.x,20,40,170);burst(B.x,150,['#ff7a45','#ffe9a6'],30,170);fxAdd('ring',{x:B.x,y:188,c:'#ff7a45',d:.6,r:120,flat:1});B.lean=12;tween(B,{dy:0},.3,'out');tween(B,{lean:0},.9,'io');
  fist(1,.3);await fist(0,.6);await wait(.15);B.shut=0;tween(B,{glow:1,dim:1},.3);say(name,2);quake(12);flashy(.25);for(const r of[70,120,180])fxAdd('ring',{x:B.x,y:104,c:'#ffb070',d:.5+r/400,r});look(284,104,1.22,.2);await wait(.75);tween(B,{glow:.4},.6);home();await wait(.45)},
 /* the chain it hung on all this time gives way */
 async fin(f){f.po.die=0;snd('end-bell',{g:-1.5})||SFX.heavy();look(286,118,1.16,.4);for(const t of[0,.25]){await wait(t);quake(5);burst(B.x,rnd(44,20),['#ffe9a6','#c9ad8c'],14,130);B.sway=t?-4:5}await wait(.25);B.cut=1;burst(B.x,40,['#ffe9a6','#fff6dc','#ff7a45'],40,220);SFX.parry();B.sway=0;
  await tween(B,{dy:30},.26,'in');quake(20);flashy(.5);grit4(B.x,186,60,210);fxAdd('ring',{x:B.x,y:188,c:'#ffe9a6',d:.7,r:170,flat:1});B.shut=1;for(const i of[0,1])tween(B.f[i],{y:184},.24+i*.12,'in').then(()=>{quake(7);grit4(B.f[i].x,188,14)});tween(B,{lean:-22,glow:0,dim:.25},.7,'io');await wait(.85);
  tween(f.po,{die:1},1.3,'lin');for(let i=0;i<8;i++){burst(B.x+rnd(34,-34),rnd(180,90),['#ffe9a6','#ff7a45','#8a3d34'],12,70,-30);await wait(.16)}await wait(.4);f.gone=1;home();Object.assign(B,{dy:0,cut:0,shut:0,lean:0,dim:1,glow:.4});B.f=REST.map(p=>({...p}))}});
Object.assign(FOE.perennial,{
 /* the floor breaks, a shut bud pushes up through it, and it opens petal by petal */
 async enter(f,name){Object.assign(N,{rise:150,lamp:-.5,slump:.5,roots:.3});N.pet.forEach(p=>Object.assign(p,{o:0,on:1,up:true}));N.A.forEach((a,i)=>Object.assign(a,{x:N.x+(i?16:-16),y:150+150}));snd('in-perennial',{g:-1.5})||SFX.cast();look(286,128,1.14,.9);
  for(let i=0;i<6;i++)wait(.15+i*.15).then(()=>{quake(3+i);grow(N.x+(i%2?1:-1)*(14+i*9),191,5,14+i*5,9,1.1,i>3);grit4(N.x+rnd(40,-40),190,10,110)});
  await wait(.75);tween(N.A[0],{y:150},1.05,'out');tween(N.A[1],{y:150},1.05,'out');const up3=tween(N,{rise:0},1.05,'out');quake(14);panesFly(N.x,188,18,200,130,GC);for(let i=0;i<5;i++){wait(i*.16).then(()=>{grit4(N.x+rnd(44,-44),190,16,150);quake(7)})}await up3;
  tween(N,{slump:0,roots:1},.6,'io');await wait(.2);for(const[k,i]of[2,1,3,0,4].entries()){tween(N.pet[i],{o:1,gl:.9},.4,'out').then(()=>tween(N.pet[i],{gl:0},.5));const e=pt([N.x,105],pAng[i],44);burst(...e,['#ffd2d8','#ff7fa2','#f4fff4'],9,90);await wait(.11)}
  armRest(.45);tween(N,{lamp:1.1},.25);flashy(.45);quake(10);say(name,2);petalFall(34,2.6);for(const r of[80,140])fxAdd('ring',{x:N.x,y:104,c:'#ffe98a',d:.6,r});look(282,108,1.2,.2);await wait(.8);tween(N,{lamp:.45},.6);home();await wait(.45)},
 /* three cracks run through the glass, and then there is no more glass */
 async fin(f){f.po.die=0;snd('end-perennial',{g:-1.5})||SFX.heavy();look(284,116,1.16,.4);N.eye=0;for(const[i,t]of[0,.35,.35].entries()){await wait(t);N.crack=(i+1)*.45;quake(5+i*3);panesFly(N.x+rnd(30,-30),100+i*22,7,120,60,GC);tween(N,{lamp:[.9,.1,1.3][i],lean:[6,-6,0][i]},.12)}await wait(.45);
  flashy(.9);quake(20);for(const[x,y,n]of[[0,150,22],[-22,110,14],[22,110,14]])panesFly(N.x+x,y,n,250,110,GC);burst(N.x,130,['#ffe98a','#f4fff4','#ff7fa2'],70,240);N.pet.forEach((p,i)=>tween(p,{on:.2,o:.7},.3+i*.08));petalFall(60,4);tween(N,{slump:1,lean:-8,lamp:-.4,crack:1.4},.8,'io');armTo(0,N.x-46,186,.6,'in');armTo(1,N.x+46,186,.7,'in');await wait(.7);
  tween(f.po,{die:1},1.5,'lin');for(let i=0;i<7;i++){burst(N.x+rnd(44,-44),rnd(186,110),['#ffd2d8','#9ee065','#ffe98a'],9,50,-20);await wait(.21)}await wait(.3);f.gone=1;home();resetN()}});
/* it pulls in like any train: a lamp far off, the brakes, steam. Then it stops being a train */
CLIP3.duskwyrm.come={t:'Now arriving',len:4.1,k:{dx:[[0,330],[1.2,330],[1.85,95,'l'],[2.5,-8,'o'],[2.75,0]],hx:[[0,26],[2.3,26],[2.65,10],[2.95,22],[3.1,-22,'i'],[3.5,-20],[4,0]],hy:[[0,-8],[2.3,-8],[2.65,-12],[2.95,24],[3.1,10,'i'],[3.5,10],[4,0]],pit:[[0,0],[2.65,8],[2.95,-16],[3.1,2,'i'],[3.5,2],[4,0]],op:[[0,0],[2.9,.1],[3.1,1.1,'i'],[3.5,1],[3.9,0]]},
 ev:[[1.5,()=>quake(9)],[1.9,()=>quake(11)],[2.3,()=>quake(13)],[2.55,o=>{for(const s of[-1,1])burst(o.x+s*36,186,['#e8ddf4','#b8a0cf','#fff6dc'],26,120,-40)}],[3.08,()=>{quake(18);flashy(.4)}]],
 lt:(u,o)=>u<2.5?[[400-Math.max(0,u-1.4)*120,140,40+u*70,'#ffd88a',u<1.5?u*.9:1.35*(2.5-u)]]:u<3.9?[[o.mouth[0],o.mouth[1],130,'#ff7a35',clamp((u-2.9)*4,0,1.6)*(u>3.5?(3.9-u)*2.5:1)]]:[],
 fx(s,u,o){/* its lamp, long before the rest of it */if(u<2.3){const X=Math.min(399,o.x-88),g=Math.min(1,u/1.3)*(u>1.9?(2.3-u)*2.5:1),n=290*g;for(let i=0;i<n;i++){const h=5+i*.17,q=(1-i/290)*g;for(let y=-h;y<h;y++){const v=q*(1-Math.abs(y)/h),d=((X-i|0)*5+(112+y+i*.1|0)*3)%16/16;if(v*.75>d)s.px(X-i,112+y+i*.1,KIT3.hot[v>.62?3:2])}}}
  /* sparks off the wheels while it brakes, then steam */if(u>1.5&&u<2.5)for(let i=0;i<46;i++){const k=(now*3.1+i*.317)%1,x=o.x-52+(i%4)*36-k*(50+i*7%50),y=191-Math.sin(k*3.1)*(6+i*13%20);s.line(x,y,x+5*(1-k),y+1,KIT3.hot[3-Math.min(3,k*4|0)],1)}
  if(u>2.4&&u<3.6)for(let i=0;i<26;i++){const k=clamp((u-2.4-(i%5)*.06)/1,0,1);if(k<=0||k>=1)continue;const d=i%2?1:-1,x=o.x+d*(26+k*(50+i*9%40)),y=188-k*(14+i*11%46),r=(3+i%4)*(1-k);if((i+(now*20|0))%3)s.ell(x,y,r*1.6,r,KIT3.k1('#d8cbe8'))}
  KIT3.E.ring(s,o.mouth||[o.x-60,o.y-70],150,(u-3.08)/.6,.95);KIT3.E.ring(s,o.mouth||[o.x-60,o.y-70],230,(u-3.16)/.7,.95)}};
FOE.duskwyrm.enter=async function(f,name){snd('in-duskwyrm',{g:-1.5})||SFX.cast();look(300,118,1.1,1);const T=playClip(f,'come',{bl:0});await wait(1.45);look(270,112,1.06,.9);await wait(1.6);say(name,2);look(250,108,1.2,.18);await wait(.75);home();await wait(T-3.8)};
