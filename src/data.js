/* ---------- game data ---------- */
/* how many skill points a team can hold, and the most anything can raise it to. spMax() in combat.js has the live number */
const SP_BASE=5,SP_TOP=8;
/* Seraph's Echo: what a parry does once the song is full */
const BLAST=.9;
const n0=v=>Math.round(v);
const DEF={
 vesper:{name:'Vesper',el:'shade',col:'#f0668c',weap:'Blade',maxE:110,st:{hp:1000,atk:130,def:60,spd:112,cr:35,cd:80,dis:0,er:100,ehr:0,res:10},
  W:['reprise',{id:'tithe',n:'Bloodtithe',b:{cd:24},t:"Crits heal Vesper for 9% of the damage dealt. Healing past full becomes a shield, up to 12% of her max HP."}]},
 bastion:{name:'Bastion',el:'iron',col:'#f2ad4a',weap:'Gauntlet',maxE:110,st:{hp:1400,atk:80,def:130,spd:90,cr:5,cd:50,dis:40,er:100,ehr:0,res:20},
  W:['titan',{id:'mercy',n:'Gilded Mercy',b:{hp:200},t:'Hold the Line also heals the team for 2% of Bastion\'s max HP.'}]},
 hex:{name:'Hex',el:'storm',col:'#5fd0bb',weap:'Staff',maxE:120,st:{hp:1040,atk:95,def:65,spd:122,cr:5,cd:50,dis:0,er:110,ehr:40,res:40},
  W:[{id:'hour',n:'Stolen Hour',b:{spd:8},t:"Quicken's bonuses are 50% stronger, but Hex's next turn comes 20% later."},'thunder']},
 tallow:{name:'Tallow',el:'flame',col:'#a5d65a',weap:'Lantern',maxE:110,st:{hp:1050,atk:70,def:70,spd:102,cr:5,cd:50,dis:0,er:100,ehr:0,res:30},
  W:['ember',{id:'twin',n:'Twinpyre',b:{spd:8},t:"Heals are 60% stronger, but each skill or ultimate that heals costs Tallow 5% of current HP."}]},
 fathom:{name:'Fathom',el:'tide',col:'#63b4f0',weap:'Blade',maxE:110,st:{hp:1040,atk:105,def:62,spd:106,cr:20,cd:60,dis:0,er:100,ehr:0,res:15},
  W:['undertow',{id:'grin',n:"Leviathan's Grin",b:{cr:15},t:'The crow hits Waterlogged enemies twice as hard.'}]},
 ode:{name:'Ode',el:'echo',col:'#f4a8c0',weap:'Staff',maxE:120,st:{hp:1050,atk:105,def:68,spd:110,cr:5,cd:50,dis:0,er:100,ehr:0,res:30},
  W:['evensong',{id:'echo',n:"Seraph's Echo",b:{atk:18},t:`Parries add 3 notes instead of 2. A parry while the song is full also blasts the attacker for ${BLAST*100}% of Ode's ATK.`}]},
 vigil:{name:'Vigil',el:'storm',col:'#ffd45c',weap:'Lantern',maxE:90,st:{hp:1100,atk:105,def:70,spd:112,cr:5,cd:50,dis:0,er:100,ehr:0,res:25},
  W:[{id:'orrery',n:'Midnight Orrery',b:{hp:100},t:'Burning Late lasts 3 turns instead of 2.'},'corona']},
 maul:{name:'Maul',el:'flame',col:'#ff4d42',weap:'Gauntlet',maxE:120,st:{hp:1100,atk:108,def:64,spd:100,cr:20,cd:60,dis:0,er:100,ehr:0,res:10},
  W:['pride',{id:'sunfang',n:'Sunfang',b:{cr:12},t:'When a charged attack defeats an enemy, 1 skill point comes back.'}]},
 ocellus:{name:'Ocellus',el:'echo',col:'#c9a8ff',weap:'Polearm',maxE:100,st:{hp:1120,atk:138,def:72,spd:104,cr:15,cd:60,dis:0,er:100,ehr:0,res:10},
  W:['quarter',{id:'eye',n:'Second Sight',b:{atk:20},t:'He starts every fight with 3 parries already stored.'}]},
 sagitta:{name:'Sagitta',el:'shade',col:'#a873ff',weap:'Bow',maxE:110,st:{hp:1000,atk:108,def:62,spd:110,cr:15,cd:50,dis:0,er:100,ehr:0,res:10},
  W:['shrike',{id:'hornbow',n:'Duskthorn',b:{atk:16},t:'Cadence she would drain from an enemy in Falter turns into 25% more damage.'}]},
 harrow:{name:'Harrow',el:'iron',col:'#f0905a',weap:'Bow',maxE:110,st:{hp:1160,atk:100,def:78,spd:97,cr:5,cd:50,dis:0,er:100,ehr:0,res:20},
  W:['winter',{id:'greatbow',n:'Ironbough',b:{atk:20},t:'The arrow of Deep Set stays in for one turn longer, and parrying that enemy drains 7 more Cadence.'}]},
 velella:{name:'Velella',el:'tide',col:'#ffa796',weap:'Polearm',maxE:100,st:{hp:1180,atk:98,def:72,spd:105,cr:5,cd:50,dis:0,er:100,ehr:0,res:20},
  W:['rounds',{id:'siphon',n:'Ebbglass',b:{hp:150},t:'Falter pays out 4 more heals, and each one also goes to the ally with the least HP.'}]}};
/* ---------- weapons ----------
   Two heroes share each type. A hero has five: a signature, earned by a deed, the general weapon they start with, their partner's, and two more of the type.
   Places 0 and 1 are the hero's own two, as they always were in saves. 2 is the partner's, 3 and 4 the newer ones. atk in b is the hero's main stat */
const TYPE={Blade:['vesper','fathom'],Gauntlet:['bastion','maul'],Staff:['hex','ode'],Lantern:['tallow','vigil'],Polearm:['ocellus','velella'],Bow:['sagitta','harrow']};
const GENERAL={
 reprise:{n:"Dusk's Reprise",b:{atk:24},t:'Each non-crit gives your next hit 20% more CRIT Rate, stacking until you crit.'},
 undertow:{n:'Undertow',b:{atk:16},t:i=>`Each of your hits drains 4 more Cadence${i==='fathom'?", the crow's too":''}.`},
 titan:{n:"Titan's Burden",b:{atk:24,spd:-6},t:i=>i==='bastion'?'Shields you give drain twice as much Cadence when they are hit. An enemy that hits you without one loses 10.':'Every hit on you costs the enemy 10 Cadence.'},
 pride:{n:'Crimson Pride',b:{atk:16},t:i=>`Your ${i==='maul'?'charged attacks and ultimate drain':'ultimate drains'} 50% more Cadence.`},
 thunder:{n:'Thunderhush',b:{ehr:30},t:'Enemies hit by your basic attack deal 10% less damage for 2 turns.'},
 evensong:{n:'Evensong',b:{spd:8},t:i=>`After each of your turns, the next hit on the team deals 25% less damage and breaks no parry streak${i==='ode'?' and no song':''}.`},
 ember:{n:'Everember',b:{hp:150},t:"Ember, the HP lost lately, lasts 4 turns instead of 2. A full parried combo brings back 15% of everyone's."},
 corona:{n:'Black Corona',b:{atk:18},t:'Skills deal 15% more damage while the team still holds 4 or more skill points.'},
 wyrm:{n:'Silverwyrm',b:{atk:16},t:'Basic attacks strike again for 40%, at another enemy if there is one.'},
 jade:{n:'Sundered Jade',b:{cd:20},t:'You deal 30% more damage to enemies in Falter.'},
 furnace:{n:'Furnace Heart',b:{hp:150},t:'Each parry makes your next attack 12% stronger, up to 60%. Counters do not use it up.'},
 siege:{n:'Siegehorn',b:{def:20},t:'Counters drain twice as much Cadence.'},
 veil:{n:'Monsoon Veil',b:{hp:100},t:'The team starts every fight with a shield worth 8% of max HP.'},
 epistle:{n:'Scarlet Epistle',b:{spd:8},t:'After your skill, the next ally to act deals 15% more damage that turn.'},
 hearth:{n:'Hearthlight',b:{hp:150},t:'Allies below 40% HP take 20% less damage.'},
 moon:{n:'Moonfall',b:{spd:8},t:'The first 3 full parried combos of a fight each heal the team for 8% of max HP.'},
 shrike:{n:'Shrikewing',b:{spd:8},t:'You deal 35% more damage to enemies still at full HP.'},
 lode:{n:'Lodestar',b:{cr:12},t:'Your crits drain 6 more Cadence.'},
 widow:{n:'Widowsilk',b:{atk:16},t:'Enemies you hit take 10% more damage from your teammates until your next turn.'},
 winter:{n:'Winterbourne',b:{hp:100},t:'When an enemy recovers from Falter, its next attack deals 25% less damage.'},
 overdue:{n:'Gravewind',b:{atk:16},t:'You deal 30% more damage to enemies below 40% HP.'},
 rounds:{n:'Cinderhook',b:{hp:100},t:'Every third turn you take gives the team 1 skill point.'},
 quarter:{n:'Meridian',b:{cr:12},t:'Every fourth attack you make always crits, with 40% more CRIT DMG.'},
 lotus:{n:'Bloodlotus',b:{atk:16},t:'Each parry opens a petal: you deal 6% more damage for each, up to 5. A hit on you closes one.'}};
const NEWER={Blade:['wyrm','jade'],Gauntlet:['furnace','siege'],Staff:['veil','epistle'],Lantern:['hearth','moon'],Polearm:['overdue','lotus'],Bow:['lode','widow']},SIG={};
for(const ty in TYPE)for(const i of TYPE[ty]){const own=l=>l.find(w=>typeof w==='string'),mate=TYPE[ty].find(o=>o!==i),W0=DEF[i].W;SIG[i]=W0.findIndex(w=>typeof w!=='string');
 const make=id=>{const g=GENERAL[id],b={...g.b};/* the main stat: DEF for Bastion, HP for Tallow, and nobody gains from Effect Hit but Hex */
  if(b.atk&&i==='bastion'){b.def=id==='titan'?30:n0(b.atk*1.25);delete b.atk}if(b.atk&&i==='tallow'){b.hp=140;delete b.atk}if(b.ehr&&i==='ode'){b.atk=14;delete b.ehr}
  return{id,general:1,n:g.n,b,t:typeof g.t==='function'?g.t(i):g.t}};
 DEF[i].mate=mate;DEF[i].WI=[...W0.map(w=>w.id||w),null,...NEWER[ty]];DEF[i].WI[2]=null;DEF[i].make=make}
for(const i in DEF){const d=DEF[i],m=DEF[d.mate];d.WI[2]=m.WI.find(w=>w&&GENERAL[w]&&m.WI.indexOf(w)<2)}
for(const i in DEF){const d=DEF[i];d.W=d.WI.map((id,k)=>GENERAL[id]?d.make(id):d.W[k]);delete d.make}
const slotFor=(i,w)=>DEF[i].WI.indexOf(w);
/* a general weapon belongs to both heroes who can use it. map: META.known, or RUN.own */
const owns=(map,i,k)=>{const m=map&&map[i];if(!m||!DEF[i].W[k])return false;if(m[k])return true;const o=map[DEF[i].mate];return!!(DEF[i].W[k].general&&o&&o[slotFor(DEF[i].mate,DEF[i].W[k].id)])};
/* elements: each one beats the next in RING, and the last beats the first. New characters fill places in the ring; the ring itself never changes */
const RING=['flame','iron','storm','tide','echo','shade'],EL={flame:{n:'Flame',c:'#ff8a4a',v:'melts'},iron:{n:'Iron',c:'#b9c6da',v:'grounds'},storm:{n:'Storm',c:'#8fb8ff',v:'strikes'},tide:{n:'Tide',c:'#4fd3df',v:'muffles'},echo:{n:'Echo',c:'#dcc0ff',v:'pierces'},shade:{n:'Shade',c:'#b98ad8',v:'snuffs'}};
const beats=(a,b)=>(RING.indexOf(a)+1)%RING.length===RING.indexOf(b);
/* 1 when a's hits are strong against b, -1 when they are weak */
const versus=(a,b)=>beats(a,b)?1:beats(b,a)?-1:0;
/* what a character or weapon costs in the starting budget, from the second run on. The weapon everyone starts with is free, other general ones cost 1 */
const COST={vesper:4,bastion:3,hex:5,tallow:4,fathom:4,ode:4,vigil:4,maul:4,ocellus:5,sagitta:5,harrow:4,velella:4,relic:2,W:{ocellus:[0,2,1,1,1],sagitta:[0,2,1,1,1],harrow:[0,2,1,1,1],velella:[0,2,1,1,1],vesper:[0,2,1,1,1],bastion:[0,3,1,1,1],hex:[1,0,1,1,1],tallow:[0,3,1,1,1],fathom:[0,2,1,1,1],ode:[0,2,1,1,1],vigil:[2,0,1,1,1],maul:[0,2,1,1,1]}},BUDGET={normal:13,hard:9};
/* the mark each weapon leaves: effect kind and its two colours */
const WFX={vesper:[{k:'echo',c:'#f0668c',c2:'#ffc0c8'},{k:'bite',c:'#ff4a3a',c2:'#ffb09b'}],bastion:[{k:'weight',c:'#dd8b33',c2:'#ffd98a'},{k:'palm',c:'#ffd98a',c2:'#fff6eb'}],hex:[{k:'clock',c:'#5fd0bb',c2:'#d6fff0'},{k:'bolt',c:'#8fb8ff',c2:'#eef4ff'}],tallow:[{k:'smoke',c:'#a5d65a',c2:'#e6ffb8'},{k:'flame',c:'#ff9a45',c2:'#ffe9a6'}],fathom:[{k:'spray',c:'#63e4ff',c2:'#e8feff'},{k:'bite',c:'#3aa7d8',c2:'#eee2dc'}],ode:[{k:'chime',c:'#ffd98a',c2:'#d2c2ff'},{k:'pulse',c:'#a78cff',c2:'#fff8ff'}],vigil:[{k:'cage',c:'#ffd45c',c2:'#fffbe6'},{k:'cage',c:'#a58cff',c2:'#efe6ff'}],maul:[{k:'claw',c:'#ff4d42',c2:'#ffeccb'},{k:'claw',c:'#ffd878',c2:'#fffaf0'}],ocellus:[{k:'echo',c:'#ffd98a',c2:'#8fb4f0'},{k:'echo',c:'#c9a8ff',c2:'#f7ecff'}],velella:[{k:'flame',c:'#ff9a45',c2:'#ffe9a6'},{k:'spray',c:'#ff9a86',c2:'#d6fff4'}],sagitta:[{k:'bite',c:'#dfe6f7',c2:'#ff9a90'},{k:'bite',c:'#a05cff',c2:'#e8d4ff'}],harrow:[{k:'bolt',c:'#9adcf6',c2:'#f4ffff'},{k:'weight',c:'#ff9a45',c2:'#ffe3b0'}]};
{const X={wyrm:{k:'echo',c:'#c3cbe0',c2:'#ffc95c'},jade:{k:'bite',c:'#7dffc8',c2:'#d2ffe9'},furnace:{k:'weight',c:'#ff9a45',c2:'#ffe9a6'},siege:{k:'weight',c:'#a3adc0',c2:'#ffe39a'},veil:{k:'bolt',c:'#f2b52c',c2:'#fff0b4'},epistle:{k:'chime',c:'#ff95b4',c2:'#e6d0ff'},hearth:{k:'cage',c:'#ff9a45',c2:'#ffe9a6'},moon:{k:'cage',c:'#c9cff2',c2:'#ffffff'},overdue:{k:'echo',c:'#7dffc8',c2:'#dfe2f8'},lotus:{k:'bite',c:'#ff7a70',c2:'#ffd070'},lode:{k:'bolt',c:'#7aa8ff',c2:'#fff0b8'},widow:{k:'bite',c:'#ff3a5c',c2:'#ece6ff'}},own=Object.fromEntries(Object.keys(DEF).map(i=>[i,WFX[i]]));
 for(const i in DEF){const m=DEF[i].mate;WFX[i]=DEF[i].WI.map((w,k)=>k<2?own[i][k]:X[w]||own[m][slotFor(m,w)])}}
/* the share of Ember each of Tallow's moves restores before parries boost it */
const EMBER={basic:.12,skill:.4,ult:.5};
/* on top of that, defending lets Tallow heal HP that is not Ember: this share of Tallow's own max HP for each parry since
   the last heal, half for a dodge, up to 5 parries. A run that never defends gets none of it */
const MEND={basic:.015,skill:.04,ult:.03};
/* Burning Late: how much stronger an ally's skills get */
const warm=(c,k)=>G.flame?`, plus ${n0(mend(c,k))} HP`:`, plus ${n0(stat(c,'hp')*MEND[k])} HP for each parry since the last heal`;
const LATE={dmg:60,cd:40};
/* one line each on what someone is for */
const ROLE={vesper:['Attacker','Hits one enemy hard and crits a lot.'],bastion:['Defender','Shields the team and breaks Cadence fast.'],hex:['Support','Makes an ally act right away and hit harder.'],tallow:['Healer','The only one who can heal the team in a fight.'],fathom:['Attacker','A ghost crow joins in whenever anyone spends a skill point.'],ode:['Support','Defend well and the song makes the whole team hit harder.'],vigil:['Support','Lets the team hold 8 skill points, gives extra ones, and makes skills stronger.'],maul:['Attacker','Puts up to 3 skill points into one huge hit.'],ocellus:['Attacker','Every parry strikes back, speeds him up and makes his next big hit bigger.'],sagitta:['Attacker','Hits hardest while an enemy is in Falter.'],harrow:['Support','Makes one enemy lose Cadence much faster.'],velella:['Support','Whoever hits an enemy in Falter is healed.']};
const LAB={hp:'HP',atk:'ATK',def:'DEF',spd:'SPD',cr:'CRIT Rate',cd:'CRIT DMG',dis:'Disruption',er:'Energy Regen',ehr:'Effect Hit',res:'Effect RES'},PCT=['cr','cd','dis','er','ehr','res'];
/* the weapon everyone starts with */
const GEN=Object.fromEntries(Object.keys(DEF).map(i=>[i,1-SIG[i]]));
const ALL=['vesper','bastion','hex','tallow','fathom','ode','vigil','maul','ocellus','sagitta','harrow','velella'];
/* the current team, front to back */
let IDS=['vesper','bastion','hex'],RUN=null,practice=true;
let gear={...GEN};try{const g=JSON.parse(localStorage.getItem('lastcadence.gear'));for(const i of ALL)if(g&&DEF[i].W[g[i]])gear[i]=g[i]}catch(e){}
/* does this hero carry that weapon */
const armed=(i,w)=>DEF[i].W[gear[i]].id===w;
const S={bas:c=>stat(c,'def')*.9,shield:c=>stat(c,'hp')*RULE.shield[0]+stat(c,'def')*RULE.shield[1],line:c=>8*(1+stat(c,'dis')/100)*(armed('bastion','titan')?2:1),qa:c=>(15+Math.max(0,stat(c,'spd')-100)*.4)*(armed('hex','hour')?1.5:1),qs:()=>15*(armed('hex','hour')?1.5:1),snuff:c=>stat(c,'hp')*.11,mass:c=>stat(c,'hp')*.24,slow:c=>clamp(.6*(1+stat(c,'ehr')/100)*.9,0,1)};
/* Fathom's crow, and Ode's song: one note is this much more damage for the whole team */
/* Ode's shield on every third parry in a row */
const CHORD=.05;
const CROW={hit:.5,cad:4,wet:1.2,turns:2},SONG={max:10,note:3,start:3};
/* the four newest. Ocellus: stored parries and the stance. Sagitta: what a point of Cadence is worth on an enemy in Falter. Harrow: the mark. Velella: the sips */
/* back: what his own parry strikes back for, gain: energy for every parry of the team, soon: how much sooner his turn comes, now and nowPer: Eyes Open without the stance */
/* back: what each parry strikes back for, a teammate's for half. gain: energy for every parry of the team. soon: how much sooner his own parry brings his turn. each, own: how many a parry stores. now and nowPer: Eyes Open on an enemy in Falter, without the stance. slip, slipGain, half: what a dodge, or a hit in the stance, still stores, gives and counts for */
const OCE={back:2,gain:7,soon:1000,now:2.6,nowPer:.8,slip:1,slipGain:4,half:.5,max:10,calm:.4,each:2,own:3,rel:5,per:1.8,/* Eyes Open on everybody but the target */side:.5,top:8,relCad:36,ultCad:36,base:3,cut:1,counter:1.4,start:3},SAG={/* extra energy for her own moves, and for each free shot */regen:5,gain:10,cad:12,n:5,shot:.36,each:6,side:.5,conv:.05,up:.5,dmg:.15,rain:1.7,rainCad:18,free:1,freeCad:8,/* rush: how much sooner her turn comes when somebody Falters. nail: how much longer her skill keeps them down */rush:4000,nail:1500},HAR={/* how much longer a Falter lasts with his arrow in */slip:1500,cad:13,hit:1.2,skCad:12,mark:.4,turns:2,pas:.15,ult:1.6,ultCad:36,cap:.6},VEL={heal:.05,per:.06,cup:5,cad:.25,ult:1.5,ultCad:15,leech:.2,leechF:.4,sip:.025,sips:4};
/* an enemy in Falter cannot be parried, so there is nothing to wait for */const quickEyes=c=>c.id==='ocellus'&&!c.stance&&RULE.arms&&!!G.target&&G.target.falter&&G.target.hp>0,oceNow=c=>OCE.now+OCE.nowPer*(c.eyes||0);
const oceRel=c=>OCE.rel+OCE.per*(c.seen||0),sagConv=c=>SAG.conv*(wears(c,'hornbow')?1.25:1),harTurns=()=>HAR.turns+(armed('harrow','greatbow')?1:0);
const AB={
 vesper:{basic:{n:'Needlepoint',d:c=>`100% ATK (${n0(stat(c,'atk'))}). Drains 10 Cadence.`},skill:{n:'Open Seam',d:c=>`160% ATK (${n0(stat(c,'atk')*1.6)}). The team's next 3 hits each deal ${n0(stat(c,'atk')*.4)} extra.`},ult:{n:'Last Word',d:c=>`380% ATK (${n0(stat(c,'atk')*3.8)}). Drains 25 Cadence. Every 1% CRIT Rate over 100% becomes 2% CRIT DMG.`},pas:{n:'Flourish',d:c=>`Crits give ${n0(5*stat(c,'er')/100)} energy. Each parry adds 25% CRIT Rate to her next attack, up to 75%.`}},
 bastion:{basic:{n:'Knuckle Down',d:c=>`90% DEF (${n0(S.bas(c))}). Drains ${n0(15*(1+stat(c,'dis')/100))} Cadence. Neighbours take half.`},skill:{n:'Hold the Line',d:c=>`Shields the team for ${n0(S.shield(c))}, 2 turns. Hitting a shield costs the attacker ${n0(S.line(c))} Cadence.`},ult:{n:'Faultline',d:c=>`260% DEF (${n0(stat(c,'def')*2.6)}) to every enemy. Drains ${n0(45*(1+stat(c,'dis')/100))} Cadence from the target and half from the rest, then ${n0(12*(1+stat(c,'dis')/100))} after each of their next 2 turns.`},pas:{n:'Heavy Hands',d:c=>`Disruption also lengthens Falter's delay, now ${n0(30*(1+stat(c,'dis')/100))}% of a turn.`}},
 hex:{basic:{n:'Static',d:c=>`80% ATK (${n0(stat(c,'atk')*.8)}). ${n0(S.slow(c)*100)}% chance to slow the target by 15% for 2 turns.`},skill:{n:'Quicken',d:c=>`An ally acts next, with +${n0(S.qa(c))}% ATK and +${n0(S.qs())}% SPD for 2 turns.`},ult:{n:'Overture',d:()=>`Moves both allies forward half a turn, clears their debuffs, and gives +20% CRIT Rate and +40% CRIT DMG for 2 turns.`},pas:{n:'Unbothered',d:()=>`Shrugging off a debuff refunds 1 skill point, once per turn. Each ally can only be pulled forward once between Hex's turns.`}},
 tallow:{basic:{n:'Snuff',d:c=>`11% max HP (${n0(S.snuff(c))}). Drains 10 Cadence. Restores ${EMBER.basic*100}% of the most hurt ally's Ember${warm(c,'basic')}.`},skill:{n:'Rekindle',d:c=>`Restores ${EMBER.skill*100}% of one ally's Ember${warm(c,'skill')}.`},ult:{n:'Candlemas',d:c=>`24% max HP (${n0(S.mass(c))}) to every enemy, then restores ${EMBER.ult*100}% of everyone's Ember${warm(c,'ult')}.`},pas:{n:'Keep the Flame',d:()=>`Ember is HP lost in the last 2 turns. It glows on the HP bar. Each parry makes Tallow's next heal 20% stronger and lets it heal older wounds too, up to 5 parries. A dodge counts as half.`}},
 fathom:{basic:{n:'Cast Off',d:c=>`90% ATK (${n0(stat(c,'atk')*.9)}). Drains 10 Cadence.`},skill:{n:'Haul In',d:c=>`140% ATK (${n0(stat(c,'atk')*1.4)}). Drains 15 Cadence and leaves the enemy Waterlogged. The crow follows.`},ult:{n:'Full Fathom Five',d:c=>`150% ATK (${n0(stat(c,'atk')*1.5)}) to every enemy and leaves them Waterlogged. For 2 turns the crow also dives on every parry, and Waterlogged enemies take 20% more damage from the whole team.`},pas:{n:'Carrion Tide',d:c=>`Whenever anyone spends a skill point, the crow hits their target for 50% ATK (${n0(stat(c,'atk')*CROW.hit)}) and leaves it Waterlogged for 2 turns. If that enemy is gone, it goes for a Waterlogged one, then for the weakest.`}},
 ode:{basic:{n:'Grace Note',d:c=>`90% ATK (${n0(stat(c,'atk')*.9)}). Drains 10 Cadence and adds 1 note.`},skill:{n:'Twicetold',d:()=>'Adds 3 notes and gives allies 12 energy. For 2 turns every note counts double.'},ult:{n:'Showstopper',d:c=>`80% ATK to every enemy, plus 22% for each note (now ${n0(stat(c,'atk')*(.8+.22*(G.h[c.id]===c?G.notes:0)))}). Then fills the song. It cannot lose notes for 2 turns.`},pas:{n:'Carry the Tune',d:()=>`A song of up to ${songMax()} notes. Each one gives the team ${SONG.note}% more damage. Parries add 2 notes and dodges 1. A hero getting hit costs 3. Every third parry in a row shields the team for ${CHORD*100}% of their max HP.`}},
 vigil:{basic:{n:'Lamplight',d:c=>`70% ATK (${n0(BASIC.vigil(c))}). Drains 8 Cadence.`},skill:{n:'Burning Late',d:()=>`An ally's skills deal ${LATE.dmg}% more damage and ${LATE.cd}% more CRIT DMG for ${armed('vigil','orrery')?3:2} turns.`},ult:{n:'Overtime',d:()=>`Gives 3 skill points, plus 1 for each perfect combo since the last time, up to 5${G.h.vigil&&G.on?`. Now ${3+Math.min(2,G.perf)}`:''}.`},pas:{n:'Eight Lamps',d:()=>`While Vigil stands, the team can hold 8 skill points instead of 5. A perfect combo gives the team's next skill hit 30% more CRIT DMG.`}},
 maul:{basic:{n:'Rend',d:c=>{const n=c.ch||0;return`${n0(rendAll(n)*100)}% ATK (${n0(stat(c,'atk')*rendAll(n))})${n>1?', last blow hits the rest for half':''}. Drains ${n0(REND[n].c.reduce((a,b)=>a+b,0)*rendCad(n))} Cadence.`}},skill:{n:'Dig In',d:c=>`Charges Rend: 180%, 260%, then 380% ATK. From the second charge it reaches every enemy. Up to 3 a turn, and you still get to attack.`},ult:{n:'The Whole Pride',d:c=>`${PRIDE.n} fast blows for ${n0(PRIDE.blow*100)}% ATK each, then ${n0(PRIDE.last*100)}% ATK (${n0(stat(c,'atk')*PRIDE.last)}) to every enemy. ${PRIDE.per}% more damage for each skill point the team has spent this battle, up to ${PRIDE.top}%${G.h.maul&&G.on?` (now ${prideUp()}%)`:''}. Gives 3 free charges.`},pas:{n:'Paid in Full',d:()=>`A charged Rend counts as a skill and gives no skill point back. Change your mind before you attack and the points come back.`}},
 ocellus:{basic:{n:'Blind Cut',d:c=>c.stance?`Eyes Open: ${n0(oceRel(c)*100)}% ATK (${n0(stat(c,'atk')*oceRel(c))}), ${n0(OCE.side*100)}% of that to every other enemy. Drains ${OCE.relCad} Cadence.`:`100% ATK (${n0(stat(c,'atk'))}). Drains 10 Cadence.`},skill:{n:'Heavy Lids',d:c=>`Until his next turn, enemies aim at him, he takes ${n0(OCE.calm*100)}% less damage and a mistimed parry costs nothing extra. Then his basic is Eyes Open: ${n0(OCE.rel*100)}% ATK, plus ${n0(OCE.per*100)}% for each parry since, half for each dodge or hit on him, up to ${OCE.top} parries. Every other enemy takes ${n0(OCE.side*100)}% of it. Parrying a whole attack opens them right away. On an enemy in Falter there is no wait: ${n0(OCE.now*100)}% ATK, plus ${n0(OCE.nowPer*100)}% for each stored parry (now ${n0(stat(c,'atk')*oceNow(c))}).`},ult:{n:'Last Thing Seen',d:c=>`${n0(OCE.base*100)}% ATK to every enemy, plus one strike of ${n0(OCE.cut*100)}% ATK for each stored parry (now ${c.eyes||0}, so ${n0(stat(c,'atk')*(OCE.base+OCE.cut*(c.eyes||0)))}). Uses them up.`},pas:{n:'Kept in Mind',d:c=>`Every parry of the team stores ${OCE.each}, his own ${OCE.own}, up to ${OCE.max}, gives him ${OCE.gain} energy and strikes back: ${n0(OCE.back*100)}% ATK for his own, half for others. His own also brings his next turn ${OCE.soon/100}% sooner. His dodges still store ${OCE.slip}. His counters deal ${n0((OCE.counter-1)*100)}% more damage.`}},
 sagitta:{basic:{n:'Thornshot',d:c=>`90% ATK (${n0(stat(c,'atk')*.9)}). Drains ${SAG.cad} Cadence.`},skill:{n:'Briarwork',d:c=>`${SAG.n} arrows, ${n0(SAG.shot*100)}% ATK (${n0(stat(c,'atk')*SAG.shot)}) and ${SAG.each} Cadence each${c.dusk?`. Every enemy, others take ${n0(SAG.side*100)}%`:''}. On an enemy in Falter it also pushes its next turn back ${SAG.nail/100}%, twice a Falter.`},ult:{n:'Violet Hour',d:c=>`${n0(SAG.rain*100)}% ATK (${n0(stat(c,'atk')*SAG.rain)}) and ${SAG.rainCad} Cadence to every enemy. For her next 2 turns she drains ${n0(SAG.up*100)}% more, deals ${n0(SAG.dmg*100)}% more damage, and Briarwork reaches every enemy.`},pas:{n:'Fair Game',d:c=>`Cadence she would drain from an enemy in Falter becomes damage, ${n0(sagConv(c)*100)}% ATK for each point. When an enemy Falters, she shoots it once for ${n0(SAG.free*100)}% ATK gains ${SAG.gain} energy, and her next turn comes ${SAG.rush/100}% sooner.`}},
 harrow:{basic:{n:'Long Shot',d:c=>`100% ATK (${n0(stat(c,'atk'))}). Drains ${HAR.cad} Cadence.`},skill:{n:'Deep Set',d:c=>`120% ATK (${n0(stat(c,'atk')*HAR.hit)}). Drains ${HAR.skCad} Cadence. The arrow stays in: that enemy loses ${n0(HAR.mark*100)}% more Cadence from everything for ${harTurns()} of its turns, and its Falter lasts longer.`},ult:{n:'Row by Row',d:c=>`${n0(HAR.ult*100)}% ATK (${n0(stat(c,'atk')*HAR.ult)}) and ${HAR.ultCad} Cadence to every enemy, at most ${n0(HAR.cap*100)}% of its full bar.`},pas:{n:'Broken Ground',d:()=>`The whole team deals ${n0(HAR.pas*100)}% more damage to enemies in Falter.`}},
 velella:{basic:{n:'Small Sips',d:c=>`90% ATK (${n0(stat(c,'atk')*.9)}). Drains 10 Cadence.`},skill:{n:'Borrowed Tide',d:c=>`Heals an ally for ${n0(cupHeal(c))} HP. Each parry of the team since the last time adds ${n0(stat(c,'hp')*VEL.per)}, up to ${VEL.cup}. A dodge adds half. That ally drains ${n0(VEL.cad*100)}% more Cadence for 2 turns.`},ult:{n:'The Sea Comes In',d:c=>`${n0(VEL.ult*100)}% ATK (${n0(stat(c,'atk')*VEL.ult)}) and ${VEL.ultCad} Cadence to every enemy. The team shares ${n0(VEL.leech*100)}% of the damage as healing, ${n0(VEL.leechF*100)}% of what enemies in Falter take.`},pas:{n:'Shared Cup',d:()=>`Hits on an enemy in Falter heal whoever lands them for ${n0(VEL.sip*100)}% of their max HP, ${VEL.sips} times each Falter.`}}};
const PH=[0,{spd:96,cad:90,slam:.27},{spd:110,cad:110,slam:.25},{spd:122,cad:125,slam:.23}];
/* hit: [wind-up seconds, fist, damage multiplier, red?] */
/* hard mode: one attack more for every boss, from its second phase on */
const HARDM={
 bell:{n:'The Rope Comes Down',h:[[.5,0,.42],[.4,1,.42],[.62,0,.5,1],[1,1,.8]],t:'Hard mode only. Two quick, one red, then one that hangs.'},
 perennial:{n:'Full Sun',team:1,h:[[1,2,.42,1],[.7,2,.42],[.95,2,.55,1]],t:'Hard mode only. Red, white, red, over everyone.'},
 duskwyrm:{n:'Every Carriage',team:1,c:[['dive',0],['floor',0],['dive',0]],h:[[1,0,.45],[1.2,0,.45,1],[1,0,.5,2]],t:'Hard mode only. Down, fire, and down again in gold.'}};
const rough=(id,phase)=>RUN&&!practice&&RUN.hard&&phase>1?[HARDM[id]]:[];
const MOVES=[0,
 [{n:'Knell',h:[[.75,0,.8],[.7,1,.8]]},{n:'Three Strikes',h:[[.75,0,.65],[.6,1,.65],[.95,0,.8]],mf:1}],
 [{n:'Late Knell',h:[[.6,0,.6],[.45,1,.6],[1.15,0,.95]],mf:1},{n:'Undertow',team:1,h:[[1.1,2,.75,1]]},{n:'Crosscut',h:[[.55,1,.6],[.8,0,.6,1],[.5,1,.7]]}],
 [{n:'Alarm',h:[[.5,0,.5],[.36,1,.5],[.36,0,.5],[.95,1,.9]]},{n:'Undertow',team:1,h:[[.8,2,.6,1],[1,2,.6,1]]},{n:'Broken Meter',h:[[.45,1,.5],[.85,0,.5],[.38,1,.5],[.38,0,.5],[1.1,1,.9,1]],mf:1}]];
