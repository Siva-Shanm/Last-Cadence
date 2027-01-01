/* ---------- lessons: the first three levels of a first run teach one thing at a time ---------- */
/* What has been learned lives in RUN.teach, so a reload does not start over. `hold` stops the fight clock, `speed` slows it. */
teaching=()=>!!(RUN&&RUN.teach&&!practice&&mode==='battle'&&G.on);
const KEYCAP=k=>`<kbd>${k}</kbd>`,learned=(k,v=1)=>{RUN.teach[k]=v;saveRun()};
let want=null,nextFn=null,shownAt=0,taughtTurn=-1;
/* where to look: the matching part of the screen pulses while the lesson waits */
const point=k=>{want=k;k?document.body.dataset.want=k:delete document.body.dataset.want};
function box(t,p,o={}){const c=$('coach');c.innerHTML=`${o.wheel?wheel(o.wheel):''}<div><b class="h3">${t}</b><p>${p}</p><div class="cb">${o.next?`<button class="go" id="cnext">${o.next===1?'Got it':o.next}</button>`:''}${teaching()?'<button id="cskip">Skip lessons</button>':''}</div></div>`;c.className=o.wheel?'wide':'';c.hidden=false;c.scrollTop=0;if($('cskip'))$('cskip').onclick=skipLessons;if(o.next)$('cnext').onclick=()=>coachNext(true)}
const unbox=()=>{$('coach').hidden=true;point(null)};
/* a card that stops everything until it is read */
function readCard(t,p,o={}){box(t,p,{next:1,...o});hold=true;shownAt=performance.now();return new Promise(r=>nextFn=()=>{nextFn=null;hold=false;unbox();r()})}
/* a key still being mashed from the fight must not close a card nobody has read yet */
const coachNext=click=>{if(nextFn&&(click||performance.now()-shownAt>450))nextFn()};
const nudge=t=>{const c=$('coach');if(t){const e=c.querySelector('p');if(e)e.innerHTML=t}c.classList.remove('nudge');void c.offsetWidth;c.classList.add('nudge')};
function skipLessons(){if(RUN)RUN.teach=null;META.noTeach=1;store.set('meta',META);if(RUN)saveRun();speed=1;hold=false;coach.drill=null;tick=null;const f=nextFn;nextFn=null;unbox();if(f)f();ui()}

/* ---------- lessons on your own turn, at most one a turn ---------- */
const pairUp=u=>{for(const c of[u,...alive().filter(a=>a!==u)])for(const v of[1,-1])for(const f of foes())if(versus(DEF[c.id].el,f.d.el)===v)return{c,f,v}};
const TURNS=[
 {k:'falter',lvl:1,on:()=>RUN.teach.cadence&&foes().some(f=>f.falter),run:()=>readCard('Falter','That enemy ran out of Cadence. Its next turn comes later and hits softer, and it takes 20% more damage until then. Spend your big moves now.')},
 {k:'basic',lvl:1,want:'basic',run:u=>box('Your turn',`Basic attacks are free, and each one earns a skill point.<br>Press ${KEYCAP(keyName('basic'))} or tap <b>${AB[u.id].basic.n}</b>.`)},
 {k:'skill',lvl:1,on:u=>G.sp>0&&!NEEDS(u),want:'skill',run:u=>box('Skills',`Skills are stronger and spend one skill point. The whole team shares them.<br>Press ${KEYCAP(keyName('skill'))} or tap <b>${AB[u.id].skill.n}</b>.`)},
 {k:'cadence',lvl:2,run:()=>readCard('Cadence','The gold bar under an enemy\'s health is its Cadence. Every hit you land drains some, and so does every parry. Empty it and the enemy Falters.')},
 {k:'elements',lvl:2,on:u=>!!pairUp(u),run:u=>{const{c,f,v}=pairUp(u),a=DEF[c.id].el,b=f.d.el,A=DEF[c.id].name;return readCard('Elements',`${A} is ${elTag(a)} and the ${f.name} is ${elTag(b)}. `+(v>0?`${EL[a].n} ${EL[a].v} ${EL[b].n}, so ${A} hits it 25% harder and drains its Cadence faster.`:`${EL[b].n} ${EL[b].v} ${EL[a].n}, so ${A} hits it 20% softer.`)+' On your turn, <b class="up1">▲</b> marks an enemy you are strong against and <b class="dn1">▼</b> one you are weak against. It never changes the damage you take.',{wheel:a})}},
 {k:'ult',lvl:2,want:'ult',run:u=>{u.e=DEF[u.id].maxE;box('Ultimates',`${DEF[u.id].name}'s ring is full. Ultimates do not use up a turn, so you can fire one at any time. This one is on the house.<br>Press ${KEYCAP(keyName('ult'+(IDS.indexOf(u.id)+1)))} or tap the glowing ring.`)}},
 {k:'look',lvl:3,want:'info',run:()=>box('Know your enemy',`Something new. You can check any enemy's health, element and attacks, and the fight waits for you.<br>Press ${KEYCAP(keyName('info'))} or tap <b>Enemy info</b>. The Cantor gives its friends extra hits, so it should go first.`)},
 {k:'ally',lvl:3,on:u=>NEEDS(u)&&G.sp>0&&allies(u).length>0,want:'skill',run:u=>box('Helping an ally',`${AB[u.id].skill.n} works on a teammate. Press ${KEYCAP(keyName('skill'))}, choose ${byPad?'with the stick':'with the arrows or WASD'}, then ${KEYCAP(keyName('skill'))} again. Or just tap.<br>${DEF[u.id].name} makes everyone else better.`)}];
/* gold turns up on normal enemies in the Conservatory, long after the lessons are over */
async function goldCard(){META.gold=1;store.set('meta',META);await readCard('Gold means parry',`<img class="sg" src="${sigIcon(2)}" alt="Gold diamond"> A gold diamond wants a parry, and then nobody is hurt. A dodge still costs about a third.`)}
const NEEDS=u=>u.id==='hex'||u.id==='tallow'||u.id==='vigil'||u.id==='velella';

coach={drill:null,
 /* levels 1 and 2: you move first, so attacking comes before defending. Level 3: the Cantor sings early enough to be seen */
 start(){taughtTurn=-1;if(RUN.lvl===1&&!RUN.teach.basic||RUN.lvl===2&&!RUN.teach.cadence)for(const f of G.foes)f.dist+=9000;if(RUN.lvl===3)for(const f of G.foes)if(f.id==='cantor'){f.mv=2;f.dist=4000}},
 clear(){coach.drill=null;tick=null;nextFn=null;if($('coach'))unbox()},
 async turn(u){point(null);if(taughtTurn===G.log.turns)return;const l=TURNS.find(t=>t.lvl<=RUN.lvl&&!RUN.teach[t.k]&&(!t.on||t.on(u)));if(!l)return;taughtTurn=G.log.turns;
  if(!l.want)learned(l.k);await l.run(u);if(l.want&&teaching()){coach.now=l.k;point(l.want);ui()}},
 /* only the move being taught works until it has been used once */
 ok(k){if(!teaching()||!want||want===k)return true;nudge();return false},
 did(k){if(want&&(want===k)){learned(coach.now);unbox()}},

 /* ---------- lessons while defending: stop, then slow, then full speed ---------- */
 plan(type){const t=RUN.teach;if(type===0){const n=t.white||0;if(n<4)return{k:n<2?'dodge':'parry',mode:n%2?'slow':'stop',on:'white'};if(coach.chain)return{k:'parry',mode:'slow'};return null}
  const on=type===1?'red':'gold',n=t[on]||0;return n<2?{k:type===1?'dodge':'parry',mode:n?'slow':'stop',on}:null},
 async foe(hits){const t=RUN.teach,types=hits.map(h=>h[3]||0);coach.chain=false;
  if(types.includes(0)&&!t.sig){learned('sig');await readCard('Defending','Enemies attack in real time. A white circle means you can parry or dodge. The ring closes on your hero and lands exactly when the hit does.<br>Dodging is the easy one. This first time, the fight will stop for you.')}
  else if(types.includes(0)&&t.white===2&&!t.par){learned('par');await readCard('Parrying','A parry has tighter timing, but it drains the attacker\'s Cadence and charges your ultimate. Press it just as the ring closes.<br>Too early, and you take 25% extra. While you are learning, nothing hurts.')}
  if(types.includes(1)&&!t.red){t.red=0;await readCard('Red means dodge',`<img class="sg" src="${sigIcon(1)}" alt="Red triangle"> A red triangle cannot be parried. Dodge it.`)}
  if(types.includes(2)&&!t.gold){t.gold=0;await goldCard()}
  if(RUN.lvl>1&&t.white>=4&&!t.combo&&hits.length>1&&types.every(k=>!k)){if(!t.tries)await readCard('Counters',`Parry <b>every</b> hit of an attack and your hero strikes back for free, and the team gains a skill point. Parries in a row also drain more and more Cadence.<br>This one has ${hits.length} hits, in slow motion.`);t.tries=(t.tries||0)+1;coach.chain=true}},
 combo(clean){if(!coach.chain)return;coach.chain=false;if(clean||RUN.teach.tries>2)learned('combo')},
 hit(type,ti){const d=coach.plan(type);if(!d)return;const key=keyName(d.k),name=d.k==='dodge'?'Dodge':'Parry';coach.drill=d;speed=d.mode==='stop'?.5:.36;
  box(name,d.mode==='stop'?'Wait for the ring to close...':`In slow motion now. Press ${KEYCAP(key)} or tap <b>${name}</b> as the ring closes.`);
  if(d.mode==='stop'){const at=ti-(d.k==='dodge'?.14:.075);tick=()=>{if(now<at)return;tick=null;hold=d.stopped=true;point(d.k);box('Now!',`Press ${KEYCAP(key)} or tap <b>${name}</b>. The fight is waiting for you.`)}}},
 press(k){const d=coach.drill;if(d.mode!=='stop')return true;if(!d.stopped){nudge();return false}if(!hold)return false;if(k!==d.k){nudge();return false}hold=false;point(null);return true},
 /* true means this hit was only practice and costs nothing */
 result(r){const d=coach.drill,ok=r===d.k||d.k==='dodge'&&r==='parry';coach.drill=null;tick=null;speed=1;unbox();if(!teaching())return false;if(d.on&&!ok){const m=RUN.teach.miss||(RUN.teach.miss={});m[d.on]=(m[d.on]||0)+1;if(m[d.on]>=3){m[d.on]=0;learned(d.on,(RUN.teach[d.on]||0)+1)}}
  if(ok&&d.on){learned(d.on,(RUN.teach[d.on]||0)+1);pop(alive()[0].x+18,alive()[0].y-74,'Good','#9be88f',26,1.1)}return!ok}};
