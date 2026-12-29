/* ---------- game data ---------- */
/* how many skill points a team can hold, and the most anything can raise it to. spMax() in combat.js has the live number */
const SP_BASE=5,SP_TOP=8;
/* Seraph's Echo: what a parry does once the song is full */
const BLAST=.9;
const DEF={
 vesper:{name:'Vesper',el:'shade',col:'#f0668c',weap:'Sword',maxE:110,st:{hp:1000,atk:130,def:60,spd:112,cr:35,cd:80,dis:0,er:100,ehr:0,res:10},
  W:[{n:"Dusk's Reprise",b:{atk:24},t:'Each non-crit gives your next hit 20% more CRIT Rate, stacking until you crit.'},{n:'Bloodtithe',b:{cd:24},t:"Crits heal Vesper for 9% of the damage dealt. Healing past full becomes a shield, up to 12% of her max HP."}]},
 bastion:{name:'Bastion',el:'iron',col:'#f2ad4a',weap:'Gauntlet',maxE:110,st:{hp:1400,atk:80,def:130,spd:90,cr:5,cd:50,dis:40,er:100,ehr:0,res:20},
  W:[{n:"Titan's Burden",b:{def:30,spd:-6},t:'Shields drain twice as much Cadence when they are hit.'},{n:'Gilded Mercy',b:{hp:200},t:'Hold the Line also heals the team for 2% of Bastion\'s max HP.'}]},
 hex:{name:'Hex',el:'storm',col:'#5fd0bb',weap:'Wand',maxE:120,st:{hp:1040,atk:95,def:65,spd:122,cr:5,cd:50,dis:0,er:110,ehr:40,res:40},
  W:[{n:'Stolen Hour',b:{spd:8},t:"Quicken's bonuses are 50% stronger, but Hex's next turn comes 20% later."},{n:'Thunderhush',b:{ehr:30},t:'Slowed enemies also deal 8% less damage.'}]},
 tallow:{name:'Tallow',el:'flame',col:'#a5d65a',weap:'Censer',maxE:110,st:{hp:1050,atk:70,def:70,spd:102,cr:5,cd:50,dis:0,er:100,ehr:0,res:30},
  W:[{n:'Everember',b:{hp:150},t:'Ember lasts 4 turns instead of 2.'},{n:'Twinpyre',b:{spd:8},t:"Heals are 40% stronger, but each skill or ultimate that heals costs Tallow 5% of current HP."}]},
 fathom:{name:'Fathom',el:'tide',col:'#63b4f0',weap:'Hook',maxE:110,st:{hp:1040,atk:105,def:62,spd:106,cr:20,cd:60,dis:0,er:100,ehr:0,res:15},
  W:[{n:'Undertow',b:{atk:16},t:'The crow drains twice as much Cadence.'},{n:"Leviathan's Grin",b:{cr:12},t:'The crow hits Waterlogged enemies 40% harder.'}]},
 ode:{name:'Ode',el:'echo',col:'#f4a8c0',weap:'Microphone',maxE:120,st:{hp:1050,atk:105,def:68,spd:110,cr:5,cd:50,dis:0,er:100,ehr:0,res:30},
  W:[{n:'Evensong',b:{spd:8},t:'A hero getting hit costs the song 1 note instead of 3.'},{n:"Seraph's Echo",b:{atk:18},t:`Parries add 3 notes instead of 2. A parry while the song is full also blasts the attacker for ${BLAST*100}% of Ode's ATK.`}]},
 vigil:{name:'Vigil',el:'storm',col:'#ffd45c',weap:'Lantern',maxE:90,st:{hp:1100,atk:105,def:70,spd:112,cr:5,cd:50,dis:0,er:100,ehr:0,res:25},
  W:[{n:'Midnight Orrery',b:{hp:100},t:'Burning Late lasts 3 turns instead of 2.'},{n:'Black Corona',b:{atk:18},t:'Skills deal 15% more damage while the team still holds 4 or more skill points.'}]},
 maul:{name:'Maul',el:'flame',col:'#ff4d42',weap:'Gauntlets',maxE:120,st:{hp:1100,atk:108,def:64,spd:100,cr:20,cd:60,dis:0,er:100,ehr:0,res:10},
  W:[{n:'Crimson Pride',b:{atk:16},t:'Charged attacks drain 50% more Cadence.'},{n:'Sunfang',b:{cr:12},t:'When a charged attack defeats an enemy, 1 skill point comes back.'}]}};
/* elements: each one beats the next in RING, and the last beats the first. New characters fill places in the ring; the ring itself never changes */
const RING=['flame','iron','storm','tide','echo','shade'],EL={flame:{n:'Flame',c:'#ff8a4a',v:'melts'},iron:{n:'Iron',c:'#b9c6da',v:'grounds'},storm:{n:'Storm',c:'#8fb8ff',v:'strikes'},tide:{n:'Tide',c:'#4fd3df',v:'muffles'},echo:{n:'Echo',c:'#dcc0ff',v:'pierces'},shade:{n:'Shade',c:'#b98ad8',v:'snuffs'}};
const beats=(a,b)=>(RING.indexOf(a)+1)%RING.length===RING.indexOf(b);
/* 1 when a's hits are strong against b, -1 when they are weak */
const versus=(a,b)=>beats(a,b)?1:beats(b,a)?-1:0;
/* what a character or weapon costs in the starting budget, from the second run on. Everyone's first weapon is free */
const COST={vesper:4,bastion:3,hex:5,tallow:4,fathom:4,ode:4,vigil:4,maul:4,relic:2,W:{vesper:[0,2],bastion:[0,3],hex:[0,1],tallow:[0,3],fathom:[0,2],ode:[0,2],vigil:[0,2],maul:[0,2]}},BUDGET={normal:13,hard:9};
/* the mark each weapon leaves: effect kind and its two colours */
const WFX={vesper:[{k:'echo',c:'#f0668c',c2:'#ffc0c8'},{k:'bite',c:'#ff4a3a',c2:'#ffb09b'}],bastion:[{k:'weight',c:'#dd8b33',c2:'#ffd98a'},{k:'palm',c:'#ffd98a',c2:'#fff6eb'}],hex:[{k:'clock',c:'#5fd0bb',c2:'#d6fff0'},{k:'bolt',c:'#8fb8ff',c2:'#eef4ff'}],tallow:[{k:'smoke',c:'#a5d65a',c2:'#e6ffb8'},{k:'flame',c:'#ff9a45',c2:'#ffe9a6'}],fathom:[{k:'spray',c:'#63e4ff',c2:'#e8feff'},{k:'bite',c:'#3aa7d8',c2:'#eee2dc'}],ode:[{k:'chime',c:'#ffd98a',c2:'#d2c2ff'},{k:'pulse',c:'#a78cff',c2:'#fff8ff'}],vigil:[{k:'cage',c:'#ffd45c',c2:'#fffbe6'},{k:'cage',c:'#a58cff',c2:'#efe6ff'}],maul:[{k:'claw',c:'#ff4d42',c2:'#ffeccb'},{k:'claw',c:'#ffd878',c2:'#fffaf0'}]};
/* the share of Ember each of Tallow's moves restores before parries boost it */
const EMBER={basic:.12,skill:.4,ult:.5};
/* on top of that, defending lets Tallow heal HP that is not Ember: this share of Tallow's own max HP for each parry since
   the last heal, half for a dodge, up to 5 parries. A run that never defends gets none of it */
const MEND={basic:.015,skill:.04,ult:.03};
/* Burning Late: how much stronger an ally's skills get */
const warm=(c,k)=>G.flame?`, plus ${n0(mend(c,k))} HP`:`, plus ${n0(stat(c,'hp')*MEND[k])} HP for each parry since the last heal`;
const LATE={dmg:60,cd:40};
/* one line each on what someone is for */
const ROLE={vesper:['Attacker','Hits one enemy hard and crits a lot.'],bastion:['Defender','Shields the team and breaks Cadence fast.'],hex:['Support','Makes an ally act right away and hit harder.'],tallow:['Healer','The only one who can heal the team in a fight.'],fathom:['Attacker','A ghost crow joins in whenever anyone spends a skill point.'],ode:['Support','Defend well and the song makes the whole team hit harder.'],vigil:['Support','Lets the team hold 8 skill points, gives extra ones, and makes skills stronger.'],maul:['Attacker','Puts up to 3 skill points into one huge hit.']};
const LAB={hp:'HP',atk:'ATK',def:'DEF',spd:'SPD',cr:'CRIT Rate',cd:'CRIT DMG',dis:'Disruption',er:'Energy Regen',ehr:'Effect Hit',res:'Effect RES'},PCT=['cr','cd','dis','er','ehr','res'];
/* the weapon everyone starts with */
const GEN={vesper:0,bastion:0,hex:0,tallow:0,fathom:0,ode:0,vigil:0,maul:0};
const ALL=['vesper','bastion','hex','tallow','fathom','ode','vigil','maul'];
/* the current team, front to back */
let IDS=['vesper','bastion','hex'],RUN=null,practice=true;
let gear={vesper:0,bastion:0,hex:0,tallow:0,fathom:0,ode:0,vigil:0,maul:0};try{const g=JSON.parse(localStorage.getItem('lastcadence.gear'));for(const i of ALL)if(g&&(g[i]===0||g[i]===1))gear[i]=g[i]}catch(e){}
const S={bas:c=>stat(c,'def')*.9,shield:c=>stat(c,'hp')*RULE.shield[0]+stat(c,'def')*RULE.shield[1],line:c=>8*(1+stat(c,'dis')/100)*(gear.bastion===0?2:1),qa:c=>(15+Math.max(0,stat(c,'spd')-100)*.4)*(gear.hex===0?1.5:1),qs:()=>15*(gear.hex===0?1.5:1),snuff:c=>stat(c,'hp')*.11,mass:c=>stat(c,'hp')*.24,slow:c=>clamp(.6*(1+stat(c,'ehr')/100)*.9,0,1)};
/* Fathom's crow, and Ode's song: one note is this much more damage for the whole team */
/* Ode's shield on every third parry in a row */
const CHORD=.05;
const CROW={hit:.5,cad:4,wet:1.2,turns:2},SONG={max:10,note:3,start:3};
const n0=v=>Math.round(v);
const AB={
 vesper:{basic:{n:'Needlepoint',d:c=>`100% ATK (${n0(stat(c,'atk'))}). Drains 10 Cadence.`},skill:{n:'Open Seam',d:c=>`160% ATK (${n0(stat(c,'atk')*1.6)}). The team's next 3 hits each deal ${n0(stat(c,'atk')*.4)} extra.`},ult:{n:'Last Word',d:c=>`380% ATK (${n0(stat(c,'atk')*3.8)}). Drains 25 Cadence. Every 1% CRIT Rate over 100% becomes 2% CRIT DMG.`},pas:{n:'Flourish',d:c=>`Crits give ${n0(5*stat(c,'er')/100)} energy. Each parry adds 25% CRIT Rate to her next attack, up to 75%.`}},
 bastion:{basic:{n:'Knuckle Down',d:c=>`90% DEF (${n0(S.bas(c))}). Drains ${n0(15*(1+stat(c,'dis')/100))} Cadence. Neighbours take half.`},skill:{n:'Hold the Line',d:c=>`Shields the team for ${n0(S.shield(c))}, 2 turns. Hitting a shield costs the attacker ${n0(S.line(c))} Cadence.`},ult:{n:'Faultline',d:c=>`260% DEF (${n0(stat(c,'def')*2.6)}) to every enemy. Drains ${n0(45*(1+stat(c,'dis')/100))} Cadence from the target and half from the rest, then ${n0(12*(1+stat(c,'dis')/100))} after each of their next 2 turns.`},pas:{n:'Heavy Hands',d:c=>`Disruption also lengthens Falter's delay, now ${n0(30*(1+stat(c,'dis')/100))}% of a turn.`}},
 hex:{basic:{n:'Static',d:c=>`80% ATK (${n0(stat(c,'atk')*.8)}). ${n0(S.slow(c)*100)}% chance to slow the target by 15% for 2 turns.`},skill:{n:'Quicken',d:c=>`An ally acts next, with +${n0(S.qa(c))}% ATK and +${n0(S.qs())}% SPD for 2 turns.`},ult:{n:'Overture',d:()=>`Moves both allies forward half a turn, clears their debuffs, and gives +20% CRIT Rate and +40% CRIT DMG for 2 turns.`},pas:{n:'Unbothered',d:()=>`Shrugging off a debuff refunds 1 skill point, once per turn. Each ally can only be pulled forward once between Hex's turns.`}},
 tallow:{basic:{n:'Snuff',d:c=>`11% max HP (${n0(S.snuff(c))}). Drains 10 Cadence. Restores ${EMBER.basic*100}% of the most hurt ally's Ember${warm(c,'basic')}.`},skill:{n:'Rekindle',d:c=>`Restores ${EMBER.skill*100}% of one ally's Ember${warm(c,'skill')}.`},ult:{n:'Candlemas',d:c=>`24% max HP (${n0(S.mass(c))}) to every enemy, then restores ${EMBER.ult*100}% of everyone's Ember${warm(c,'ult')}.`},pas:{n:'Keep the Flame',d:()=>`Ember is HP lost in the last 2 turns. It glows on the HP bar. Each parry makes Tallow's next heal 20% stronger and lets it heal older wounds too, up to 5 parries. A dodge counts as half.`}},
 fathom:{basic:{n:'Cast Off',d:c=>`90% ATK (${n0(stat(c,'atk')*.9)}). Drains 10 Cadence.`},skill:{n:'Haul In',d:c=>`140% ATK (${n0(stat(c,'atk')*1.4)}). Drains 15 Cadence and leaves the enemy Waterlogged. The crow follows.`},ult:{n:'Full Fathom Five',d:c=>`150% ATK (${n0(stat(c,'atk')*1.5)}) to every enemy and leaves them Waterlogged. For 2 turns the crow also dives on every parry, and Waterlogged enemies take 20% more damage from the whole team.`},pas:{n:'Carrion Tide',d:c=>`Whenever anyone spends a skill point, the crow hits their target for 50% ATK (${n0(stat(c,'atk')*CROW.hit)}) and leaves it Waterlogged for 2 turns. If that enemy is gone, it goes for a Waterlogged one, then for the weakest.`}},
 ode:{basic:{n:'Grace Note',d:c=>`90% ATK (${n0(stat(c,'atk')*.9)}). Drains 10 Cadence and adds 1 note.`},skill:{n:'Refrain',d:()=>'Adds 3 notes and gives allies 12 energy. For 2 turns every note counts double.'},ult:{n:'Showstopper',d:c=>`80% ATK to every enemy, plus 22% for each note (now ${n0(stat(c,'atk')*(.8+.22*(G.h[c.id]===c?G.notes:0)))}). Then fills the song. It cannot lose notes for 2 turns.`},pas:{n:'Carry the Tune',d:()=>`A song of up to 10 notes. Each one gives the team ${SONG.note}% more damage. Parries add 2 notes and dodges 1. A hero getting hit costs 3. Every third parry in a row shields the team for ${CHORD*100}% of their max HP.`}},
 vigil:{basic:{n:'Lamplight',d:c=>`70% ATK (${n0(stat(c,'atk')*.7)}). Drains 8 Cadence.`},skill:{n:'Burning Late',d:()=>`An ally's skills deal ${LATE.dmg}% more damage and ${LATE.cd}% more CRIT DMG for ${gear.vigil===0?3:2} turns.`},ult:{n:'Overtime',d:()=>`Gives 3 skill points, plus 1 for each perfect combo since the last time, up to 5${G.h.vigil&&G.on?`. Now ${3+Math.min(2,G.perf)}`:''}.`},pas:{n:'Eight Lamps',d:()=>`While Vigil stands, the team can hold 8 skill points instead of 5. A perfect combo gives the team's next skill hit 30% more CRIT DMG.`}},
 maul:{basic:{n:'Rend',d:c=>{const n=c.ch||0;return`${n0(rendAll(n)*100)}% ATK (${n0(stat(c,'atk')*rendAll(n))})${n>1?', last blow hits the rest for half':''}. Drains ${n0(REND[n].c.reduce((a,b)=>a+b,0)*rendCad(n))} Cadence.`}},skill:{n:'Dig In',d:c=>`Charges Rend: 180%, 260%, then 380% ATK. From the second charge it reaches every enemy. Up to 3 a turn, and you still get to attack.`},ult:{n:'The Whole Pride',d:c=>`${PRIDE.n} fast blows for ${n0(PRIDE.blow*100)}% ATK each, then ${n0(PRIDE.last*100)}% ATK (${n0(stat(c,'atk')*PRIDE.last)}) to every enemy. ${PRIDE.per}% more damage for each skill point the team has spent this battle, up to ${PRIDE.top}%${G.h.maul&&G.on?` (now ${prideUp()}%)`:''}. Gives 3 free charges.`},pas:{n:'Paid in Full',d:()=>`A charged Rend counts as a skill and gives no skill point back. Change your mind before you attack and the points come back.`}}};
const PH=[0,{spd:96,cad:90,slam:.27},{spd:110,cad:110,slam:.25},{spd:122,cad:125,slam:.23}];
/* hit: [wind-up seconds, fist, damage multiplier, red?] */
const MOVES=[0,
 [{n:'Knell',h:[[.75,0,.8],[.7,1,.8]]},{n:'Three Strikes',h:[[.75,0,.65],[.6,1,.65],[.95,0,.8]],mf:1}],
 [{n:'Late Knell',h:[[.6,0,.6],[.45,1,.6],[1.15,0,.95]],mf:1},{n:'Undertow',team:1,h:[[1.1,2,.75,1]]},{n:'Crosscut',h:[[.55,1,.6],[.8,0,.6,1],[.5,1,.7]]}],
 [{n:'Alarm',h:[[.5,0,.5],[.36,1,.5],[.36,0,.5],[.95,1,.9]]},{n:'Undertow',team:1,h:[[.8,2,.6,1],[1,2,.6,1]]},{n:'Broken Meter',h:[[.45,1,.5],[.85,0,.5],[.38,1,.5],[.38,0,.5],[1.1,1,.9,1]],mf:1}]];
