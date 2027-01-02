/* ---------- the Violet Terminus in a fight: how its foes play their clips, their numbers and their plans. Drawings in station.js and duskwyrm.js ---------- */
/* they need more room than the others, so they have bigger sprites of their own. AX, AY: where the feet are in one */
const AX=125,AY=162,BIG3=[0,1,2].map(()=>new Spr(232,178)),offX=s=>s.w===FW?OX:AX,offY=s=>s.w===FW?OY:AY;
/* ---- the clock of a clip. f.cl: {n name, m clip, seg [[game time, clip time]..], rate after the last one, q0 the pose it came from, b when it began} ---- */
const clipU=c=>{const s=c.seg,l=s[s.length-1];if(now>=l[0])return l[1]+(now-l[0])*c.rate;for(let i=s.length-1;i>0;i--)if(now>=s[i-1][0]){const[a,u]=s[i-1],[b,v]=s[i],k=clamp((now-a)/(b-a||1),0,1);return lerp(u,v,s[i][2]?k**1.5:k)}return s[0][1]};
const clipsOf=f=>CLIP3[f.id];
function playClip(f,n,o={}){const m=clipsOf(f)[n];if(!m)return 0;f.cl={n,m,seg:[[now,o.from||0]],rate:o.rate||1,q0:{...f.qv},b:now,bl:o.bl??.14,hold:!!o.hold,done:new Set,tg:o.tg||[]};return m.len}
/* be at clip time u exactly at game time t: the blow lands when the defence is judged */
const clipTo=(f,t,u)=>{const c=f.cl;c.seg=[[now,clipU(c)],[Math.max(t,now+.01),u,1]]};
/* what it does when nothing is going on, and while it is down */
const fallOf=f=>f.d.boss?clipsOf(f)[f.fly?'fall1':'fall0']:clipsOf(f).falter;
const still3=f=>f.falter?Object.fromEntries(Object.entries(fallOf(f).k).map(([k,v])=>[k,v[v.length-1][1]])):{};
function poseOf(f){const c=f.cl;if(!c)return still3(f);let u=clipU(c);if(!c.idle&&u>=c.m.len&&!c.hold){toIdle(f,.18);return poseOf(f)}
 if(c.idle&&now>=c.end){f.cl=null;return still3(f)}const s=c.idle?still3(f):{},q={};
 const k=clamp((now-c.b)/(c.bl||.01),0,1),e=k*k*(3-2*k);for(const n of new Set([...Object.keys(c.m.k),...Object.keys(s),...(e<1?Object.keys(c.q0):[])])){const v=c.m.k[n]?KIT3.val(c.m.k[n],u):s[n]??(n==='vis'||n==='uo'?1:0);q[n]=e<1&&c.q0[n]!==undefined?lerp(c.q0[n],v,e):e<1&&n!=='vis'&&n!=='uo'?lerp(0,v,e):v}return q}
const toIdle=(f,bl=.3)=>{f.cl={m:{len:0,k:{}},seg:[[now,0]],rate:1,q0:{...f.qv},b:now,bl,hold:0,done:new Set,tg:[],idle:1,end:now+bl}};
/* the rest of the game talks about poses. For these foes a pose is a clip, and only when nothing better is running */
function clipPose(f,n,d=.14){const c=f.cl,busy=c&&!c.idle&&clipU(c)<c.m.len;
 if(n==='falter'){if(!c||c.n!=='falter')playClip(f,'falter',{bl:.06})}
 else if(n==='dead')playClip(f,'end',{bl:.06,hold:1});
 else if(n==='hit'){if(!busy||c.n==='hit')playClip(f,'hit',{bl:.05})}
 else if(n==='idle'&&!(busy&&(c.n==='hit'||c.out)))toIdle(f,Math.max(.2,d));
 return wait(d)}
let shade3=0;
/* draws one of them into its sprite and notes how far the clip carries it */
function drawClip(f,t,still){const C=CAST[f.id],s=f.spr,big=f.d.boss,q0=still?{}:poseOf(f),o=still?{}:f.o3=f.o3||{},c=!still&&f.cl&&!f.cl.idle?f.cl:null,u=c?clipU(c):0;if(!still)f.qv=q0;
 let dx=q0.dx||0,lane=0;const rc=c&&c.m.rc,tg=c&&c.tg[0];if(rc&&tg&&dx<0){const full=KIT3.val(c.m.k.dx||[[0,0]],c.m.hits[0]),k=full<0?dx/full:0;dx=k*(tg.x+rc-f.x);lane=clamp(k,0,1)*(tg.y-f.y)}
 /* the wyrm's head or claw goes as far as whoever it is after */if(c&&c.m.aim&&tg)for(const k of['hx','cx'])if(q0[k]<0&&c.m.aim[k])q0[k]+=(Math.max(tg.x,66)-142)*Math.min(1,q0[k]/c.m.aim[k]);
 f.mx=still?0:dx;f.my=still?0:q0.up||0;f.mz=still?0:lane;f.vis=still?1:q0.vis??1;
 const x=big?f.x+f.mx:offX(s),y=big?f.y-f.my:offY(s),X=Math.round(f.x+f.mx)-Math.round(x),Y=Math.round(f.y+f.mz-f.my)-Math.round(y);
 o.q=q0;o.form=f.fly?3:0;o.rage=q0.heat>.5||f.hot3?1:0;QP.lean=q0.lean||0;QP.sq=q0.sq||0;if(!f.keep){s.clear();C.draw(s,x,y,t,o)}QP.lean=QP.sq=0;if(f.v&&!big)recolour(s);
 o.x=f.x+f.mx;o.y=f.y+f.mz-f.my;o.x0=f.x;o.y0=f.y+f.mz;o.tall=f.d.tall;o.tg=c&&c.tg.length?c.tg:alive().length?alive():[{x:96,y:190}];for(const k of['tip','mouth'])if(o[k])o[k]=[o[k][0]+X,o[k][1]+Y];if(!o.tip)o.tip=[o.x-20,o.y-f.d.tall*.6];if(!o.mouth)o.mouth=o.tip;
 if(!still){Object.assign(f.tip,{x:o.tip[0],y:o.tip[1]});Object.assign(f.hand,f.tip);if(q0.shade)shade3=Math.max(shade3,q0.shade);if(c)for(const e of c.m.ev||[])if(u>=e[0]&&!c.done.has(e)){c.done.add(e);e[1](o)}}
 f.u3=u;return o}
function drawFoe3(f,t){const s=f.spr;if(s!==BIG3[f.slot])return drawClip({...f,cl:null},t,1),s.done(f.flash>now);drawClip(f,t);if(f.po.die>0)melt(s,f.po.die);s.done(f.flash>now&&(f.d.boss?2:1));if(f.po.die>0&&f.po.die<1)dust(f)}
/* alive in the fight, or standing still for a portrait */
function drawWyrm(s,t){const b=G.boss,live=s===bspr&&t===now&&b&&b.id==='duskwyrm';if(!live)return void drawClip({id:'duskwyrm',d:FOE.duskwyrm,spr:s,x:291,y:194,hx:291,hy:194,po:{die:0},fly:s!==bspr&&b&&b.fly},t,1);drawClip(b,t);if(b.po.die>0){melt(s,b.po.die);if(b.po.die<1)dust(b)}}
const dust=f=>{if(!paused)for(let i=0;i<2;i++)parts.push({x:f.x+rnd(40,-40),y:f.y-rnd(90),vx:rnd(20,-20),vy:-rnd(60,20),g:-20,l:rnd(.8,.3),c:['#ffe6a6','#ffb648','#c8a0ff'][Math.random()*3|0],s:1})};
/* the edge of something falling apart: top first */
const melt=(s,k)=>{const d=s.d;for(let y=0;y<s.h;y++)for(let x=0;x<s.w;x++){const i=y*s.w+x;if(!d[i])continue;const v=Math.sin((x/3|0)*12.9+(y/3|0)*78.2)*43758.5,r=v-Math.floor(v);if(r*.55+y/s.h*.45<k*1.05)d[i]=0}};
const lights3=f=>{if(f.po.die>0)return;const c=f.cl,X=f.x+f.mx,Y=f.y+f.mz-f.my;for(const l of CAST[f.id].lights||[])light(X+l[0],Y-l[1],l[2],l[3],l[4]*f.vis);if(c&&c.m.lt)for(const l of c.m.lt(f.u3,f.o3))light(...l)};
/* effects go over everybody. While a shot of the last departure is on, nothing of the fight shines through */
let inShot=false;
function drawClips(){let shot=false;for(const f of G.foes){const c=f.cl;if(!f.d.clip||!c||!c.m.fx)continue;const u=f.u3,sh=c.m.shot&&c.m.shot(u);FX3.clear();c.m.fx(FX3,u,f.o3);FX3.g.putImageData(FX3.im,0,0);if(sh){shot=true;lights.length=0;q.clearRect(0,0,W,H)}w.drawImage(FX3.c,0,0);q.globalAlpha=sh?.16:.45;q.drawImage(FX3.c,0,0);q.globalAlpha=1;if(c.m.post)c.m.post(w,q,u)}
 if(shot!==inShot){inShot=shot;document.body.classList.toggle('shot',shot)}}

/* stronger versions: the same creature with its blue and violet gone to ember red, as if the evening had got into it */
const DUSKED=new Map(),recolour=s=>{const d=s.d;for(let i=0;i<d.length;i++){const c=d[i];if(!c)continue;let v=DUSKED.get(c);if(v===undefined){const r=c&255,g=c>>8&255,b=c>>16&255,mx=Math.max(r,g,b),mn=Math.min(r,g,b);if(b>=r*.82&&b>g&&mx-mn>14){const L=(r+g+b)/3,R1=Math.min(255,L*1.4+14),G1=L*.42+4,B1=L*.5+8;v=(255<<24|B1<<16|G1<<8|R1)>>>0;if(EM.has(c))EM.add(v)}else v=0;DUSKED.set(c,v)}if(v)d[i]=v}};

/* ---------- moving through one hit ---------- */
/* which clip, and which of its blows, hit number i of this attack is. c: one pair per hit, clip: one clip for all of them */
const blowOf=(m,i)=>m.c?m.c[Math.min(i,m.c.length-1)]:[m.clip||'a',i];
RIG.clip={slam:(f,h)=>h[4]||(f.d.ph?f.d.ph[f.phase].slam:f.d.slam)||.24,from:f=>f.cur&&f.cur.big?[{x:196,y:76}]:[f.tip],
 wind(f,h,tg){const m=f.cur||{},i=f.ci||0,[n,k]=blowOf(m,i),c=f.cl,M=clipsOf(f)[n],T=now+h[0]+this.slam(f,h);f.ci=i+1;
  if(!(c&&c.n===n&&c.out&&k>c.k&&k<M.hits.length))playClip(f,n,{tg,from:m.big&&f.sung?4.3:k>0&&!(k<M.hits.length&&c&&c.n===n)?Math.max(0,M.hits[Math.min(k,M.hits.length-1)]-.45):0});
  Object.assign(f.cl,{out:1,k:Math.min(k,M.hits.length-1),tg});clipTo(f,T,M.hits[f.cl.k]);f.cl.rate=m.big?1:Math.max(1,(M.len-M.hits[f.cl.k])/.95);if(m.big){home();snd('wyrm-rails',{in:h[0]+this.slam(f,h)})||SFX.cast()}},
 flash(f,h,type){f.glint=type+1;if(f.cur&&f.cur.big)return void fxAdd('gold',{o:{x:196,y:76},c:FLASH[2].c,d:.42});fxAdd(type===2?'gold':'star',{s:1,o:f.tip,c:FLASH[type].c,d:type===2?.3:.22})},
 hit(){SFX.whoosh()},end(f){f.glint=0},
 /* the shot goes on over the dark frame, and the fight comes back with the result */
 async hold(f,h,r){if(!(f.cur&&f.cur.big))return;f.sung=1;if(r==='parry')SFX.parry();else SFX.heavy();await wait(.76);whiteout=.5;quake(14)},
 parried(){},
 land(f,h,tg,r){const m=f.cur||{},open=r==='hit'||r==='miss';if(m.steal&&open&&!coach.drill&&G.sp>0){G.sp--;pop(tg[0].x,tg[0].y-70,'-1 skill point','#ffcf7a',20,1.2)}
  if(m.onward&&r!=='parry'&&!f.falter){f.late-=4000;pop(spot(f).cx,spot(f).ty,'Ahead of time','#ff9a4a',20,1.1)}
  if(!m.team)for(const c of tg)fxAdd('spray',{x:c.x+4,y:c.y-24,c:h[3]===2?'#ffc93c':'#ffb060',c2:'#fff6ea',d:.35,r:20})},
 rest(f){const c=f.cl;f.ci=0;if(!f.alive||f.hp<=0)return;if(f.falter)return void(c&&/fall|falter/.test(c.n)||f.d.down&&f.d.boss?0:clipPose(f,'falter'));if(c&&c.out&&c.k<c.m.hits.length-1)toIdle(f,.35)}};

/* ---------- who waits at the station ---------- */
/* attacks are written down once: the plans, the enemy window and the trainer all read them from here. t: what the window says */
const ACT3={
 hare:f=>[{n:'Both Ears',clip:'a',h:[[.5,0,.62],[.42,0,.66,f.v?1:0]],t:f.v?'Two quick hits, the second one red.':'Two quick hits.'},{n:'Forged Tickets',clip:'b',steal:1,h:[[.85,0,.85]],t:'If it lands, your team loses a skill point.'}],
 hound:f=>[{n:'Vanishing Lunge',clip:'a',h:[[.9,0,1.25,f.v?2:0]],t:'It disappears halfway. Watch the signal, not the hound.'},{n:'Calling Light',clip:'b',team:1,h:[[.95,0,.62,1]],t:'Every other turn.'}],
 parasol:f=>[{n:'Three Thrusts',clip:'a',h:[[.5,0,.42],[.42,0,.42],[.66,0,.7,f.v?1:0]],t:f.v?'The last one is late and red.':'The last one is late.'},{n:'Long Way Down',clip:'b',splash:1,h:[[1.35,0,1.15,2]],t:'Up on the umbrella, down on the blade. Every third turn.'}],
 rhino:f=>[{n:'Full Steam',clip:'a',splash:1,h:[[1.1,0,1.2,f.v?2:0]],t:'One slow, heavy charge.'},{n:'Shaking Ground',clip:'b',team:1,h:[[1.15,0,.7,1]],t:'Every third turn.'}],
 warden:f=>[{n:'Door First',clip:'a',h:[[.8,0,1.15]],t:'One heavy push.'},{n:'The Open Door',clip:'b',team:1,h:[[1.05,0,.42,1],[.46,0,.42,1]],t:'Two waves of light, both red.'},{n:'Behind the Door',t:'Always on. Enemies beside it take 25% less damage until it Falters.'}],
 courser:()=>[{n:'Hooves',clip:'c',h:[[.62,0,.66],[.6,0,.78]],t:'Two heavy kicks.'},{n:'Burning Mane',clip:'b',team:1,h:[[1.15,0,.72,1]],t:'Every third turn.'},{n:'Straight Through',clip:'a',team:1,onward:1,h:[[1.25,0,.85,2]],t:'Every third turn. Unless somebody parries it, its next turn comes 40% sooner.'}],
 master:()=>[{n:'Green, Amber, Red',clip:'a',h:[[.62,0,.5],[.55,0,.6,2],[.6,0,.7,1]],t:'The colours are the signals: either, parry, dodge.'},{n:'Now Arriving',clip:'b',team:1,h:[[1.35,0,.85,1]],t:'Every third turn. A train nobody else can see.'},{n:'Change of Platform',t:'Everyone with him acts half a turn sooner. Used when he is not alone.'}],
 duskwyrm:f=>WYRM[f.phase]};
const MOVE3=(f,i)=>ACT3[f.id](f).filter(m=>m.h)[i];
/* c: which clip each hit belongs to */
const WYRM=[0,
 [{n:'Coal and Teeth',c:[['bite',0],['claw',0]],h:[[.66,0,.7],[.7,0,.8]],t:'A bite, then a claw.'},{n:'Headlamp',clip:'lamp',team:1,h:[[1.05,0,.42,1],[.5,0,.42,1]],t:'Two red flashes over everyone.'},{n:'Dead Weight',c:[['bite',0],['bite',0],['claw',0]],h:[[.6,0,.5],[.62,0,.5],[1.05,0,.95,2]],t:'Two bites, then the claw hangs and turns gold.'}],
 [{n:'Out of the Dark',clip:'dive',team:1,h:[[1.05,0,.72]],t:'It dives at everyone.'},{n:'Both Sides',clip:'snap',h:[[.56,0,.62],[.46,0,.62]],t:'Two bites, one from each side.'},{n:'The Whole Floor',clip:'floor',team:1,h:[[1.2,0,.78,1]],t:'Fire over the whole platform.'},{n:'Three Passes',c:[['snap',0],['snap',1],['dive',0]],h:[[.54,0,.5],[.44,0,.5],[1,0,.9,2]],t:'Two bites, then a gold dive.'}],
 [{n:'Three Passes',c:[['snap',0],['snap',1],['dive',0]],h:[[.48,0,.5],[.4,0,.5],[1,0,.95,2]],t:'Two bites, then a gold dive.'},{n:'The Whole Floor',clip:'floor',team:1,h:[[1.1,0,.8,1]],t:'Fire over the whole platform.'},{n:'No Way Back',c:[['snap',0],['snap',1],['snap',0],['dive',0]],h:[[.46,0,.46],[.4,0,.46],[.5,0,.46],[.95,0,.8,1]],t:'Three bites, then a red dive.'},{n:'Out of the Dark',clip:'dive',team:1,h:[[.95,0,.78]],t:'It dives at everyone.'}]];
const DEPART={n:'The Last Departure',clip:'ult',big:1,team:1,h:[[6,2,1.9,2,.5]],t:'Charges for a turn first. Make it Falter in time and it is cancelled.'};
for(const id of['hare','hound','parasol','rhino','warden','courser','master'])FP[id]={idle:{die:0},wind:{},strike:{},hit:{},falter:{},dead:{},cast:{},hang:{}};
Object.assign(FOE,{
 hare:{name:'Fareling',vname:'Dusk Fareling',el:'storm',rig:'clip',clip:1,col:'#ffc870',hp:520,cad:44,atk:100,def:42,spd:120,slam:.24,tall:62,wide:18,bits:['#ffc870','#8a5ac0','#fff0d0'],info:'Its ears are long strips of tickets. It hits fast, and the tickets it throws cost you a skill point.',vinfo:'The second hit is red.',
  plan(f){return MOVE3(f,(f.mv++ +f.slot)%3===1?1:0)}},
 hound:{name:'Wickhound',vname:'Dusk Wickhound',el:'shade',rig:'clip',clip:1,col:'#ffb04c',hp:600,cad:46,atk:106,def:42,spd:112,slam:.22,tall:72,wide:26,bits:['#ffb04c','#4a3a70','#ffe6a0'],info:'Carries the last lamp of the night shift. It vanishes in the middle of its lunge.',vinfo:'The lunge turns gold.',
  plan(f){return MOVE3(f,(f.mv++ +f.slot)%2)}},
 parasol:{name:'Veiled Fencer',vname:'Dusk Fencer',el:'tide',rig:'clip',clip:1,col:'#c89aff',hp:560,cad:56,atk:108,def:44,spd:108,slam:.22,tall:88,wide:17,bits:['#c89aff','#ffc060','#7a2a50'],info:'While more than half of its Cadence is left, the umbrella is open and soaks 30% of the damage.',vinfo:'The last thrust is red.',
  veil:1,soak:f=>f.veil===0?1:.7,plan(f){return MOVE3(f,(f.mv++ +f.slot)%3===2?1:0)}},
 rhino:{name:'Boilerhorn',vname:'Dusk Boilerhorn',el:'flame',rig:'clip',clip:1,col:'#ff8a3c',hp:860,cad:66,atk:122,def:62,spd:86,slam:.28,tall:72,wide:38,bits:['#ff8a3c','#4a3a70','#d8c8e8'],info:'Slow, heavy and hard to stop. Its charge also hits whoever stands beside the target.',vinfo:'The charge turns gold.',
  plan(f){return MOVE3(f,(f.mv++ +f.slot)%3===1?1:0)}},
 warden:{name:'Doorbearer',vname:'Dusk Doorbearer',el:'iron',rig:'clip',clip:1,col:'#ffd27a',hp:780,cad:62,atk:110,def:70,spd:92,slam:.26,tall:92,wide:26,bits:['#ffd27a','#6a4aa0','#3a2a5c'],info:'Holds a carriage door in front of the others: enemies beside it take 25% less damage until it Falters.',vinfo:'Tougher and stronger.',
  plan(f){return MOVE3(f,(f.mv++ +f.slot)%3===2?1:0)}},
 courser:{name:'Cindermane',el:'flame',rig:'clip',clip:1,elite:1,col:'#ff8a3c',hp:2900,cad:112,atk:182,def:66,dr:.85,spd:106,slam:.26,tall:100,wide:36,bits:['#ff8a3c','#ffd07a','#7a2040'],info:'The express that stopped for nobody. Parry it when it runs through, or it comes round again sooner.',
  plan(f){return MOVE3(f,f.mv++%3)}},
 master:{name:'The Lord of Departures',el:'echo',rig:'clip',clip:1,elite:1,col:'#c89aff',hp:2650,cad:116,atk:178,def:72,dr:.85,spd:100,slam:.24,tall:110,wide:22,bits:['#c89aff','#ffd07a','#3a2460'],info:'He still decides who leaves and when. His three signals come in the colours of the defend signals.',
  plan(f,short){const n=f.mv++,o=only(f);if(n%3===1&&o.length&&!short)return{act:async()=>{say('Change of Platform · everyone with him acts sooner',1.8);look(f.x-40,126,1.3,.3);playClip(f,'call',{tg:alive()});SFX.cast();await wait(.45);for(const e of o)if(e.alive){e.dist=Math.max(0,e.dist-5000);fxAdd('ring',{x:e.x,y:e.y-26,c:'#ffd07a',d:.6,r:46});pop(spot(e).cx,spot(e).ty,'Sooner','#ffd07a',20,1.1)}await wait(1);home()}};return MOVE3(f,n%3===2?1:0)}},
 duskwyrm:{name:'The Duskwyrm',boss:1,rig:'clip',clip:1,el:'flame',col:'#ffb648',hp:13500,cad:130,atk:470,def:66,dr:.65,spd:100,tall:112,wide:64,bits:['#ffb648','#ff4a3c','#b8a0ff'],big:'The Last Departure',scene:1,
  words:['',' · the lamp comes on',' · it swallows the light',' · nothing leaves after this'],crop:[196,50,172,146],
  ph:[0,{spd:100,cad:130,slam:.26},{spd:110,cad:145,slam:.25},{spd:120,cad:160,slam:.24}],
  at:()=>{const y=G.boss&&G.boss.fly?-14:0;return{px:280,py:88+y,bx:262,by:118+y,sx:246,sy:138+y,cx:291,cy:112+y,ty:54}},
  jolt(){const f=G.boss;if(!f.falter&&!(f.cl&&f.cl.out&&!f.cl.idle))playClip(f,'hit',{bl:.05})},
  /* after coming back to a fight in the middle of it */
  drained(f){if(f.fly&&place===AT3){setPlace(AT3+1);f.y=f.hy=190;f.x=f.hx=296}},
  wake(f){Object.assign(f,{x:291,y:194,hx:291,hy:194,cl:null,qv:{},sung:0,spr:bspr});f.po.die=0},
  /* the trainer: on the ground or in the air, without the scene between them */
  take(f){f.cl=null;f.qv={};Object.assign(f,f.fly?{x:296,y:190,hx:296,hy:190}:{x:291,y:194,hx:291,hy:194});setPlace(AT3+(f.fly?1:0));home()},
  down(f){playClip(f,f.fly?'fall1':'fall0',{bl:.06,hold:1});wait(.56).then(()=>{if(f.falter)SFX.heavy()})},up(f){toIdle(f,.55)},
  async next(f){if(f.fly)return;home();look(210,112,1.02,.4);const T=playClip(f,'turn',{bl:.2}),own=snd('wyrm-dark',{in:1.4,g:-1});own||SFX.falter();await wait(1.4);whiteout=.8;freeze=.1;own||SFX.boom();setPlace(AT3+1);await wait(1.8);whiteout=.9;SFX.heavy();await wait(T-3.3);f.fly=1;f.x=f.hx=296;f.y=f.hy=190;f.qv={up:230};playClip(f,'in',{bl:0});await wait(.85);SFX.boom();await wait(.9);if(f.falter)this.down(f)},
  plan(b){const L=[...WYRM[b.phase],...rough('duskwyrm',b.phase)];if(b.phase===3&&!b.charge&&b.mv%4===0){b.mv++;return{act:async()=>{b.charge=1;b.cad=Math.min(b.cad,105);say('The Last Departure is coming. Break its Cadence!',2.4);look(262,104,1.2);const T=playClip(b,'charge');snd('wyrm-whistle',{g:-7})||SFX.cast();await wait(.8);SFX.boom();await wait(T-.9);home()}}}
   if(b.charge){b.charge=0;return b.sung?{...DEPART,h:[[1.7,2,1.9,2,.5]]}:DEPART}return L[b.mv++%L.length]},
  async fin(f){const own=snd('end-duskwyrm');home();look(215,112,1.02,.5);playClip(f,'end',{bl:.06,hold:1});for(const t of[0,.5,.5]){await wait(t);quake(10);own||SFX.heavy()}tween(f.po,{die:1},1.25,'lin');await wait(1.72);whiteout=1;setPlace(AT3);own||SFX.bell();await wait(.9);f.gone=1}}});
/* where the station is in the list of places. The one after it is the same station once the clock is dark */
const AT3=2;

/* portraits: one of them standing still. Cropped round the head for the turn order, whole for the book */
const shade4=new Spr(232,178),FACE3={hare:[92,108],hound:[62,66],parasol:[97,42],rhino:[52,118],warden:[104,36],courser:[62,50],master:[103,38],duskwyrm:[202,58,84,63]};
function pic3(id,v,t=0){drawClip({id,d:FOE[id],spr:shade4,slot:-1,x:300,y:190,hx:300,hy:190,po:{die:0},tip:{},hand:{},v},t,1);shade4.done();return shade4.c}
function shot3(e,wd,ht,at){const id=e.replace('*','');pic3(id,e.endsWith('*'));return at?crop(shade4,...at,wd,ht):crop(shade4,AX-wd/2|0,AY-ht+8,wd,ht)}
