/* ---------- what stays between runs: sparks, Keepsakes, deeds, who can turn up ---------- */
/* sparks for reaching a level for the first time, win or lose. Later runs get 1 for each elite they pass again and 3 for the Bellwarden.
   Passing the Bellwarden or the Perennial pays every time. The end of a run pays 1 for every 4 levels, and 6 more for finishing. Hard mode pays double for all of it */
const SPARK={3:1,5:2,7:2,9:3,11:3,13:4,15:2,17:3,19:3,21:4,23:4,25:5,27:3,29:4,31:4,33:5,35:6};
/* [name, what level n gives, prices, icon]. Mostly new options, hardly any raw power: the game has to be winnable without any of it. Hard mode ignores the ones in SOFT */
const KEEPS={
 coat:['Warm Coat',n=>`+${[0,3,5][n]}% max HP for everyone.`,[3,6],'oak'],
 edge:['Old Whetstone',n=>`+${[0,3,5][n]}% ATK for everyone.`,[3,6],'whet'],
 pocket:['Sewn-in Pocket',n=>`Start every run with ${20*n} coins.`,[2,4,6],'purse'],
 regular:['Regular Customer',()=>'The first two shop resets are free, not just one.',[5],'peg'],
 open:['Open Hand',()=>'Every free pick shows one more upgrade.',[12],'gift'],
 wind:['Second Wind',()=>'One more restart in every run.',[9],'last'],
 pack:['Packed Bag',()=>'Start every run with a random shop upgrade.',[8],'lunch'],
 candle:['Head Start',()=>'The first free pick of every run comes at level II.',[10],'step'],
 lock:['Second Look',()=>'Once a run, swap the free picks for other ones.',[9],'eye'],
 map:['Folded Map',()=>'Every crossroads shows a third road.',[5],'r-map'],
 voucher:['Voucher',()=>'The first weapon chest you buy in each run is half price.',[7],'chest'],
 guest:['Spare Chair',()=>'The first hero you buy in each run is half price.',[7],'r-chair'],
 haggle:['Haggler',()=>'Everything in the shop costs 10% less.',[8],'loose'],
 tongs:['Doggy Bag',()=>'Food, drinks and other one-fight boosts last two fights.',[6],'tonic'],
 ladle:['Bigger Ladle',()=>'Healing pots heal 15% more.',[5],'heal'],
 wick:['Smelling Salts',()=>'Fallen heroes come back with 40% HP, not 20%.',[6],'bitter'],
 warm:['Warm-up',()=>'The team starts elite and boss fights with 30 more energy.',[8],'jar'],
 dice:['Loaded Coin',()=>'Wagers pay 150 coins, not 100.',[5],'coin'],
 wander:['Wandering Feet',()=>'One more event in each area.',[6],'boots'],
 deep:['Deep Pocket',()=>'Bringing a relic costs 1 instead of 2.',[8],'r-purse'],
 echo:['Bigger Table',()=>'1 more budget to start a run with.',[12],'hoard']},SOFT=['coat','edge','echo'];
const kept=k=>META.keep&&META.keep[k]||0,statKeep=k=>RUN&&!practice&&!RUN.hard?[0,3,5][kept(k)]:0;
const keepCost=k=>KEEPS[k][2][kept(k)];
function buyKeep(k){const c=keepCost(k);if(!c||META.sparks<c)return false;META.sparks-=c;(META.keep=META.keep||{})[k]=kept(k)+1;store.set('meta',META);return true}
const pays=(a,b)=>Object.keys(SPARK).reduce((n,l)=>n+(+l>a&&+l<=b?SPARK[l]:0),0);
/* sparks from a run. Hard mode pays double, a run that skipped ahead nothing. Returns what was paid */
function earn(n){if(!RUN||RUN.skip)return 0;n*=RUN.hard?2:1;if(n){META.sparks+=n;RUN.sparks=(RUN.sparks||0)+n}return n}
/* called on every new level. Ode comes along after this many visits to the Bellwarden, beaten or not */const GATE=3;
function reach(l){if(RUN.skip)return 0;const first=l>META.mile;let n=first?SPARK[l]||0:isElite(l-1)?1:0;if(first)META.mile=l;if(l-1===PER)n+=3;if(l-1===NOON)n+=4;n=earn(n);if(l===PER&&!META.known.ode){/* losing at the Bellwarden's door counts for something too */const k=META.tot.gate=(META.tot.gate||0)+1;if(k>=GATE)learn('ode')}store.set('meta',META);return n}
/* brings a save from any earlier version up to date. Every step runs once */
function ready(m){
 if(m.lay!==NOON&&m.lay!==LEVELS){/* it had 30 levels */if(m.best)m.best=to25(m.best);if(m.mile)m.mile=to25(m.mile);if(m.last)m.last=to25(m.last);m.lay=NOON;
  if(m.mile===undefined){/* it had no Keepsakes: paid once for how far it has been, and nobody it could already meet is taken away */m.mile=m.runs||m.best?m.wins?PER:Math.min(PER,(m.best||0)+1):0;m.sparks=pays(0,m.mile)+Math.min(3,Math.max(0,(m.wins||0)-1));m.keep={};if(m.runs>0)m.old=1;if(m.wins)m.gold=1}
  /* it had no tickets: whoever could turn up in a run by then is simply known */const k=m.known=m.known||{},had={fathom:m.runs>0,vigil:m.old||m.mauled||m.runs>4,maul:m.wins>0,ode:m.wins>0};for(const i in had)if(had[i]&&!k[i])k[i]=[1,0]}
 if(m.lay===NOON){/* it ended with the Perennial. Finished runs stay finished */m.noon=m.full||0;m.lay=LEVELS}
 for(const k of['keep','mir','skins','ach','tot','known'])m[k]=m[k]||{};m.sparks=m.sparks||0;m.mile=m.mile||0;
 if(!m.v8){/* it had tickets and bonds: every ticket and every bond step pays its 10 sparks back, and so does the Keepsake that only helped with tickets */
  const back=10*(Object.values(m.tix||{}).reduce((a,b)=>a+(b||0),0)+(m.hand?1:0)+Object.values(m.bond||{}).reduce((a,b)=>a+(b||0),0))+(m.keep.stub?6:0);m.sparks+=back;if(back)m.back=back;delete m.tix;delete m.bond;delete m.hand;delete m.keep.stub;m.v8=1}
 /* everyone has the general weapon they start with now, and keeps what they had */for(const i in m.known)if(DEF[i]&&m.known[i])m.known[i][GEN[i]]=1;
 /* it had no book: everything up to the best level counts as met, and with a finished run so do the upgrades everyone can find */
 if(!m.seen){const s=m.seen={f:{},u:{}};for(let l=1;l<(m.mile||0);l++)for(const g of l>NOON?ROUTE3[l-NOON-1]:l>PER?[...ROUTE2[0][l-PER-1],...ROUTE2[1][l-PER-1]]:ROUTE[l])for(const e of g)s.f[e]=1;if(m.runs>0)for(const u of[...Object.keys(BOON).filter(u=>!BOON[u][2]),...(m.unl||[]),...Object.keys(UPS)])s.u[u]=1;for(const r of m.relics||[])s.u[r]=1}
 return m}

META=ready(store.get('meta')||freshMeta());

/* ---------- who can turn up in a run: the first four always, everyone else once they have been met ---------- */
const MEET={fathom:'Finish a run.',vigil:'Land 20 perfect combos.',maul:'Reach level 20.',ode:'Beat the Bellwarden, or reach it 3 times.',ocellus:'Parry 100 hits in total.',sagitta:'Make enemies Falter 30 times.',harrow:'Beat 5 elites.',velella:'Reach the Conservatory.'};
/* what they ask for in sparks, once that is done. Ode is the Bellwarden's reward and never for sale */
const HIRE={fathom:[20,()=>META.runs>0],vigil:[30,()=>(META.tot.perfect||0)>=20,()=>`${Math.min(20,META.tot.perfect||0)} of 20`],maul:[45,()=>META.mile>=20,()=>META.mile?`Best so far: ${META.mile}`:''],
 velella:[25,()=>META.mile>PER],harrow:[30,()=>(META.tot.elite||0)>=5,()=>`${Math.min(5,META.tot.elite||0)} of 5`],ocellus:[35,()=>(META.tot.parry||0)>=100,()=>`${Math.min(100,META.tot.parry||0)} of 100`],sagitta:[35,()=>(META.tot.fell||0)>=30,()=>`${Math.min(30,META.tot.fell||0)} of 30`]};
const canHire=i=>!!HIRE[i]&&!META.known[i]&&HIRE[i][1]();
function hire(i){if(!canHire(i)||META.sparks<HIRE[i][0])return false;META.sparks-=HIRE[i][0];learn(i);feat('known');return true}
const around=i=>!!META.known[i]||!MEET[i];
const missing=()=>ALL.filter(i=>!RUN.own[i]&&around(i));
/* at most four new faces in one run, and the ones you have never had come first */
const castOf=()=>shuffle(missing()).sort((a,b)=>!!META.known[a]-!!META.known[b]).slice(0,4);

/* ---------- deeds: a hero's signature weapon, earned for good by showing you can use it. Chests still have them too ---------- */
const DEED={vesper:['Land 6 crits in one fight.',6],bastion:['Block 700 damage with shields in one fight.',700],hex:['Slow enemies 3 times in one fight.',3],tallow:['Heal 1200 HP in one fight.',1200],fathom:['Have the crow hit Waterlogged enemies 8 times in one fight.',8],ode:['Add to a song that is already full, 15 times in one fight.',15],vigil:['Have the team spend 15 skill points in one fight.',15],maul:['Defeat 2 enemies with one Rend.',1],ocellus:['Hold 10 stored parries.',1],sagitta:['Turn 60 Cadence into damage in one fight.',60],harrow:['Have his arrow drain 40 extra Cadence in one fight.',40],velella:['Heal 900 HP in one fight.',900]};
function deed(id,n=1){if(practice||!RUN||!G.on||!RUN.own[id]||META.known[id]&&META.known[id][SIG[id]])return;const d=G.deeds;d[id]=(d[id]||0)+n;if(d[id]<DEED[id][1])return;gain(id,SIG[id]);if(RUN.skip)return;const w=DEF[id].W[SIG[id]].n;RUN.earned=(RUN.earned||[]).concat(id);say(`Earned: ${w}`,2.2);pop(G.h[id]?G.h[id].x:120,96,w,'#ffd98a',26,1.8);SFX.gold()}

