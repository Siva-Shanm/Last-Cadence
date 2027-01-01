/* ---------- Refrains: every free upgrade belongs to one, and enough of one kind adds something on top.
   Duskmarks: after an elite, one move of somebody who beat it changes for the rest of the run ---------- */
/* u: its upgrades. s: what 2, 4, 6 and 8 of them add. Level II counts as two, pairs do not count */
const REFRAIN={
 parry:{n:'Parry',c:'#fff0c8',u:['third','spring','riposte','ribbon','ranks','teeth'],s:['Parries drain 1 more Cadence.','Counters hit 20% harder.','The first hit you take each fight does not break your parry streak.','A second hero joins each counter for half damage.']},
 dodge:{n:'Dodge',c:'#8fd8ff',u:['sidestep','slip','dancer','wall','last','coat'],s:['Each dodge gives 2 energy.','After a dodge, the next hit on that hero deals 15% less.','Dodging a whole combo gives 1 skill point.','Dodging a whole combo triggers a counter at half strength.']},
 ult:{n:'Ultimate',c:'#ff9ac4',u:['after','refund','pause','bitter','vane','ember'],s:['Ultimates deal 6% more damage.','Start each fight with 10 more energy.','An ultimate gives the others 8 energy.','The first damaging ultimate of each fight strikes again at half strength.']},
 falter:{n:'Falter',c:'#ff8a5c',u:['opening','toll','silence','finish','first','hinge','spoils'],s:['Faltered enemies take 5% more damage.','Making an enemy Falter gives 1 skill point.','Falter delays enemies 10% longer.','An enemy\'s first Falter costs it 10% of its max HP, bosses 4%. It never finishes one off.']},
 skill:{n:'Skill',c:'#9be88f',u:['gift','step','hoard','lastm','loose','pocket','again'],s:['Skills deal 5% more damage.','Start each fight with 1 more skill point.','Every fifth skill point you spend in a fight comes back.','Every eighth skill point you spend makes that skill hit 50% harder.']}};
const STEPS=[2,4,6,8],refOf=u=>Object.keys(REFRAIN).find(k=>REFRAIN[k].u.includes(u));
const refHas=(k,ups=RUN?RUN.ups:{})=>REFRAIN[k].u.reduce((a,u)=>a+(ups[u]||0),0);
/* is this step of a Refrain working right now */
const ref=(k,n)=>!!RUN&&!practice&&refHas(k)>=n;
/* what a pick would bring: how many there are after it, and the step it reaches */
function refGain(u,n){const k=refOf(u);if(!k)return null;const a=refHas(k),b=a+n,s=STEPS.findIndex(x=>a<x&&b>=x);return{k,a,b,s,next:STEPS.find(x=>x>b)}}
const refTag=(u,n)=>{const g=refGain(u,n);if(!g)return'';const r=REFRAIN[g.k];return`<br><i class="ref" style="--r:${r.c}">${r.n} ${g.b}${g.s>=0?`: ${r.s[g.s]}`:g.next?` of ${g.next}`:''}</i>`};

/* [hero, which move, text, what the effect is called in the code] */
const DUSK={
 v1:['vesper','basic','Strikes twice for 60% ATK instead of once for 100%.'],
 v2:['vesper','skill','The last hit that uses up a Seam bursts for another 120% ATK.'],
 v3:['vesper','ult','If it defeats an enemy, half of her energy comes back.'],
 b1:['bastion','skill','A shield that breaks hits the attacker for 120% of Bastion\'s DEF, once per enemy turn.'],
 b2:['bastion','ult','60% more damage to Faltered enemies.'],
 b3:['bastion','pas','After a perfect combo, the next Knuckle Down hits every enemy in full.'],
 h1:['hex','basic','Also jumps to a second enemy at half strength, and can slow that one too.'],
 h2:['hex','skill','That ally\'s next basic attack gives 1 more skill point.'],
 h3:['hex','ult','Also pushes every enemy back 15% of a turn.'],
 t1:['tallow','basic','Hits and heals twice when the enemy has Faltered.'],
 t2:['tallow','skill','That ally\'s next attack deals 25% more damage.'],
 t3:['tallow','pas','A heal with all five parries behind it also burns every enemy for 12% of Tallow\'s max HP.'],
 f1:['fathom','basic','On a Waterlogged enemy the crow follows, at half strength.'],
 f2:['fathom','skill','The enemies beside the target get Waterlogged too.'],
 f3:['fathom','pas','The crow also hits a second enemy for half.'],
 o1:['ode','basic','While the song is full, it hits every enemy.'],
 o2:['ode','skill','While it lasts, getting hit costs no notes.'],
 o3:['ode','pas','The song holds 14 notes instead of 10, but every fight starts without any.'],
 g1:['vigil','basic','10% more damage for each skill point the team holds.'],
 g2:['vigil','skill','Everyone else on the team gets half of it.'],
 g3:['vigil','ult','The next skill anyone uses drains double Cadence.'],
 m1:['maul','basic','Fully charged, it leaves the target taking 15% more damage from everyone for 2 turns.'],
 m2:['maul','skill','Each charge used means 8% less damage taken until his next turn.'],
 m3:['maul','ult','If it makes an enemy Falter, Maul acts again right away.'],
 e1:['ocellus','basic','Stores a parry too, and Eyes Open stores 2.'],
 e2:['ocellus','skill','During Heavy Lids he takes another 35% less damage.'],
 e3:['ocellus','ult','Leaves 3 parries stored.'],
 s1:['sagitta','pas','The free shot also hits the enemies next to it for half.'],
 s2:['sagitta','skill','Two more arrows.'],
 s3:['sagitta','ult','Lasts one turn longer.'],
 r1:['harrow','basic','Drains 8 more Cadence from an enemy with his arrow in it.'],
 r2:['harrow','skill','The enemies next to the target get an arrow too.'],
 r3:['harrow','pas','When an enemy with his arrow in it Falters, the team gets 1 skill point.'],
 j1:['velella','pas','Two more heals for each Falter.'],
 j2:['velella','skill','The rest of the team gets half the healing and the same extra Cadence drain.'],
 j3:['velella','ult','Drains 15 more Cadence.']};
/* has this run got it. dm: and is that hero in the fight */
const dusk=k=>!!RUN&&!practice&&!!RUN.dusk&&!!RUN.dusk[k],dm=k=>dusk(k)&&!!G.h[DUSK[k][0]]&&G.h[DUSK[k][0]].alive;
const duskName=k=>AB[DUSK[k][0]][DUSK[k][1]].n,DKIND={basic:'Basic',skill:'Skill',ult:'Ultimate',pas:'Passive'};
/* two at random, only for heroes who were in the fight against the elite */
function duskOffer(team){const l=shuffle(Object.keys(DUSK).filter(k=>team.includes(DUSK[k][0])&&!dusk(k))).slice(0,2);return l.length?l:null}
function takeDusk(j){const k=RUN.omen&&RUN.omen[j];if(!k)return null;(RUN.dusk=RUN.dusk||{})[k]=1;RUN.omen=null;saveRun();return k}

/* ---------- what they do in a fight. combat.js, pride.js and boons.js call these ---------- */
const songMax=()=>dusk('o3')?14:SONG.max;
/* damage of the ultimates that hit: the main part. foretell() and the second strike use the same numbers */
const ULTS={vesper:c=>stat(c,'atk')*3.8,bastion:c=>stat(c,'def')*2.6,tallow:c=>S.mass(c),fathom:c=>stat(c,'atk')*1.5,ode:c=>stat(c,'atk')*(.8+.22*G.notes),maul:c=>stat(c,'atk')*PRIDE.last};
/* strength of one hit on an enemy, from Refrains and Duskmarks */
function refBonus(c,f,o){if(!RUN||practice)return 1;let m=1;if(G.ul===c&&ref('ult',2))m*=1.06;if(f.falter&&ref('falter',2))m*=1.05;if(skilled(c,o)){if(ref('skill',2))m*=1.05;if(G.brim)m*=1.5}
 if(G.ul===c&&c.id==='bastion'&&f.falter&&dusk('b2'))m*=1.6;if(f.torn>0)m*=1.15;if(glowing(c,o))m*=1.25;return m}
/* the hero Tallow lit: only their own next attack counts, not a counter or the crow */
const glowing=(c,o)=>c.glow>0&&!o.counter&&!o.crow&&(G.ul===c||G.active===c);
/* does this many more points reach the eighth one */
const brims=n=>n>0&&ref('skill',8)&&Math.floor((G.used+n)/8)>Math.floor(G.used/8);
/* which enemy a second, smaller hit goes to */
const other=f=>beside(foes(),f).concat(foes()).find(o=>o!==f&&o.hp>0);
/* Tallow's heal with a full flame */
function wildfire(c){if(!foes().length)return;SFX.cast();for(const o of foes()){fxAdd('pillar',{x:spot(o).cx,y:o.d.boss?186:o.y,c:'#ff9a45',d:.5});hit1(c,o,stat(c,'hp')*.12,{splash:1})}}
/* the ultimate's second strike. val was worked out before the first one */
async function encore2(c,val){G.echoed=1;const f=tgt();if(!f||f.hp<=0)return;await wait(.1);pop(c.x,c.y-64,'Again','#ff9ac4',26,1.1);SFX.whoosh();quake(6);for(const o of c.id==='vesper'?[f]:foes())mark(c,o,1);if(c.id==='vesper')deal(c,f,val*.5,{over:1,big:1});else aoe(c,f,val*.5,{big:1});await wait(.35)}
/* a counter after dodging everything, or the second hero of a counter */
async function strikeBack(c,f,k,word){if(!c||!c.alive||f.hp<=0)return;const s=spot(f);if(word)pop(c.x,c.y-60,word,'#8fd8ff',22,1);await dash(c,front(f,6),lane(f));pose(c,'strike',.06);await wait(.05);slash(s.sx+4,s.sy,34,-2.2,1,DEF[c.id].col);mark(c,f);hit1(c,f,best(c)*RULE.counter[0]*k*(rel('rope')?2:1)*(ref('parry',4)?1.2:1),{cad:RULE.counter[1]*k,counter:1});await wait(.22);await back(c)}

/* ---------- Crossroads: before a normal fight, two roads up. Each shows who stands on it and what it pays. Rolled when the shop opens, so nothing changes by looking ---------- */
const ROADX={coins:['More coins','This fight pays 70% more coins.'],heal:['A place to rest','Everyone heals 20% after the fight.'],pick:['A wider choice','One more free upgrade to pick from.']};
const crossAt=l=>l>2&&kindOf(l)==='normal'&&l!==PER+1&&l!==NOON+1&&!(RUN.teach&&l===3);
const FODDER=[['clapper','clapper','ringer'],['shearbill','shearbill','glazier'],['hare','hare','hound']];
/* the same kind of fight, one step up: another enemy, or a stronger version of one of them. null when it cannot get worse */
function harder(enc,l){const plain=enc.map((e,i)=>i).filter(i=>!enc[i].endsWith('*')&&FOE[enc[i]].vname),star=l>(l>NOON?NOON+4:l>PER?PER+3:6);
 if(enc.length<3&&(!star||!plain.length||Math.random()<.5))return[...enc,any(FODDER[areaOf(l)])];
 if(star&&plain.length){const i=any(plain);return enc.map((e,k)=>k===i?e+'*':e)}return null}
const softer=enc=>{const l=enc.map((e,i)=>i).filter(i=>enc[i].endsWith('*'));if(!l.length)return enc;const i=any(l);return enc.map((e,k)=>k===i?e.slice(0,-1):e)};
const heft=e=>e.reduce((a,x)=>a+(x.endsWith('*')?1.5:1),0);
function rollRoads(l){const R=shuffle(Object.keys(REFRAIN).filter(k=>REFRAIN[k].u.some(u=>pool().includes(u)))),W1=shuffle(waysTo(l));let a=W1[0],b=null;for(const e of[...W1.slice(1),a,a]){b=harder(e,l);if(b&&heft(b)>heft(a))break;b=null}if(!b){b=a;a=softer(a);if(a===b)a=b.slice(1)}
 if(!hasPick(l))R.length=0;const L=[{e:a,r:R[0]},{e:b,r:R[1%R.length],x:any(Object.keys(ROADX).filter(k=>k!=='pick'||hasPick(l)))}];
 /* the Folded Map finds a third */if(kept('map'))L.push({e:W1[1]||harder(softer(a),l)||a,r:R[2%R.length]});return L.map(o=>({e:o.e,r:o.r||null,x:o.x||null}))}
/* how many picks of a road's Refrain there will be at least, and out of how many */
const roadPick=o=>{const n=3+(rel('mirror')?1:0)+kept('open')+(wing(RUN.lvl+1)?1:0)+(o.x==='pick'?1:0);return[o.r?Math.min(n-1,REFRAIN[o.r].u.filter(u=>pool().includes(u)).length):0,n]};
function takeRoad(i){const o=RUN.roads&&RUN.roads[i];if(!o)return false;RUN.road={r:o.r,x:o.x};RUN.next=o.e;RUN.roads=null;RUN.phase='camp';return climb()}
/* enemies that stand on every road: the only ones a shopkeeper can warn about */
const onAll=()=>RUN.next||RUN.roads&&RUN.roads[0].e.filter(e=>RUN.roads.every(o=>o.e.includes(e)));
const foeFace=e=>`<span class="ff"><img src="${FACE[e]}" alt="">${FOE[e.replace('*','')][e.endsWith('*')?'vname':'name']}<img class="el" src="${icon('s:el-'+FOE[e.replace('*','')].el)}" alt="${EL[FOE[e.replace('*','')].el].n||''}"></span>`;
const roadBtn=(o,i)=>{const[m,n]=roadPick(o),r=o.r&&REFRAIN[o.r];return`<button class="up road${o.x?' hot':''}" data-o="${i}" style="--c:${r?r.c:'#ffc46b'}"><span><b class="h3">${['The low road','The high road','The road on the map'][i]}${o.x?' <i class="nc">Harder</i>':''}</b><span class="ffs">${o.e.map(foeFace).join('')}</span><span class="pays">${r?`<span><img class="ico" src="${icon('f:'+o.r)}" alt="">Your free pick: ${m>1?'at least '+m:'1'} of ${n} ${m>1?'are':'is'} for the ${r.n} Refrain.</span>`:`<span>${hasPick(RUN.lvl+1)?'A free pick, as always.':'No free pick after this one.'}</span>`}${o.x?`<span><img class="ico" src="${icon({coins:'coin',heal:'heal',pick:'gift'}[o.x])}" alt="">${ROADX[o.x][1]}</span>`:''}</span></span></button>`};

/* ---------- how all of it is shown ---------- */
const refList=(ups=RUN.ups)=>Object.keys(REFRAIN).filter(k=>refHas(k,ups));
/* one row for each Refrain that has started, with its four steps */
const refRows=()=>refList().map(k=>{const r=REFRAIN[k],n=refHas(k);return`<div class="refr" style="--r:${r.c}"><img class="ico" src="${icon('f:'+k)}" alt=""><span><b class="h3">${r.n} <small>${n}</small></b>${r.s.map((t,i)=>`<span class="${n>=STEPS[i]?'on':''}"><b>${STEPS[i]}</b> ${t}</span>`).join('')}</span></div>`}).join('');
const duskHave=()=>Object.keys(RUN&&RUN.dusk||{}).filter(k=>DUSK[k]);
/* the choice after an elite */
function omen(){const l=RUN.omen,c=popup(null,`<h2>A Duskmark</h2><p>What you just beat leaves something behind. Take one. It changes that move for the rest of this run.</p><div class="two dusk">${l.map((k,i)=>{const[h,m,t]=DUSK[k];return`<button data-omen="${i}" style="--c:${DEF[h].col}"><img class="ico" src="${icon('d:'+k)}" alt=""><b class="h3">${duskName(k)}</b><i>${DEF[h].name}, ${DKIND[m].toLowerCase()}</i><span>${t}</span></button>`}).join('')}</div>`,'');c.querySelectorAll('[data-omen]').forEach(b=>b.onclick=()=>{const k=takeDusk(+b.dataset.omen);if(!k)return;snd('pick')||SFX.pick();happy=performance.now()+600;line=`${DEF[DUSK[k][0]].name}'s ${duskName(k)} is different now.`;shut();paintCamp();startAt()});focusOn(c.querySelector('[data-omen]'))}
/* icons: a Refrain is a plain sign in its own colour, a Duskmark is a low sun over the hero's colour with the sign of its move */
const tints=c=>R(...[.38,.72,1].map(k=>'#'+[1,3,5].map(i=>Math.min(255,n0(parseInt(c.slice(i,i+2),16)*k*1.05)).toString(16).padStart(2,'0')).join('')));
const REFSIGN={parry(s,m){for(const g of[-1,1]){s.cap(22-g*13,37,22+g*12,8,2.8,.8,m);s.line(22-g*14,30,22-g*6,36,GOLD[1],2)}spark(s,22,21,6,WHITE)},
 dodge(s,m){for(const[y,x0,x1]of[[12,4,18],[21,2,14],[30,6,20]])s.cap(x0,y,x1,y,1,1.8,m);s.poly([[24,6],[34,10],[40,22],[34,35],[24,39],[30,22]],m);s.poly([[15,10],[22,6],[27,22],[22,39],[15,34],[20,22]],[m[0],m[0],m[1]])},
 ult(s,m){const p=[];for(let i=0;i<16;i++)p.push(pt([22,22],i*22.5,i%2?7:i%4?13:20));s.poly(p,m);s.ell(22,22,5,5,[WHITE,WHITE,WHITE])},
 falter(s,m){s.ell(22,22,17,17,m);s.ell(22,22,12,12,BLK);let a=[26,2];for(const b of[[20,12],[26,19],[17,26],[24,33],[18,43]]){s.line(...a,...b,WHITE,3);a=b}},
 skill(s,m){s.poly([[22,3],[38,22],[22,41],[6,22]],m);s.poly([[22,11],[31,22],[22,33],[13,22]],BLK);s.poly([[22,15],[28,22],[22,29],[16,22]],GOLD)}};
function duskIcon(s,k){const[h,m]=DUSK[k],c=tints(DEF[h].col);s.ell(22,22,20,20,c);s.ell(22,22,17,17,R('#1a0d22','#2a1430','#43203f'));for(let y=8;y<26;y++)for(let x=10;x<35;x++)if((x-22)**2+(y-25)**2<110)s.px(x,y,GOLD[y<17?2:y<21?1:0]);s.line(6,26,38,26,c[2],2);s.line(10,30,34,30,GOLD[0]);
 const g=[22,33];if(m==='basic')s.cap(16,37,28,30,1.8,.8,C.steel);else if(m==='skill')s.poly([[22,28],[27,33],[22,38],[17,33]],c);else if(m==='ult'){const p=[];for(let i=0;i<8;i++)p.push(pt(g,i*45,i%2?2.4:6.4));s.poly(p,[WHITE,WHITE,WHITE])}else{s.ell(...g,5,5,c);s.ell(...g,2.6,2.6,BLK)}}
