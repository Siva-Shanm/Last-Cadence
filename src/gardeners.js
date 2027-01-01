/* ---------- the Conservatory's foes in a fight: numbers, plans and moves. Their drawings are in glass.js ---------- */
const GK=['#0b3a34','#1d6a58','#3f9c88','#7fd0b4','#b0f0d8','#e0fff0','#ffffff'].map(hex),SK=['#7a4a10','#a86a18','#d79a2c','#ffc23c','#ffdc6a','#fff0a8','#ffffff'].map(hex),GC=[V.glass,R('#c23268','#ff7fa2','#ffd2d8'),V.glass,V.straw];
/* effects: a cut, water in the air, plants breaking through the floor, a vine racing along it, flying glass */
const chop=(x,y,a,len,K=GK)=>rake(x,y,a,len,6,1,.26,0,K);
const pour=(a,b,d,n=26)=>sol(d,(s,k,t)=>{for(let i=0;i<n;i++){const u=t*2.1-i*.04;if(u<0||u>1)continue;const X=lerp(a[0],b[0],u)+Math.sin(i*5)*3,Y=lerp(a[1],b[1],u)-Math.sin(u*3.14)*34+Math.cos(i*7)*3;s.ell(X,Y,1.4+i%3*.5,2+i%2,V.water)}});
const grow=(x,y,n,h,wd,d,flower=1)=>sol(d,(s,k)=>{for(let i=0;i<n;i++){const u=(i-(n-1)/2)/Math.max(1,(n-1)/2),g=clamp(k*7-Math.abs(u)*1.4,0,1)*(k>.82?1-(k-.82)*5.5:1),h1=h*(1-Math.abs(u)*.5)*(.75+(i*7%5)*.1)*g;if(h1<2)continue;const p0=[x+u*wd,y+(i%3)*2],e=pt(p0,180-u*30,h1);if(i%2)leafAt(s,p0,180-u*36,h1,3.6);else{s.line(...p0,...e,V.leaf[1],2);if(flower)bloom(s,e,4.4*g,i%4?V.petal:V.straw,5,i*20)}}});
const vineRun=(x0,y0,x1,y1)=>sol(1.1,(s,k)=>{const g=Math.min(1,k*3.2),n=26;let q0=[x0,y0];for(let i=1;i<=n*g;i++){const u=i/n,e=[lerp(x0,x1,u),lerp(y0,y1,u)+3+Math.sin(u*16)*4];if(k>.7&&u<(k-.7)*3.3){q0=e;continue}s.cap(...q0,...e,2,1.8,V.vine);if(i%2)leafAt(s,e,i%4>1?200:160,7,2.4);if(i%6===0)bloom(s,[e[0],e[1]-5],3,V.petal,5);q0=e}});
const panesFly=(x,y,n,v,up1,C1)=>{const l=[];for(let i=0;i<n;i++){const a=i*2.399,z=v*(.4+(i*37%10)/10);l.push([Math.cos(a)*z,Math.sin(a)*z*.7-up1*(.5+(i*13%7)/9),i*50,4+i%4*2])}sol(.75,(s,k,t)=>l.forEach(([vx,vy,r,z],i)=>shardLike(s,[x+vx*t,Math.min(194,y+vy*t+230*t*t)],r+t*500,z*(1-k*k)*1.9,z*(1-k*k)*.42,C1[i%C1.length])))};
const petalFall=(n,d)=>sol(d,(s,k,t)=>{for(let i=0;i<n;i++){const X=(i*53.7+t*(20+i%5*9)+Math.sin(t*2+i)*8)%430-15,Y=(i*37.1+t*(24+i%4*10))%215;leafAt(s,[400-X,Y],i*40+t*120,5+i%3,2,V.petal)}});

/* sun-scorched versions: the same drawing with its greens gone to rust */
const SCORCH=new Map([...V.leaf.map((c,i)=>[c,R('#6a2c18','#c4602c','#ffc05a')[i]]),...V.vine.map((c,i)=>[c,R('#34180f','#7c3a20','#cf7434')[i]]),...V.deep.map((c,i)=>[c,R('#2a120e','#5a2a1c','#96502e')[i]]),...V.water.map((c,i)=>[c,R('#c23a1c','#ff8a3a','#fff0b0')[i]]),...R('#3f8a48','#86cf5c','#dcff9c').map((c,i)=>[c,R('#a0481e','#ec9a3e','#ffe69a')[i]])]);
const scorch=s=>{const d=s.d;for(let i=0;i<d.length;i++)if(d[i]){const c=SCORCH.get(d[i]);if(c)d[i]=c}};

const only=(f,n)=>foes().filter(o=>o!==f&&!(n&&o.falter));
/* a lone wind-up without an attack: the plan returns this instead of hits */
const doing=(n,go)=>({act:async f=>{say(n,1.6);await go(f);rest(f);home();await wait(.2)}});
Object.assign(FOE,{
 shearbill:{name:'Shearbill',el:'iron',vname:'Scorched Shearbill',rig:'snip',col:'#97d8b6',hp:460,cad:45,atk:96,def:40,spd:116,tall:78,reach:52,wide:16,bits:['#dfe6cf','#9ee065','#cc7448'],scorch:1,
  info:'Two snips. The second one often hangs in the air, and when it turns gold it wants a parry.',vinfo:'Its quick cuts end in a red one.',
  plan(f){const n=(f.mv++ +f.slot)%3;return n===0?{n:'Clean Cut',h:[[.6,0,.8],[1.05,0,1.2,2]]}:n===1?{n:'Quick Trim',h:f.v?[[.55,0,.8],[.42,0,.8],[.6,0,.7,1]]:[[.55,0,1],[.42,0,1]]}:{n:'Long Snip',h:[[.6,0,.9],[1.1,0,1.1]]}}},
 douser:{name:'Douser',el:'tide',vname:'Boiling Douser',rig:'pour',col:'#6fdcec',hp:520,cad:36,atk:92,def:36,spd:102,tall:46,wide:16,bits:['#cc7448','#6fdcec','#9ee065'],scorch:1,
  info:'Waters whoever is hurt and heals them. Make it Falter and it tips over: the enemies beside it slip and lose Cadence, and it cannot heal on its next turn.',vinfo:'Heals everyone at once.',
  tip(f){const x=f.x,y=f.y;pour([x-10,y-24],[x-52,y+2],.8,30);sol(1.2,(s,k)=>{const r=46*EZ.out(Math.min(1,k*2));if(k<.8)for(let i=0;i<120;i++){const g=i*.0524;s.px(x-20+Math.cos(g)*r,y+3+Math.sin(g)*r*.16,V.water[i%3])}});for(const o of beside(foes(),f)){pop(spot(o).cx,spot(o).ty,'Slipped','#6fdcec',22,1.1);drain(o,15)}},
  plan(f,short){const n=f.mv++,hurt1=only(f).filter(o=>o.hp<o.max*.85).sort((a,b)=>a.hp/a.max-b.hp/b.max);
   if(hurt1.length&&!short&&n%3!==2){const to=f.v?hurt1:[hurt1[0]];return doing('Watering · heals '+(to.length>1?'everyone':to[0].name),async()=>{look((to[0].x+f.x)/2,140,1.4,.3);pose(f,'wind',.3);await wait(.4);pose(f,'cast',.1);SFX.whoosh();for(const o of to)pour([f.x-24,f.y-50],[o.x,o.y-o.d.tall*.6],.95,30);await wait(.42);for(const o of to)if(o.alive){const v=n0(o.max*(f.v?.12:.18)),h=Math.min(v,o.max-o.hp);o.hp+=h;grow(o.x,o.y+2,9,34,24,1.2);fxAdd('ring',{x:o.x,y:o.y-24,c:'#9ee065',d:.6,r:44});burst(o.x,o.y-14,['#9ee065','#e8ffff','#6fdcec'],24,70,-130);pop(spot(o).cx,spot(o).ty,'+'+h,'#9be88f',28,1.1)}SFX.cast();await wait(.7)})}
   return n%2?{n:'Downpour',team:1,h:[[1.1,0,.62]]}:{n:'Splash Zone',splash:1,h:[[.85,0,.95]]}}},
 glazier:{name:'Glazier',el:'flame',vname:'Blinding Glazier',rig:'lens',col:'#ffe98a',hp:560,cad:55,atk:112,def:50,spd:92,tall:74,wide:16,bits:['#ffe98a','#b0f0d8','#ee8a7c'],scorch:1,
  info:'Throws spare panes, then turns its lens to the sun and burns the whole floor. Dodge the beam.',vinfo:'The beam sweeps back a second time.',
  plan(f){return f.mv++%2===0?{n:'Loose Panes',h:[[.75,0,.7],[.5,0,.7]]}:{n:'Burning Glass',team:1,h:f.v?[[1.25,0,.7,1],[.75,0,.5,1]]:[[1.25,0,.95,1]]}}},
 topiary:{name:'The Topiary',el:'storm',rig:'stag',elite:1,col:'#9ee065',hp:2600,cad:100,atk:176,def:60,dr:.85,spd:100,tall:92,reach:58,wide:32,bits:['#9ee065','#235c3a','#ffd2d8'],
  info:'A hedge stag. At half health its leaves come off: it gets faster, hits harder and turns red.',
  hurt(f){if(f.bare||f.hp>f.max/2)return;f.bare=true;f.spd*=1.3;f.atk*=1.12;f.mv=0;f.po.an=1;SFX.falter();quake(10);whiteout=.35;say('The Topiary sheds its leaves',1.8);const X0=f.x,Y0=f.y;sol(1.2,(s,k,t)=>{for(let i=0;i<54;i++){const a=i*2.399,v=60+(i*37%90),X=X0+4+(i*13%60)-30+Math.cos(a)*v*t,Y=Math.min(Y0+2,Y0-44+(i*7%26)+Math.sin(a)*v*t*.6-50*t+190*t*t);leafAt(s,[X,Y],a*57+t*300,9*(1-k),3*(1-k*.6),i%4?V.leaf:V.petal)}});fxAdd('ring',{x:X0-4,y:Y0-40,c:'#ffe98a',d:.6,r:110});burst(X0,Y0-40,['#9ee065','#ffe98a','#235c3a'],50,180)},
  plan(f){const n=f.mv++;if(f.bare)return n%2===0?{n:'Bare Branches',h:[[.48,0,.45],[.36,0,.45],[.9,0,.75,1]]}:{n:'Stampede',team:1,h:[[.95,0,.7,1]]};return n%3===0?{n:'Antlers Down',splash:1,h:[[1,0,1]]}:n%3===1?{n:'Hooves',h:[[.6,0,.5],[.5,0,.5],[1,0,.7,2]]}:{n:'Rut',h:[[.7,0,.75],[.95,0,.75]]}}},
 headgardener:{name:'The Head Gardener',el:'shade',rig:'scythe',elite:1,col:'#ff9ab4',hp:2400,cad:105,atk:172,def:70,dr:.85,spd:98,tall:96,reach:52,wide:18,bits:['#9ee065','#ff6c98','#d2c898'],
  info:'Plants a fallen helper again, better than before. The long sweep is gold: one good parry stops it for everyone.',
  plan(f,short){const n=f.mv++,down=G.foes.filter(o=>!o.alive&&!o.d.elite);
   if(n%4===1&&down.length&&!short){const o=down[0];return doing(o.name+' grows back',async()=>{look(f.x-26,126,1.4,.3);pose(f,'cast',.3);SFX.cast();await wait(.4);pose(f,'plant',.09,'in');await wait(.09);quake(6);fxAdd('ring',{x:f.x-22,y:f.y+2,c:'#ff9ab4',d:.5,r:70,flat:1});vineRun(f.x-22,f.y,o.hx,o.hy);await wait(.35);Object.assign(o,{alive:true,hp:n0(o.max*.6),cad:o.maxCad,falter:false,dist:9000,song:0,mark:0,wet:0,slow:0,rage:0,turns:0,x:o.hx,y:o.hy});o.po={...FP[o.id].idle,die:0,y:-76};grow(o.hx,o.hy+2,11,46,26,1.5);burst(o.hx,o.hy,['#9ee065','#5a4634','#ffd2d8'],30,140);SFX.heavy();await tween(o.po,{y:0},.4,'out');await wait(.3);ui()})}
   return n%4===2?{n:'The Long Sweep',team:1,h:[[1.15,0,.8,2]]}:n%4===1?{n:'Edging',splash:1,h:[[.95,0,.95]]}:n%4===3?{n:'Hard Prune',h:[[.6,0,.5],[.42,0,.5],[.85,0,.7,1]]}:{n:'Deadheading',h:[[.7,0,.6],[.5,0,.6],[1,0,.65]]}}},
 perennial:{name:'The Perennial',boss:1,rig:'bloom',el:'storm',col:'#ff9ab4',hp:10000,cad:120,atk:430,def:60,dr:1,spd:98,tall:120,bits:['#ffd2d8'],big:'Closed Bloom',words:['','',' · she opens her eyes',' · nothing here was ever meant to end'],crop:[203,22,196,166],
  ph:[0,{spd:98,cad:120,slam:.27},{spd:110,cad:135,slam:.25},{spd:120,cad:150,slam:.24}],
  at:()=>({px:N.x-14,py:96,bx:N.x-24,by:122,sx:N.x-30,sy:140,cx:N.x,cy:110,ty:70}),
  soak:f=>1-.1*panes(f),
  jolt(big){N.lean=big?20:8;tween(N,{lean:0},.5)},
  wake(f){resetN();showPanes(f)},drained:f=>showPanes(f),
  down(f){showPanes(f);N.crack=1;panesFly(300,150,20,220,120,GC);tween(N,{slump:1,lean:-6,lamp:.08},.5,'in');armTo(0,250,184,.5,'in');armTo(1,352,184,.5,'in');petalFall(18,2)},
  up(f){tween(N,{slump:0,lean:0,hd:0,lamp:.45,crack:0},.5);armRest(.5);showPanes(f)},
  next(f){petalFall(30,2.6);panesFly(300,96,14,220,70,GC);whiteout=.4;N.eye=1;showPanes(f)},
  plan(b){const L=[...PMOVES[b.phase],...rough('perennial',b.phase)];if(b.phase===3&&!b.charge&&b.mv%4===0){b.mv++;return{act:async()=>{b.charge=1;b.cad=Math.min(b.cad,95);showPanes(b);say('Closed Bloom is coming. Break her Cadence!',2.4);SFX.cast();look(270,104,1.25);N.pet.forEach((p,i)=>tween(p,{gl:.9},.3+i*.1));tween(N,{lamp:1},.6);petalFall(20,2);await wait(1.3);home()}}}
   if(b.charge){b.charge=0;return{n:'Closed Bloom',team:1,h:[[1.6,2,1.9,2]]}}return L[b.mv++%L.length]}}});
/* arm: 0 and 1 are her hands, 2 the whole team at once, 3 comes up through the floor */
const PMOVES=[0,
 [{n:'Late Leaves',h:[[.75,0,.75],[.65,1,.75]]},{n:'Three Stems',h:[[.7,0,.55],[.6,1,.55],[1.1,3,.9,2]]}],
 [{n:'Overgrown',h:[[.6,0,.55],[.42,1,.55],[1.1,3,.9]]},{n:'High Noon',team:1,h:[[1.35,2,.75,1]]},{n:'Cuttings',h:[[.55,1,.55],[.8,0,.55,1],[.7,3,.7,2]]}],
 [{n:'Runaway Growth',h:[[.5,0,.45],[.36,1,.45],[.36,0,.45],[1,3,.8,1]]},{n:'High Noon',team:1,h:[[1.1,2,.55,1],[1.1,2,.55,1]]},{n:'Tangle',h:[[.45,1,.45],[.85,3,.55,2],[.45,0,.45],[.36,1,.45],[1.1,3,.8]]}]];
/* her Cadence is her glass: five panes up at full, none when she Falters. Each one soaks a tenth of the damage */
const panes=f=>f.falter?0:Math.ceil(f.cad/f.maxCad*5-1e-9),FALLS=[3,1,4,2,0];
function showPanes(f){const n=panes(f);FALLS.forEach((i,k)=>{const p=N.pet[i],on=k>=5-n,was=p.up!==false;if(on===was)return;p.up=on;const e=pt([N.x,105],pAng[i],46);
  if(on){p.gl=1;tween(p,{on:1,gl:0},.6);fxAdd('ring',{x:e[0],y:e[1],c:'#ffd2d8',d:.3,r:34})}else{p.on=.2;p.gl=0;SFX.parry();panesFly(...e,10,150,60,GC);fxAdd('ring',{x:e[0],y:e[1],c:'#f4fff4',d:.35,r:46});burst(...e,['#f4fff4','#ff7fa2','#a4ecd0'],16,150)}})}
const armTo=(i,x,y,T,e='io')=>tween(N.A[i],{x,y},T,e),armRest=(T=.5)=>{for(const i of[0,1])tween(N.A[i],{x:N.x+AREST[i][0],y:N.y+AREST[i][1],sp:0},T,'io')};

const hitAt=c=>[c.x+18,c.y-28];
Object.assign(RIG,{
 snip:{...RIG.melee,wind(f,h,tg){RIG.melee.wind(f,h,tg);if(h[0]>=1)tween(f.po,{y:16},h[0]*.6)},
  land(f,h,tg,r){for(const c of tg){const[x,y]=hitAt(c),big=h[0]>=1;for(const a of big?[30,90,150]:[40,140])chop(x,y,a,big?70:50,h[3]===2?SK:GK)}if(r==='parry')panesFly(tg[0].x+30,tg[0].y-30,6,120,70,[V.steel])}},
 pour:{...RIG.cast,hit(f,h,tg,team,sl){pose(f,'strike',.08);const a=[f.x-24,f.y-46];for(const c of tg)sol(sl+.12,(s,k)=>{const u0=clamp(k*1.25,0,1);for(let i=0;i<22;i++){const u=u0-i*.02;if(u<0)continue;s.ell(lerp(a[0],c.x+4,u)+Math.sin(i*5)*3,lerp(a[1],c.y-24,u)-Math.sin(u*3.14)*(team?60:30)+Math.cos(i*7)*3,1.6+i%3*.6,2+i%2,f.v?R('#c23a1c','#ff8a3a','#fff0b0'):V.water)}})},
  land(f,h,tg){for(const c of tg){fxAdd('spray',{x:c.x+4,y:c.y-22,c:f.v?'#ff8a3a':'#6fdcec',c2:'#e8ffff',d:.45,r:24})}}},
 lens:{...RIG.cast,slam:(f,h)=>h[3]===1?.36:.3,
  wind(f,h){if(h[3]!==1)return RIG.cast.wind(f,h);pose(f,'cast',h[0]*.3);SFX.cast();fxAdd('dark',{d:h[0]+1.4});const T=h[0]*.8;sol(T,(s,k)=>{const b=[f.tip.x,f.tip.y];for(let i=0;i<5;i++){const u=(i-2)*5*(1-k*.6);s.poly([[SUN[0]+u*3-1,SUN[1]],[SUN[0]+u*3+1,SUN[1]],[b[0]+u+1,b[1]],[b[0]+u-1,b[1]]],F1(SK[4+i%2]))}})},
  hit(f,h,tg,team,sl){if(h[3]===1)return void pose(f,'strike',sl*.8,'in');pose(f,'strike',.08);const a=[f.tip.x,f.tip.y+10],c=tg[0];sol(sl+.03,(s,k)=>{const p=[lerp(a[0],c.x+6,k),lerp(a[1],c.y-26,k)-Math.sin(k*3.14)*18],g=k*700;s.poly([pt(p,g,9),pt(p,g+90,6),pt(p,g+180,9),pt(p,g+270,6)],V.glass);s.line(...pt(p,g,9),...pt(p,g+180,9),C.brass[1])})},
  land(f,h,tg){if(h[3]!==1)return void panesFly(tg[0].x+8,tg[0].y-26,7,130,60,[V.glass,V.petal]);SFX.heavy();quake(7);whiteout=.25;const b={x:170};sol(.6,(s,k)=>{const wd=(k<.15?k/.15:1-(k-.15)/.85)*17,a=[f.tip.x,f.tip.y];for(const[z,c]of[[1.5,2],[1,4],[.5,6]])s.poly([[a[0],a[1]-wd*z*.4],[a[0],a[1]+wd*z*.4],[b.x,190+wd*z*.5],[b.x-wd*z*2.4,190]],F1(SK[c]))});tween(b,{x:26},.45,'io');for(let i=0;i<8;i++)wait(i*.05).then(()=>{grow(168-i*19,191+(i%2)*3,5,20+i%3*8,9,1,i%2);burst(168-i*19,186,['#ffc23c','#fffdea','#ff7a45'],7,120)})}},
 stag:{...RIG.melee,slam:f=>f.bare?.24:.28,
  hit(f,h,tg,team,sl){if(!team){pose(f,f.bare||h[2]<.9?'strike':'charge',sl,'in');tween(f,{x:tg[0].x+f.d.reach+(f.bare?0:6),y:tg[0].y},sl,'in');for(let i=0;i<5;i++)wait(i*.04).then(()=>grow(f.x+14,f.y+2,3,18,8,.6,i%2));return}pose(f,'strike',.14);SFX.whoosh();tween(f,{x:60,y:187},sl,'in');sol(sl+.05,(s,k)=>{for(let i=0;i<9;i++){const X=f.x+30+i*9,Y=f.y-50+(i*17%44);s.line(X,Y,X+34,Y,SK[4+i%2],1)}})},
  land(f,h,tg,r,team){if(team){for(let i=0;i<4;i++)chop(50+i*36,164,80+i*12,60,SK);for(let i=0;i<6;i++)grow(40+i*24,190,3,22,8,.8,1);return}for(let i=0;i<3;i++)chop(tg[0].x+18,tg[0].y-34,60+i*30,60,h[3]===2?SK:GK)}},
 scythe:{...RIG.melee,wind(f,h,tg){if(tg.length<2||h[3]!==2)return RIG.melee.wind(f,h,tg);pose(f,'wind',h[0]*.5);tween(f,{x:196,y:188},h[0]*.7,'io');fxAdd('dark',{d:h[0]+.8})},
  hit(f,h,tg,team,sl){if(!team)return RIG.melee.hit(f,h,tg,team,sl);pose(f,'strike',sl,'in');SFX.whoosh();wait(sl*.5).then(()=>sol(.5,(s,k)=>{const g=EZ.out(Math.min(1,k*2.6)),th=k<.3?1:1-(k-.3)/.7;for(const[r0,wd,K]of[[106,17,GK],[92,8,SK]])for(const[z,c]of[[1,2],[.66,4],[.3,6]]){const A=[],Z=[];for(let i=0;i<=22;i++){const a=(24+i/22*g*168)*.01745,w0=Math.sin(Math.min(1,i/22+.03)*3.1416)*wd*z*th;A.push([150+Math.cos(a)*(r0+w0),150+Math.sin(a)*(r0+w0)*.36]);Z.unshift([150+Math.cos(a)*(r0-w0),150+Math.sin(a)*(r0-w0)*.36])}s.poly([...A,...Z],F1(K[c]))}}))},
  land(f,h,tg,r,team){if(team)for(const c of tg)panesFly(c.x+12,c.y-20,5,110,80,[V.leaf,V.leaf,V.petal]);else chop(...hitAt(tg[0]),h[3]===1?20:120,70)}},
 bloom:{slam:(f,h)=>h[1]===2?.36:f.d.ph[f.phase].slam,from:(f,h)=>h[1]<2?[N.A[h[1]]]:h[1]===3?[{x:150,y:176}]:h[3]===2?[{x:104,y:96}]:[{x:SUN[0],y:SUN[1]+24}],
  wind(f,h,tg){const a=h[1],T=h[0];tween(N,{lamp:.8},T*.5);if(a<2){N.A[a].sp=1;armTo(a,a?262:252,a?34:42,T*.6,'out');tween(N,{lean:8},T*.6)}
   else if(a===3){for(const i of[0,1]){N.A[i].sp=1;armTo(i,300+(i?34:-34),44,T*.4,'out')}wait(T*.62).then(()=>{if(f.hp>0)for(const i of[0,1])armTo(i,300+(i?44:-44),182,.12,'in')});wait(T*.62+.12).then(()=>{if(!(f.hp>0))return;quake(7);SFX.heavy();const x=tg[0].x;sol(T*.38+.1,(s,k)=>{for(let i=0;i<9;i++)if(k*9>i)s.ell(lerp(262,x,i/8),192+Math.sin(i*2)*2,5,2,V.bark)})})}
   else if(h[3]===2)this.shut(f,T);
   else{for(const i of[0,1]){N.A[i].sp=1;armTo(i,i?334:266,58,T*.4)}fxAdd('dark',{d:T+1.6});N.pet.forEach((p,i)=>{if(p.up===false)return;const e=pt([300,105],pAng[i],66),o={k:0};p.gl=1;tween(p,{gl:.2},T,'io');sol(T*.6,s=>{const u=[lerp(e[0],SUN[0],o.k),lerp(e[1],SUN[1],o.k)-Math.sin(o.k*3.14)*16];s.ell(...u,4.5,4.5,F1(V.sun[0]));s.ell(...u,2.6,2.6,F1(V.sun[2]))});tween(o,{k:1},T*.55,'in')});const S1={r:14};this.sun=S1;sol(T+1.2,(s,k,t)=>{const r=S1.r;if(r<1)return;for(let i=0;i<16;i++)shardLike(s,pt(SUN,i*22.5+t*40,r),i*22.5+t*40,i&1?r*.5:r*.9,3.5,V.sun);s.ell(...SUN,r,r,F1(V.sun[1]));s.ell(...SUN,r*.75,r*.75,F1(V.sun[2]))});wait(T*.55).then(()=>tween(S1,{r:30},T*.4))}},
  /* she takes her own petals off and shuts the team inside them */
  shut(f,T){const cx=96,st=this.st={k:0,sp:0,cl:0,on:1,gl:0},F0=N.pet.map((p,i)=>({a:pAng[i],l:pLen[i],w:pWid[i],i}));N.pet.forEach(p=>{p.on=.2});fxAdd('dark',{d:T+1.4});SFX.falter();quake(7);panesFly(300,100,12,180,60,GC);
   sol(T+1.6,(s,k,t)=>{if(!st.on)return;for(const p of F0){const g=p.i*72+st.sp,ox=cx+14+Math.cos(g*.01745)*62,oy=76+Math.sin(g*.01745)*24,X=lerp(300,ox,st.k),Y=lerp(105,oy,st.k),u=p.i-2,A=lerp(lerp(p.a,p.a+st.sp*2,st.k),180+u*-9,st.cl);petalAt(s,[lerp(X,cx+u*33,st.cl),lerp(Y,196,st.cl)],A,lerp(lerp(p.l*.8,p.l*.62,st.k),p.l*1.42,st.cl),lerp(p.w*.7,p.w*1.12,st.cl)*(st.cl<.5?Math.max(.25,Math.abs(Math.cos(st.sp*.03+p.i))):1),t,{gl:st.gl,sh:p.i})}});
   tween(st,{k:1},T*.33,'io');tween(st,{sp:700},T,'in');for(const i of[0,1])armTo(i,i?342:258,36,T*.3,'out')},
  flash(f,h,type){const at=this.from(f,h);if(h[1]<2)N.A[h[1]].g=type+1;for(const o of at)fxAdd(type===2?'gold':'star',{o,c:FLASH[type].c,d:type===2?.34:.22});if(this.st)this.st.gl=.8},
  hit(f,h,tg,team,sl){const a=h[1],c=tg[0];if(a<2){tween(N,{lean:-18},sl,'in');armTo(a,c.x+18,c.y-28,sl,'in');SFX.whoosh()}else if(a===2){tween(N,{lean:-14},sl,'in');armTo(0,220,130,sl,'in');if(this.st)tween(this.st,{cl:1},sl*.85,'in')}},
  land(f,h,tg,r,team){const a=h[1],c=tg[0];if(a<2)rake(c.x+18,c.y-28,a?122:58,78,5,4,.3,12,GK);
   else if(a===3)sol(.8,(s,k)=>{for(let i=0;i<5;i++){const u=i-2,g=EZ.out(Math.min(1,k*7))*(k>.75?(1-k)*4:1),b=[c.x+10+u*13,194];if(g>.05){const P0=curve(b,[b[0]+u*8,b[1]-40*g],[b[0]+u*3-6,b[1]-(62+(i%2)*16)*g],8);vine(s,P0,6,1,V.vine);for(let j=2;j<8;j+=2)shardLike(s,P0[j],j%4?70:290,7,1.8,V.petal)}}});
   else if(this.st){const cx=96;this.st.on=0;this.st=null;whiteout=.7;quake(14);SFX.heavy();for(let i=0;i<5;i++)panesFly(cx-46+i*24,150-i%2*40,9,240,110,GC);for(const r1 of[70,120,190])fxAdd('ring',{x:cx,y:145,c:r1===120?'#ffc93c':'#fff6ea',d:.6,r:r1})}
   else{whiteout=.5;quake(12);SFX.heavy();const b={x:196};sol(.8,(s,k,t)=>{const wd=(k<.08?k/.08:k>.7?(1-k)/.3:1)*(17+Math.sin(t*60)*2);for(const[z,q1]of[[1.5,2],[1.12,3],[.8,4],[.42,6]])s.poly([[SUN[0]-wd*z*.35,SUN[1]],[SUN[0]+wd*z*.35,SUN[1]],[b.x+wd*z,193],[b.x-wd*z,193]],F1(SK[q1]))});tween(b,{x:14},.6,'io');for(let i=0;i<9;i++)wait(.04+i*.05).then(()=>grow(lerp(190,16,i/8),193,5,30+(i*11%26),12,1.1,1));if(this.sun)tween(this.sun,{r:0},.8)}},
  end(f,h){for(const a of N.A)a.g=0},parried(f,h){if(h[1]<2)armTo(h[1],N.A[h[1]].x+60,N.A[h[1]].y-46,.2,'out')},
  rest(f){this.st=null;if(!f.falter){armRest(.5);tween(N,{lean:0,lamp:.45},.5)}N.eye=f.phase>1?1:0;for(const p of N.pet)tween(p,{on:p.up===false?.2:1,gl:0},.6)}}});
