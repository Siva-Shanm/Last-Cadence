/* ---------- upgrades that change the rules, pair upgrades, relics. Plain stat upgrades are UPS in run.js and only the shop sells them ---------- */
/* [name, text for level n]. Two levels each. 'late' ones join a slot's pool as runs are finished: options, never raw power */
const BOON={
 third:['Third Strike',n=>`Every third parry in a row also hits every enemy for ${n>1?100:60}% ATK or DEF.`],
 sidestep:['Side Step',n=>`Dodging a red attack gives back 1 skill point${n>1?' and 12 energy':''}, once per enemy turn.`],
 slip:['Slipstream',n=>`Each dodge drains ${n>1?8:5} Cadence from the attacker.`],
 spring:['Wound Spring',n=>`Each parry makes that hero's next attack 15% stronger, up to ${n>1?75:45}%.`],
 riposte:['Long Riposte',n=>`Counters also hit the enemies beside the target for ${n>1?'full':'half'} damage.`],
 opening:['Open Door',n=>`When an enemy Falters, the whole team gains ${n>1?22:14} energy.`],
 toll:['Dominoes',n=>`When an enemy falls, the enemies beside it lose ${n>1?28:18} Cadence.`],
 after:['Afterword',n=>`A hero who uses an ultimate gets their next turn ${n>1?50:30}% sooner.`],
 gift:['On the House',n=>`The first ${n>1?'2 skills':'skill'} of each battle ${n>1?'give their points':'gives its point'} back.`],
 step:['Double Step',n=>`Every ${n>1?'second':'third'} basic attack strikes again for 60%.`],
 hoard:['Full House',n=>`A skill point earned while you hold the most you can becomes ${n>1?10:6} energy for everyone.`],
 last:['Last Light',n=>`Once per battle, a hero who would fall stays up with ${n>1?'25% HP':'1 HP'}.`],
 pause:['Grand Pause',n=>`Ultimates drain ${n>1?26:16} more Cadence from the target.`,1],
 refund:['Curtain Call',n=>`An ultimate gives back ${n>1?'2 skill points':'1 skill point'}.`,1],
 ribbon:['Red Ribbon',n=>`From the third parry in a row on, each one heals that hero for ${n>1?3.5:2}% max HP.`,1],
 silence:['Long Silence',n=>`Falter delays an enemy ${n>1?50:25}% longer.`,1],
 finish:['Finishing Note',n=>`Enemies under ${n>1?30:20}% HP take 40% more damage.`,1],
 bitter:['Bitter Medicine',n=>`Getting hit gives that hero ${n>1?16:9} more energy.`,1],
 dancer:['Light Feet',n=>`A dodge adds to your parry streak instead of only keeping it${n>1?', and gives 5 energy':''}.`,1],
 vane:['Weather Vane',n=>`Hitting an enemy you are strong against gives ${n>1?9:5} energy.`,1],
 first:['First Impression',n=>`Hits on an enemy at full HP deal ${n>1?100:60}% more damage.`,1],
 lastm:['Last Match',n=>`While you have no skill points left, skills deal ${n>1?45:28}% more damage.`,1],
 loose:['Loose Change',n=>`Each skill point you still hold after a battle pays ${n>1?5:3} coins.`,1],
 wall:['Thick Walls',n=>`Attacks that hit everyone deal ${n>1?35:20}% less.`,1],
 ranks:['Close Ranks',n=>`A perfect combo gives the whole team a shield worth ${n>1?8:5}% of max HP.`,1],
 teeth:['Bared Teeth',n=>`After a counter, that enemy takes ${n>1?20:12}% more damage until its next turn.`,1],
 coat:['Empty Coat',n=>`Dodging a whole combo makes that hero's next attack ${n>1?60:30}% stronger.`,1],
 ember:['Slow Burn',n=>`Every hero gains ${n>1?7:4} energy at the start of their turn.`,1],
 hinge:['Loose Hinge',n=>`Parries drain ${n>1?7:4} more Cadence from an enemy that is already under half.`,1],
 spoils:['Spoils',n=>`An attack on an enemy in Falter gives that hero ${n>1?8:5} energy.`,1],
 pocket:['Bare Pockets',n=>`A basic attack with no skill points left gives 2${n>1?', and 8 energy':''}.`,1],
 again:['Third Wind',n=>`Every third skill in a fight gives the whole team ${n>1?14:9} energy.`,1]};
/* only offered while both heroes are on the team. One level */
const PAIR={
 vb:['Shared Seam','Bastion\'s Faultline opens a Seam on every enemy. Vesper\'s Open Seam still opens one on her target, as always.','vesper','bastion'],
 vh:['Ahead of the Beat','Quicken on Vesper fills her Flourish.','vesper','hex'],
 vt:['Lit from Within','Last Word restores all of Vesper\'s Ember.','vesper','tallow'],
 vf:['Picked Clean','The crow gets the Seam bonus without using it up.','vesper','fathom'],
 vo:['Solo','While the song is full, Vesper always crits.','vesper','ode'],
 bh:['Static Shield','Hitting a shield slows the attacker.','bastion','hex'],
 bt:['Banked Coals','A third of what Tallow restores also becomes a shield.','bastion','tallow'],
 bf:['Watch Post','The first shield hit in each enemy turn sends out the crow.','bastion','fathom'],
 bo:['Bass Line','The song loses no notes while the hero who gets hit has a shield.','bastion','ode'],
 ht:['Warm Current','Quicken also restores 25% of that ally\'s Ember.','hex','tallow'],
 hf:['Two for Sorrow','Quicken sends the crow twice.','hex','fathom'],
 ho:['Early Entrance','Overture fills the song.','hex','ode'],
 tf:['Fed by Hand','Each crow hit restores 10% of the most hurt hero\'s Ember.','tallow','fathom'],
 to:['Candle Song','Tallow\'s heals add 2 notes.','tallow','ode'],
 fo:['Caw and Response','Each crow hit adds 1 note.','fathom','ode'],
 vg:['Cut by Lamplight','While Vesper has Burning Late, Open Seam lasts 5 hits instead of 3.','vesper','vigil'],
 bg:['Night Guard','Burning Late also gives that ally half of Bastion\'s shield.','bastion','vigil'],
 hg:['Ahead of Schedule','Burning Late also moves that ally up a quarter of a turn, unless Hex already pulled them forward.','hex','vigil'],
 tg:['Night Light','Rekindle gives its skill point back when five parries have fed the flame.','tallow','vigil'],
 fg:['Light on the Water','Skills deal 15% more damage to Waterlogged enemies.','fathom','vigil'],
 og:['Late Show','Each point from Vigil\'s ultimate also adds 2 notes.','ode','vigil'],
 vm:['Follow the Scar','Maul\'s charged attacks open a Seam on the target.','vesper','maul'],
 bm:['Stone and Claw','A fully charged Rend gives Maul half of Bastion\'s shield.','bastion','maul'],
 hm:['Running Start','Quicken on Maul also gives him 1 free charge.','hex','maul'],
 tm:['Fed the Fire','Each charge Maul uses restores 15% of his Ember.','tallow','maul'],
 fm:['Blood in the Water','When Maul puts in 3 points, the crow dives twice.','fathom','maul'],
 om:['Roar Along','Each charge Maul uses adds 1 note.','ode','maul'],
 gm:['One More Hour','A fully charged Rend gives 1 skill point back.','vigil','maul'],
 be:['Shut Door','Heavy Lids also gives Ocellus half of Bastion\'s shield.','bastion','ocellus'],
 es:['Seen Falling','Each of Sagitta\'s free shots stores a parry for Ocellus.','sagitta','ocellus'],
 ej:['Salt and Patience','Each parry of his own during Heavy Lids heals Ocellus for 4% of his max HP.','ocellus','velella'],
 vs:['Open Season','Sagitta\'s free shot opens a Seam for one more hit.','vesper','sagitta'],
 hs:['Nervous Fingers','Briarwork shoots two more arrows while Sagitta has Quicken.','hex','sagitta'],
 sr:['Same Quarry','If Harrow\'s arrow is in it, Sagitta\'s free shot comes twice.','sagitta','harrow'],
 mr:['Wedge','Rend deals 25% more damage to an enemy with Harrow\'s arrow in it.','maul','harrow'],
 rj:['Deep Water','Enemies in Falter give two more of Velella\'s heals.','harrow','velella'],
 tj:['Two Remedies','Borrowed Tide also brings back 25% of that ally\'s Ember.','tallow','velella']};
/* won from the boss, kept for the slot, one per run for 2 budget. Every one has a catch */
const RELIC={
 crack:['Cracked Pendulum','Parries drain double Cadence.','A dodge breaks your parry streak.'],
 glass:['Flooded Hourglass','Battles start with full skill points.','Everyone gains energy 20% slower.'],
 rope:['Frayed Rope','Counters deal double damage.','Hits you take hurt 15% more.'],
 mute:['Stopped Watch','Faltered enemies take 40% more damage.','Enemies have 15% more Cadence.'],
 candle:['Black Candle','The team deals 20% more damage.','Nobody starts a battle above 75% HP.'],
 anchor:['Little Anchor','The first hit each hero takes in a battle does nothing.','Enemies start half a turn ahead.'],
 purse:['Drowned Purse','Start the run with 120 coins.','Shops cost 25% more.'],
 tab:['Open Tab','Skills still work with no points left. You can owe up to 2.','While you owe points, hits you take hurt 30% more.'],
 pawn:['Pawned Ring','Each skill point spent adds 4% damage for the rest of the battle, up to 40%.','Battles start with only 1 skill point.'],
 shield:['Burnt Shield','A team without Bastion or Tallow deals 25% more damage.','Everyone has 10% less max HP.'],
 mirror:['Second Mirror','Free picks show 4 upgrades instead of 3.','The first shop reset is not free.']};
const rel=id=>!!RUN&&!practice&&RUN.relic===id;
const duo=k=>{const p=PAIR[k];return!!up('p:'+k)&&p.slice(2).every(i=>G.h[i]&&G.h[i].alive)};
/* name, text and highest level of anything a run can carry */
const isPair=u=>u.startsWith('p:'),cap=u=>BOON[u]?2:isPair(u)?1:3;
const gift=(u,n=1)=>BOON[u]?{n:BOON[u][0],d:BOON[u][1](n)}:isPair(u)?{n:PAIR[u.slice(2)][0],d:PAIR[u.slice(2)][1]}:{n:UPS[u][0],d:UPS[u][1]};
/* two new ones for every finished run. Counted from the runs played, so older saves catch up and nothing is added twice */
function unlocks(){const l=META.unl=META.unl||[],late=Object.keys(BOON).filter(u=>BOON[u][2]),got=[];while(l.length<Math.min(late.length,META.runs*2)){const u=any(late.filter(x=>!l.includes(x)));l.push(u);got.push(u)}if(got.length)store.set('meta',META);return got}
const pool=()=>Object.keys(BOON).filter(u=>(!BOON[u][2]||(META.unl||[]).includes(u))&&(RUN.ups[u]||0)<2);
const pairs=()=>Object.keys(PAIR).filter(k=>PAIR[k].slice(2).every(i=>RUN.team.includes(i))&&!RUN.ups['p:'+k]).map(k=>'p:'+k);
/* the free pick: rule changers, sometimes with a pair upgrade among them */
/* from: the Refrain the road paid with. All but one of the picks come out of it, as far as there are any left */
function offer(n,from){const all=shuffle(pool()),mine=from?all.filter(u=>refOf(u)===from).slice(0,n-1):[],l=[...mine,...all.filter(u=>!mine.includes(u))].slice(0,n),p=pairs();if(p.length&&Math.random()<.4)l.splice(n-1,1,any(p));if(l.length<n)l.push(...shuffle(Object.keys(UPS).filter(u=>(RUN.ups[u]||0)<3)).slice(0,n-l.length));return shuffle(l)}

/* ---------- what they do in a fight. combat.js calls these ---------- */
const best=c=>Math.max(stat(c,'atk'),stat(c,'def'),c.id==='tallow'?S.snuff(c):0);
const hunting=()=>!!G.h.fathom&&G.h.fathom.alive&&G.h.fathom.buffs.some(b=>b.n==='Hunt');
const singing=()=>!!G.h.ode&&G.h.ode.alive;
const songMult=()=>singing()?1+SONG.note/100*G.notes*(G.h.ode.buffs.some(b=>b.n==='Twicetold')?2:1):1;
function sing1(v){if(!singing())return;if(v<0&&G.h.ode.buffs.some(b=>b.n==='Encore'||b.n==='Twicetold'&&dusk('o2')))return;const o=G.h.ode,was=G.notes;G.notes=clamp(G.notes+v,0,songMax());if(was===songMax()&&v>0)deed('ode');if(G.notes>was){SFX.note(G.notes);pop(o.x,o.y-66,'+'+(G.notes-was)+(G.notes-was>1?' notes':' note'),'#d2c2ff',20,.8)}else if(G.notes<was)pop(o.x,o.y-66,G.notes-was+' notes','#cba9b4',20,.9)}
/* everything that scales a hit on an enemy, on top of crits, elements and defence */
function bonus(c,f,o){let m=songMult()*(1+.04*(G.fury||0));if(rel('shield')&&!G.h.bastion&&!G.h.tallow)m*=1.25;if(G.ul===c)m*=(1+.12*up('lens'))*(c.id==='maul'?1+prideUp()/100:1);if(up('bare')&&!alive().some(a=>a.shield>0))m*=1+.09*up('bare');if(up('lastm')&&G.sp<1&&skilled(c,o))m*=up('lastm')>1?1.45:1.28;if(up('fuse')&&skilled(c,o))m*=1+.1*up('fuse');if(f.wet>0&&hunting())m*=CROW.wet;if(rel('candle'))m*=1.2;if(skilled(c,o)){for(const b of c.buffs)if(b.sk)m*=1+b.sk/100;if(arm('corona')&&G.sp>=4)m*=1.15;if(f.wet>0&&duo('fg'))m*=1.15}if(f.falter&&rel('mute'))m*=1.4;
 if(c.spring)m*=1+.15*c.spring;if(up('first')&&f.hp===f.max)m*=up('first')>1?2:1.6;if(f.bared>0&&up('teeth'))m*=up('teeth')>1?1.2:1.12;if(up('finish')&&f.hp<f.max*(up('finish')>1?.3:.2))m*=1.4;return m}
function onParry(f,tg){const n=G.streak;for(const c of tg)if(up('spring'))c.spring=Math.min(up('spring')>1?5:3,(c.spring||0)+1);
 if(up('ribbon')&&n>=3)for(const c of tg)heal(c,stat(c,'hp')*(up('ribbon')>1?.035:.02));{const full=G.notes>=songMax();sing1(armed('ode','echo')?3:2);if(full&&singing()&&armed('ode','echo')&&f.alive&&f.hp>0){const o=G.h.ode,s=spot(f);SFX.sing();for(let k=0;k<2;k++)fxAdd('wave',{x:o.x+16,y:o.y-40,x1:s.sx,c:k?'#fff8ff':'#a78cff',d:.35+k*.08,r:22+k*10});hit1(o,f,stat(o,'atk')*BLAST,{cad:4})}}if(hunting())sendCrow(f);
 if(singing()&&n%3===0)for(const a of alive()){const v=stat(a,'hp')*CHORD;if(a.shield<v){a.shield=v;a.shT=2}fxAdd('ring',{x:a.x,y:a.y-24,c:'#f4a8c0',d:.45,r:30})}
 if(up('third')&&n%3===0){const c=tg[0];SFX.bell();fxAdd('ring',{x:300,y:180,c:'#ffd98a',d:.6,r:120,flat:1});for(const o of foes())hit1(c,o,best(c)*(up('third')>1?1:.6),{splash:1})}}
function onDodge(f,tg,type){sing1(1);if(ref('dodge',2))for(const c of tg)energy(c,2);if(ref('dodge',4))for(const c of tg)c.sly=1;if(up('slip'))drain(f,up('slip')>1?8:5);
 if(type===1&&up('sidestep')&&!G.stepped){G.stepped=true;point1();if(up('sidestep')>1)for(const c of alive())energy(c,12);pop(tg[0].x,tg[0].y-68,'+1 skill point','#ffd98a',20,1.1)}
 if(up('dancer')){G.streak++;if(up('dancer')>1)for(const c of tg)energy(c,5)}if(rel('crack'))G.streak=0}
/* a hit outside anyone's own move must not spend a stored bonus */
function hit1(c,f,v,o){const k=c.spring,l=c.flow,e=c.edge;c.spring=0;c.flow=0;deal(c,f,v,o);c.spring=k;c.flow=l;c.edge=e}
/* a skill point from any source; past the limit it can still be worth something */
function point1(n=1){for(;n-->0;)if(G.sp<spMax())G.sp++;else if(up('hoard'))for(const a of alive())energy(a,up('hoard')>1?10:6)}

/* ---------- the crow ---------- */
const BIRD={on:false,x:0,y:0,ang:0,mode:'dive',al:1,id:0},bird=new Spr(130,110);
/* who it goes for: the target if it still stands, then a Waterlogged one, then the weakest. Nobody left: it stays put */
function prey(f){if(f&&f.alive&&f.hp>0)return f;const l=foes().filter(o=>o.hp>0);return l.filter(o=>o.wet>0).sort((a,b)=>a.hp-b.hp)[0]||l.sort((a,b)=>a.hp-b.hp)[0]||null}
async function sendCrow(want,k=1){const c=G.h.fathom,f=c&&c.alive?prey(want):null;if(!f)return false;const id=++BIRD.id,s=spot(f),x0=c.x-26,y0=c.y-66;
 if(!BIRD.on)Object.assign(BIRD,{x:x0,y:y0});Object.assign(BIRD,{on:true,al:1,mode:'hover',ang:-20});SFX.caw();tween(BIRD,{x:lerp(x0,s.sx,.35),y:Math.min(34,s.sy-60),ang:-34},.14,'out');await wait(.14);
 if(id===BIRD.id){BIRD.mode='dive';BIRD.ang=Math.atan2(s.sy-BIRD.y,s.sx-BIRD.x)*57.3;tween(BIRD,{x:s.sx+4,y:s.sy},.15,'in');packed||SFX.whoosh()}await wait(.15);
 if(f.alive&&f.hp>0&&G.on){fxAdd('spray',{x:s.sx,y:s.sy,c:'#63e4ff',c2:'#e8feff',d:.5,r:30});const was=f.wet>0,o2=dusk('f3')&&other(f);if(was)deed('fathom');f.wet=CROW.turns;
  hit1(c,f,stat(c,'atk')*CROW.hit*k*(armed('fathom','grin')&&was?2:1),{cad:CROW.cad*k,crow:1});if(o2&&o2.hp>0){const p=spot(o2);fxAdd('spray',{x:p.sx,y:p.sy,c:'#63e4ff',c2:'#e8feff',d:.45,r:24});hit1(c,o2,stat(c,'atk')*CROW.hit*k*.5,{cad:CROW.cad*k*.5,crow:1,splash:1})}energy(c,4);if(duo('fo'))sing1(1);if(duo('tf')){const a=alive().sort((p,q)=>q.ember-p.ember)[0];if(a&&a.ember>=1)rekindle(a,.1)}}
 /* it breaks into water behind the target, and is back on the arm a moment later */
 if(id===BIRD.id)tween(BIRD,{x:BIRD.x+46,y:BIRD.y-6,al:0,ang:BIRD.ang-50},.22,'out').then(()=>{if(id===BIRD.id)BIRD.on=false});return f}
function drawBird(t){if(!BIRD.on||!G.h.fathom)return;const s=bird,a=BIRD.al;s.clear();drawCrow(ghost(s),[66,55],BIRD.ang,1.15,BIRD.mode,t);s.done();const X=Math.round(BIRD.x-66),Y=Math.round(BIRD.y-55);w.globalAlpha=q.globalAlpha=a;w.drawImage(s.c,X,Y);q.drawImage(s.e,X,Y);w.globalAlpha=q.globalAlpha=1;light(BIRD.x,BIRD.y,70,'#3aa7d8',.9*a)}
