/* ---------- one run: 13 levels of the Belfry, a choice of ways, 12 of the Conservatory, 10 of the Terminus. A shop after every fight, a free pick after every fight up to level 25 ---------- */
/* NOON: the Perennial's level. START: how many levels lie before each area */
const PER=13,NOON=25,LEVELS=35,START=[0,PER,NOON,LEVELS],ELITES=[5,9,17,21,29,32],isBoss=l=>l===PER||l===NOON||l===LEVELS,isElite=l=>ELITES.includes(l),areaOf=l=>l>NOON?2:l>PER?1:0,areaLen=a=>START[a+1]-START[a];
/* past the Perennial there is a free pick after every second fight only */
const hasPick=l=>l<=NOON||(l-NOON)%2===0;
/* the way taken through the Conservatory only counts inside it */
const wing=(l=RUN.lvl)=>!!RUN.path&&areaOf(l)===1;
/* runs saved while there were 30 levels: where each old level went. The kind of fight on it, and on the next one, stays the same */
const OLD30=[0,1,2,3,4,5,6,7,7,8,9,10,11,11,12,13,14,15,15,16,17,18,18,19,20,21,22,23,23,24,25],to25=l=>OLD30[clamp(l|0,0,30)];
function relay(r){if(!r||r.v!==1)return r;const n={...r,v:2,lvl:to25(r.lvl)};if(Array.isArray(r.tales))n.tales=[...new Set(r.tales.map(to25))];return n}
const AREAS=['The Drowned Belfry','The Glass Conservatory','The Violet Terminus'];
const ROUTE=[null,[['clapper','clapper']],[['clapper','ringer']],[['clapper','cantor'],['clapper','clapper','cantor']],[['ringer','cantor'],['clapper','ringer','clapper']],[['tenor','treble'],['founder']],
 [['clapper','clapper','cantor'],['ringer','clapper']],[['ringer','clapper','cantor'],['clapper*','clapper'],['clapper*','cantor']],[['ringer*','cantor'],['clapper','ringer*']],[['clapper','precentor','clapper'],['winder']],
 [['clapper*','clapper*','cantor'],['ringer','clapper*','cantor']],[['ringer*','clapper*'],['clapper*','ringer','clapper*'],['ringer','clapper','cantor*']],[['clapper*','ringer*','cantor'],['clapper*','ringer*','cantor*']],[['bell']]];
/* the two ways through the Conservatory. Same length, same boss. Each says what it holds before you choose */
const WAYS=[{n:'The Long Gallery',t:'Smaller groups, and benches to rest on: everyone heals 10% after each fight.'},{n:'The Overgrown Wing',t:'Three enemies in nearly every fight, and the scorched ones sooner. 50% more coins, one more upgrade to pick from, and a free weapon chest after each elite.'}];
const ROUTE2=[[[['shearbill','douser'],['shearbill','shearbill']],[['shearbill','glazier'],['glazier','douser']],[['douser','shearbill','douser'],['glazier','shearbill']],[['topiary'],['vivarium']],
  [['shearbill','douser','shearbill'],['glazier','glazier']],[['shearbill*','douser'],['shearbill','glazier','douser'],['glazier*','shearbill']],[['shearbill*','douser*'],['glazier*','douser']],[['douser','headgardener','shearbill'],['orchid']],
  [['shearbill*','douser','glazier'],['glazier*','shearbill*'],['shearbill*','douser*','shearbill']],[['shearbill','glazier*','douser*'],['shearbill*','shearbill*']],[['shearbill*','glazier*','douser*']],[['perennial']]],
 [[['shearbill','douser','shearbill']],[['shearbill*','glazier','shearbill'],['shearbill','glazier','douser']],[['shearbill*','douser','shearbill'],['glazier','douser*','glazier']],[['topiary','douser'],['vivarium','douser']],
  [['shearbill*','douser*','shearbill'],['glazier*','douser','shearbill']],[['shearbill*','glazier*','douser'],['glazier*','shearbill*','shearbill']],[['shearbill*','douser*','shearbill*'],['glazier*','douser*','glazier']],[['douser*','headgardener','shearbill*'],['orchid','douser*']],
  [['shearbill*','douser*','glazier*'],['shearbill*','glazier*','shearbill*']],[['glazier*','douser*','glazier*']],[['shearbill*','glazier*','douser*']],[['perennial']]]];
/* the Terminus. It has two elites for its two elite levels: a run meets one on each, and RUN.rail says which comes first */
const ROUTE3=[[['hare','hound'],['hare','parasol'],['hare','hare']],[['warden','hare'],['parasol','hound']],[['rhino','hare'],['hound','warden'],['hare','parasol','hare']],[['courser','hare'],['hare','master','hound']],
 [['rhino','parasol'],['hound','hound','hare'],['warden','hare*']],[['hare*','warden','hound'],['parasol*','rhino']],[['courser','hound*','parasol'],['parasol*','master','warden']],
 [['rhino*','hound','hare'],['warden*','parasol*','hare'],['hound*','hare*','parasol']],[['hound*','warden*','hare*'],['rhino*','parasol*','hare*'],['parasol*','hound*','warden*']],[['duskwyrm']]];
/* every elite level has two possible elites, so its name comes from who is waiting there */
const LNAME={13:'The Bellwarden',25:'The Perennial',35:'The Duskwyrm'},leader=enc=>{const e=(enc||[]).map(x=>x.replace('*','')).find(x=>FOE[x].elite);return e?['treble','tenor'].includes(e)?'The Twin Ringers':FOE[e].name:''},lname=(l,enc)=>LNAME[l]||isElite(l)&&leader(enc)||'';
const waysTo=l=>l>NOON?isElite(l)?[ROUTE3[l-NOON-1][(RUN.rail?1:0)^(l===29?0:1)]]:ROUTE3[l-NOON-1]:l>PER?ROUTE2[RUN.path||0][l-PER-1]:ROUTE[l];
/* what the shop sells; each stacks up to three times. The free picks are in boons.js */
const UPS={
 whet:['Whetstone','The team deals 10% more ATK damage.'],rivet:['Iron Rivets','+14% DEF for the team.'],oak:['Oak Heart','+12% max HP for the team, and heals that much now.'],boots:['Worn Boots','+6 SPD for the team.'],eye:['Glass Eye','+8% CRIT Rate for the team.'],thread:['Red Thread','+18% CRIT DMG for the team.'],
 peg:['Tuning Peg','Each parry drains 3 more Cadence.'],metro:['Metronome','A perfect combo gives the whole team 8 energy.'],shell:['Snail Shell','Start each battle with a shield worth 8% of max HP.'],jar:['Storm Jar','Start each battle with 25 more energy.'],key:['Spare Key','Start each battle with 1 more skill point. The third one also lets you hold 1 more.'],
 shot:['Chain Shot','Splash hits deal 15% more of the main damage.'],rest:['Bedroll','Heal 6% max HP after each battle.'],purse:['Heavy Purse','Earn 25% more coins.'],band:['Mourning Band','Faltered enemies take 20% more damage.'],cloak:['Quick Cloak','Each dodge gives 4 energy.']};
Object.assign(UPS,{fuse:['Short Fuse','Skills deal 10% more damage.'],lens:['Burning Lens','Ultimates deal 12% more damage.'],tip:['Tip Jar','Each perfect combo earns 5 more coins.']});
UPS.whet[1]='+10% ATK for the team.';
/* for teams that win by hitting first. A team without a defender or a healer sees them more often */
const BOLD={breath:['Second Breath','When an enemy Falters, the team heals 4% max HP.'],bare:['Light Armour','+9% damage while nobody on the team has a shield.'],trophy:['Victory Lap','Whoever defeats an enemy heals 10% of their max HP.']};Object.assign(UPS,BOLD);
const bold=()=>!RUN.team.some(i=>['Defender','Healer'].includes(ROLE[i][0]));
const BOOSTS={tonic:['Fury Tonic','+25% ATK next battle.'],broth:['Stone Broth','+30% DEF next battle.'],draught:['Swift Draught','+12 SPD next battle.'],ink:['Bright Ink','Start the next battle with full energy.'],lunch:['Packed Lunch','Start the next battle with 3 more skill points, even past the limit.'],pepper:['Red Pepper','+40% ATK next battle, but 20% less DEF.'],sand:['Pocket Sand','Enemies start the next battle half a turn late.'],dress:['Field Dressing','Next battle, each hero heals 25% the first time they drop below 35% HP.']};
const LS={get(k){try{return JSON.parse(localStorage.getItem('lastcadence.'+k))}catch(e){return null}},set(k,v){try{v===null?localStorage.removeItem('lastcadence.'+k):localStorage.setItem('lastcadence.'+k,JSON.stringify(v))}catch(e){}}};
/* a playthrough is 'meta' and 'run'. Logged in, both live under the player's slot; cloud.js hears about every write */
let onSave=()=>{},onRunEnd=()=>{};/* SEAT belongs to this tab, so two tabs can play two slots. No slot chosen yet reads as empty, never as the guest save */
const mySeat=(uid,n)=>{try{if(n===undefined){const s=(sessionStorage.getItem('lastcadence.seat')||'').split(' ');return s[0]===uid&&+s[1]||null}n?sessionStorage.setItem('lastcadence.seat',uid+' '+n):sessionStorage.removeItem('lastcadence.seat')}catch(e){return null}};
let SEAT=(a=>({uid:a?a.uid:null,n:a?mySeat(a.uid)||LS.get('seat'):null}))(LS.get('auth'));const slotKey=k=>(k==='meta'||k==='run')&&SEAT.uid?`u.${SEAT.uid}.${SEAT.n||0}.${k}`:k;
const store={get:k=>LS.get(slotKey(k)),set(k,v,ms){LS.set(slotKey(k),v);if(k==='meta'||k==='run')onSave(ms)}};
/* meta remembers what you have met, which is what the budget lets you start with */
const freshMeta=()=>({lay:LEVELS,runs:0,wins:0,best:0,known:{},mile:0,sparks:0,keep:{},mir:{},skins:{},v8:1,ach:{},tot:{}});let META;
const kindOf=l=>isBoss(l)?'boss':isElite(l)?'elite':'normal';
const learn=(id,k=GEN[id])=>{const o=META.known[id]=META.known[id]||[0,0];o[k]=1;store.set('meta',META)};
const saveRun=()=>store.set('run',RUN);
const roster=()=>[...RUN.team,...RUN.bench];
const maxHp=id=>{const k=IDS;const v=stat({id,buffs:[]},'hp');return v};
const any=a=>a[Math.random()*a.length|0],shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

function useRun(){practice=false;IDS=RUN.team.filter(i=>!(RUN.away&&RUN.away.id===i));for(const i of ALL)gear[i]=RUN.gear[i]??GEN[i]}
/* skip: only for the account that may start anywhere. Such a run changes nothing outside itself */
function newRun(start=[['vesper',GEN.vesper],['bastion',GEN.bastion]],hard=false,relic=null,skip=0){RUN={v:2,relic,skip,tries:(hard?1:2)+kept('wind'),tales:planTales(),met:[],tale:null,bet:null,bets:null,away:null,scar:0,lvl:1,path:0,rail:Math.random()*2|0,phase:'fight',team:[],bench:[],own:{},gear:{},rank:{},hp:{},coins:0,ups:{},boosts:[],hard,first:META.runs===0,teach:!skip&&(META.runs===0&&!META.noTeach||META.teach)?{}:null,picks:null,stock:null,join:null,enc:null,log:{parry:0,dodge:0,hurt:0,turns:0,perfect:0}};
 if(META.teach){delete META.teach;store.set('meta',META)}unlocks();useRun();for(const[id,k]of start)gain(id,k);RUN.team=start.map(a=>a[0]);RUN.bench=[];useRun();for(const i of RUN.team)RUN.hp[i]=maxHp(i);RUN.cast=null;RUN.cast=castOf();if(rel('purse'))RUN.coins=120;RUN.coins+=20*kept('pocket');if(kept('pack'))addUp(any(Object.keys(UPS)));if(skip>1)leap(skip);route();saveRun()}
function gain(id,k=GEN[id]){const isNew=!RUN.own[id];const o=RUN.own[id]=RUN.own[id]||[0,0];o[k]=1;if(!RUN.skip)learn(id,k);if(isNew){RUN.gear[id]=gear[id]=k;RUN.hp[id]=maxHp(id);RUN.bench.push(id)}}
/* the next fight is decided while you shop, so the shopkeeper can warn you about it */
const encFor=l=>RUN.teach&&l===3?waysTo(l)[0]:any(waysTo(l));
function route(){RUN.roads=null;RUN.enc=RUN.next||encFor(RUN.lvl);RUN.next=null;RUN.mid=RUN.lost=null}
/* how much tougher a level is than the table in foes.js */
const TUNE={hp:.085,atk:.34,elite:1.4,bossHp:1.37,bossAtk:2.05,hardHp:1.25,hardAtk:1.5,
 /* the Conservatory: [first level, more for each level after] */
 hp2:[2.4,.17],atk2:[5.9,.34],elite2:1,boss2Hp:2.35,boss2Atk:3.1,wing:1.1,
 /* the Terminus, the same way */
 hp3:[6,.35],atk3:[7,.3],elite3:1,boss3Hp:2.8,boss3Atk:4.1,
 /* more max HP past the Bellwarden, for everyone but Bastion and Tallow */
 hardy:20,
 /* the Twin Ringers in hard mode: a little softer than the rest of it */
 hardTwin:.85};
function levelScale(l){const h=RUN.hard,H0=h?TUNE.hardHp:1,A0=h?TUNE.hardAtk:1;if(l>NOON){const k=l-NOON-1;return isBoss(l)?{hp:TUNE.boss3Hp*H0,atk:TUNE.boss3Atk*A0}:{hp:(TUNE.hp3[0]+TUNE.hp3[1]*k)*H0,atk:(TUNE.atk3[0]+TUNE.atk3[1]*k)*(isElite(l)?TUNE.elite3:1)*A0}}if(l>PER){const k=l-PER-1,w1=RUN.path&&!isBoss(l)?TUNE.wing:1;return isBoss(l)?{hp:TUNE.boss2Hp*H0,atk:TUNE.boss2Atk*A0}:{hp:(TUNE.hp2[0]+TUNE.hp2[1]*k)*w1*H0,atk:(TUNE.atk2[0]+TUNE.atk2[1]*k)*(isElite(l)?TUNE.elite2:1)*w1*A0}}return isBoss(l)?{hp:TUNE.bossHp*(h?TUNE.hardHp:1),atk:TUNE.bossAtk*(h?TUNE.hardAtk:1)}:{hp:(1+TUNE.hp*(l-1))*(h?TUNE.hardHp:1),atk:(1+TUNE.atk*(l-1))*(isElite(l)?TUNE.elite:1)*(h?TUNE.hardAtk*(l===5?TUNE.hardTwin:1):1)}}
/* ---------- a fight left halfway goes on from the same turn, so leaving is never a free restart ---------- */
const NOKEEP=['x','y','hx','hy','gy','flash','first','foe','slot','seed','glint'],GKEEP=['sp','streak','flame','notes','basics','skills','used','fury','perf','keen','free','saved','hush','letter','moon','echoed','held','slab','heavy'],LKEEP=o=>Object.fromEntries(Object.entries(o).filter(([k,v])=>!NOKEEP.includes(k)&&(typeof v==='number'&&isFinite(v)||typeof v==='boolean')));
midSave=u=>{if(!RUN||practice||!onEnd||RUN.teach&&RUN.lvl<4)return;RUN.mid={g:Object.fromEntries(GKEEP.map(k=>[k,G[k]])),log:{...G.log},rec:G.rec,deeds:{...G.deeds},bet:G.bet&&{...G.bet},h:Object.fromEntries(IDS.map(i=>[i,{...LKEEP(G.h[i]),buffs:G.h[i].buffs}])),f:G.foes.map(LKEEP),who:u.foe?G.foes.indexOf(u):u.id};store.set('run',RUN,6000)};
function resume(){const m=RUN.mid;if(!m||m.f.length!==G.foes.length||!IDS.every(i=>m.h[i]))return false;Object.assign(G,m.g);Object.assign(G.log,m.log);if(m.rec)G.rec=JSON.parse(JSON.stringify(m.rec));G.deeds={...m.deeds};G.bet=m.bet&&{...m.bet};
 for(const i of IDS){const c=G.h[i];Object.assign(c,m.h[i]);if(!c.alive)Object.assign(c.po,POSE[i].down)}
 G.foes.forEach((f,k)=>{Object.assign(f,m.f[k]);if(f.d.boss){if(f.d.drained)f.d.drained(f);if(f.falter&&f.d.down)f.d.down(f);else if(f.falter)for(const p of B.f)p.y=182;if(f.charge)B.glow=1}else if(!f.alive)Object.assign(f.po,fpose(f,'dead'),{die:1});else Object.assign(f.po,fpose(f,f.falter?'falter':'idle'))});
 const u=typeof m.who==='number'?G.foes[m.who]:G.h[m.who];if(u){u.dist=0;u.first=now+9}G.log.turns=Math.max(0,G.log.turns);G.target=foes()[0]||G.foes[0];return true}
function runFight(){const l=RUN.lvl;RUN.phase='fight';useRun();
 /* fell, and closed the page on the question what now: that uses one up too */
 if(RUN.lost){RUN.lost=RUN.mid=null;RUN.tries=Math.max(0,triesLeft()-1);RUN.again=1}
 see('f',RUN.enc);saveRun();diff=levelScale(l);onEnd=win=>afterFight(win);const mid=RUN.mid;
 return fight({foes:RUN.enc,place:areaOf(l),/* the entrance once is enough */short:!!(mid||RUN.again),intro:mid?'Where were we?':RUN.again?'Once more':(isBoss(l)?LNAME[l]+' wakes':lname(l,RUN.enc)||'Level '+l)+(RUN.paid?` · +${RUN.paid} spark${RUN.paid>1?'s':''}`:''),mood:Math.min(1,(l-START[areaOf(l)]-1)/(areaLen(areaOf(l))-1))},()=>{RUN.paid=RUN.again=0;G.sp=rel('pawn')?1:rel('glass')?spMax():clamp(3+up('key')+(ref('skill',4)?1:0),0,spMax());if(boost('lunch'))G.sp=Math.min(SP_TOP,G.sp+3);G.free=up('gift');G.bet=RUN.bet?{id:RUN.bet,n:0,lost:false}:null;if(rel('anchor')||RUN.early>0)for(const f of G.foes)f.dist=5000;if(boost('sand'))for(const f of G.foes)f.dist+=5000;
  for(const c of alive()){const mx=stat(c,'hp'),E=DEF[c.id].maxE;c.hp=clamp(RUN.hp[c.id]||mx,1,rel('candle')?mx*.75:mx);c.e=Math.min(E,40+25*up('jar')+(ref('ult',4)?10:0)+(kindOf(l)!=='normal'?30*kept('warm'):0));if(boost('ink'))c.e=E;if(up('shell')){c.shield=mx*.08*up('shell');c.shT=3}}if(mid)resume();if(RUN.teach)coach.start();build0()})}
/* starting a fight again: 2 a run, 1 in hard mode, one more with the Second Wind Keepsake */
const triesLeft=()=>RUN?RUN.tries===undefined?(RUN.hard?1:2)+kept('wind'):RUN.tries:0;
function restart(){if(!RUN||triesLeft()<1)return false;fightId++;G.on=false;onEnd=null;react.on=false;RUN.tries=triesLeft()-1;RUN.mid=RUN.lost=null;RUN.again=1;saveRun();snd('restart');curtain(toLevel);return true}
let build0=()=>{};
function afterFight(win){const l=RUN.lvl;for(const k in RUN.log)RUN.log[k]+=G.log[k]||0;recFight(win);
 RUN.mid=null;if(!win){if(triesLeft()<1)return endRun(false);RUN.lost=1;saveRun();return fallen()}feat('won');if(l===LEVELS)return endRun(true);
 const fell=IDS.filter(i=>!G.h[i].alive),rest1=.06*up('rest')+(RUN.road&&RUN.road.x==='heal'?.2:0)+(areaOf(l)===1&&!RUN.path?.1:0);RUN.last={fell,low:Math.min(1,...alive().map(c=>c.hp/stat(c,'hp'))),clean:G.log.hurt<1};RUN.news=[];if(RUN.early>0)RUN.early--;
 for(const i of IDS){const c=G.h[i],mx=stat(c,'hp');RUN.hp[i]=Math.min(mx,(c.alive?c.hp:mx*(kept('wick')?.4:.2))+mx*rest1)}
 if(isElite(l))feat('elite');
 const pay=n0((isBoss(l)?170+(l>PER?40:0):isElite(l)?110+areaOf(l)*30:40+(l>PER?48+(l-PER)*1.2:l*3.6))*(1+.25*up('purse')+(wing(l)?.5:0)+(RUN.road&&RUN.road.x==='coins'?.7:0)))+Math.min(15,G.log.perfect*3)+5*up('tip')*G.log.perfect;RUN.coins+=pay;if(up('loose')&&G.sp>0)RUN.coins+=G.sp*(up('loose')>1?5:3);{/* Doggy Bag: what was bought in the last shop lasts one fight more */const w=RUN.worn||[];RUN.boosts=kept('tongs')?RUN.boosts.filter(b=>!w.includes(b)):[];RUN.worn=[...RUN.boosts]}if(G.bet){const w=betWon(G.bet);RUN.last.bet=w?'won':'lost';if(w){RUN.coins+=prize();feat('bet')}RUN.bet=null}
 if(RUN.earned){RUN.news.push(`${RUN.earned.map(i=>DEF[i].name).join(' and ')} earned a new weapon.`);RUN.earned=null}
 if(RUN.bed){if(fell.length){RUN.bed=null;RUN.news.push('Somebody fell, and what you planted dried out.')}else if(!--RUN.bed.n){RUN.bed=null;RUN.coins+=BEDPAY;RUN.news.push(`What you planted came up: ${BEDPAY} coins.`)}}
 if(RUN.away&&!--RUN.away.n){RUN.news.push(DEF[RUN.away.id].name+' is back.');RUN.away=null}if(!RUN.skip)META.best=Math.max(META.best,l);if(isBoss(l)){/* wins: times past the Bellwarden. noon: past the Perennial */if(!RUN.skip)l===PER?META.wins++:META.noon=(META.noon||0)+1;RUN.past=l===PER?1:2;store.set('meta',META);bossShard();feat('boss');return bossDown()}store.set('meta',META);
 openCamp(pay);showCamp()}
/* a run saved at the old end of the game was already counted, so it is not counted twice */
function endRun(win){const counted=RUN.done||RUN.lvl>PER&&!RUN.past;RUN.fresh=[];
 if(!RUN.skip){if(!counted){onRunEnd(win,RUN);META.runs++}if(roster().includes('maul'))META.mauled=1;META.last=RUN.lvl;earn((win?6:0)+Math.floor(RUN.lvl/4));if(win){META.full=(META.full||0)+1;META.best=LEVELS;bossShard()}else META.best=Math.max(META.best,RUN.lvl-1);RUN.fresh=unlocks()}
 feat(win?'boss':'lost');feat('end');store.set('meta',META);if(!win){store.set('run',null);return endScreen(false)}bossDown()}
/* the reward is part of the save, so closing the page does not lose it */
function bossDown(){RUN.phase='prize';RUN.prize=prizes();if(RUN.prize.step)meetPrize();saveRun();showTale()}

/* ---------- what the camp offers ---------- */
function openCamp(pay=0){const l=RUN.lvl,big=isBoss(l),el=isElite(l)||big;RUN.phase='camp';RUN.pay=pay;RUN.roads=!big&&crossAt(l+1)?rollRoads(l+1):null;RUN.next=big||RUN.roads?null:encFor(l+1);const road=RUN.road||{};RUN.road=null;RUN.from=road.r||null;if(isElite(l))RUN.omen=duskOffer(RUN.team);if(big){for(const i of roster())RUN.hp[i]=maxHp(i);RUN.boosts=[];RUN.worn=[];RUN.bet=RUN.away=null}const open=Object.keys(UPS).filter(u=>(RUN.ups[u]||0)<3);const deck=shuffle(open);RUN.picks=hasPick(l)?offer(3+(rel('mirror')?1:0)+kept('open')+(big||wing(l)?1:0)+(road.x==='pick'?1:0),RUN.from):null;RUN.bet=null;RUN.bets=canBet()?shuffle(Object.keys(BETS)).slice(0,2):null;
 if(l===2&&!RUN.hard){const m=shuffle(missing().filter(inCast));/* someone you have never met goes first */RUN.join=RUN.first&&m.includes('hex')?['hex']:m.sort((a,b)=>!!META.known[a]-!!META.known[b]).slice(0,2)}
 RUN.line=null;RUN.rolls=0;/* after a boss everyone is rested already, so the pot becomes a second chest */const door=isBoss(l+1),pot=door?1:(el?.5:.3)+.15*kept('ladle'),half=RUN.vouch||!kept('voucher')?1:.5;const S0=big?[{k:'chest',n:'Weapon chest',d:'Two things inside, a weapon or a rank for one. You keep one.',p:dear(45*half)}]:[{k:'heal',n:door?'Last pot':el?'Feast pot':'Warm pot',d:door?'Heals everyone to full, before the big door.':`Heals everyone for ${n0(pot*100)}% max HP.`,p:dear((el?30:40)+l*2),a:pot}];
 S0.push({k:'chest',n:'Weapon chest',d:'Two things inside, a weapon or a rank for one. You keep one.',p:wing(l)&&isElite(l)?0:dear((big?45:el?55:80)*(big?1:half))});
 if(bold()&&Math.random()<.6){const b=deck.findIndex(u=>BOLD[u]);if(b>0)[deck[0],deck[b]]=[deck[b],deck[0]]}
 RUN.stock=[...S0,...shelf(deck[0])];if(big){RUN.stock.splice(RUN.stock.findIndex(s=>s.k==='boost'),1);if(deck[1])RUN.stock.push(ware.up(deck[1],el))}saveRun()}
/* the part of the stock that changes: a recruit sometimes, two boosts and an upgrade */
const dear=p=>n0(p*(rel('purse')?1.25:1)*(kept('haggle')?.9:1));
const ware={recruit:(id,el)=>({k:'recruit',id,n:DEF[id].name,d:ROLE[id][1],p:dear((el?70:100)*(kept('guest')&&!RUN.guest?.5:1))}),boost:id=>({k:'boost',id,n:BOOSTS[id][0],d:BOOSTS[id][1],p:dear(28)}),up:(id,el)=>({k:'up',id,n:UPS[id][0],d:UPS[id][1],p:dear(el?45:75)})};
const inCast=i=>!RUN.cast||RUN.cast.includes(i),strangers=()=>missing().filter(i=>inCast(i)&&!(RUN.join||[]).includes(i));
function shelf(u){const el=kindOf(RUN.lvl)!=='normal',m=strangers(),l=[];/* hard mode has no free third hero, so someone is always for sale until the team is full */
 if(m.length&&(el||RUN.hard&&RUN.lvl>1&&RUN.team.length<3||RUN.lvl>=3&&Math.random()<.35))l.push(ware.recruit(any(m),el));for(const b of shuffle(Object.keys(BOOSTS)).slice(0,2))l.push(ware.boost(b));if(u)l.push(ware.up(u,el));return l}
/* one free reset in every shop, then 10 more coins each time */
const rollCost=()=>10*Math.max(0,(RUN.rolls||0)+(rel('mirror')?1:0)-kept('regular'));
/* The pot and the chest always stay, and whatever is sold stays sold, so nothing can be bought twice. The rest becomes something it was not. */
function restock(){const c=rollCost();if(RUN.phase!=='camp'||!RUN.stock||RUN.coins<c)return false;const el=kindOf(RUN.lvl)!=='normal',had=k=>RUN.stock.filter(s=>s.k===k).map(s=>s.id),old={boost:had('boost'),up:had('up'),recruit:had('recruit')};
 const fresh=(k,l)=>{const a=l.filter(i=>!old[k].includes(i));if(!a.length)return null;const id=any(a);old[k].push(id);return ware[k](id,el)};
 const pool={boost:Object.keys(BOOSTS),up:Object.keys(UPS).filter(u=>(RUN.ups[u]||0)<3),recruit:strangers()};
 let any1=false;const next=RUN.stock.map(s=>{const n=!s.sold&&pool[s.k]&&fresh(s.k,pool[s.k]);if(n)any1=true;return n||s});
 if(!had('recruit').length&&RUN.lvl>=3&&pool.recruit.length&&Math.random()<.35){next.splice(2,0,ware.recruit(any(pool.recruit),el));any1=true}
 if(!any1)return false;RUN.stock=next;RUN.coins-=c;RUN.rolls=(RUN.rolls||0)+1;saveRun();return true}
function addUp(u){see('u',[u]);const before={};for(const i of roster())before[i]=maxHp(i);RUN.ups[u]=(RUN.ups[u]||0)+1;for(const i of roster())RUN.hp[i]=Math.min(maxHp(i),RUN.hp[i]+Math.max(0,maxHp(i)-before[i]))}
/* Head Start: the first free pick of a run comes at level II */
const pickN=u=>kept('candle')&&!RUN.led&&cap(u)>1&&!(RUN.ups[u]>0)?2:1;
function takePick(i){if(!RUN.picks||!RUN.picks[i])return false;const u=RUN.picks[i];for(let n=pickN(u);n--;)addUp(u);RUN.led=1;RUN.picks=null;saveRun();return true}
/* Second Look: other upgrades to choose from, once a run */
const canLook=()=>!!(kept('lock')&&RUN.picks&&!RUN.looked);
function look2(){if(!canLook())return false;const n=RUN.picks.length,was=RUN.picks;let l=was;for(let k=0;k<8&&l.some(u=>was.includes(u));k++)l=offer(n,RUN.from);RUN.picks=l;RUN.looked=1;saveRun();return true}
/* what can be in a chest: a rank for what is in use most of all, a signature that is still missing, or another general weapon */
function chestPool(){const l=[],put=(n,x)=>{for(let i=0;i<n;i++)l.push(x)};for(const i of roster())DEF[i].W.forEach((w,k)=>{const r=RUN.rank[i+k]||0;if(!owns(RUN.own,i,k))put(w.general?2:4,[i,k,0]);else if(r<3)put(RUN.gear[i]===k?6:r?2:0,[i,k,1])});return l}
function chestLoot(){const l=chestPool();return l.length?any(l):null}
/* two different things to choose from. RUN.loot is saved, so closing the page changes nothing */
function chestPair(){const l=chestPool();if(!l.length)return null;const a=any(l),same=x=>DEF[x[0]].W[x[1]].id===DEF[a[0]].W[a[1]].id,r=l.filter(x=>!same(x)&&(x[2]!==a[2]||x[0]!==a[0])),q=r.length?r:l.filter(x=>!same(x));return q.length?[a,any(q)]:[a]}
function takeLoot(j){const c=RUN.loot&&RUN.loot[j];if(!c)return null;const[id,k,dup]=c;RUN.loot=null;if(dup)RUN.rank[id+k]=(RUN.rank[id+k]||0)+1;else gain(id,k);saveRun();return{k:'chest',id,w:k,dup}}
/* returns what was bought, or null; the screen decides how to show it */
function buy(i){const s=RUN.stock&&RUN.stock[i];if(!s||s.sold||RUN.coins<s.p)return null;let got={k:s.k,id:s.id};
 if(s.k==='chest'){const c=chestPair();if(!c)return null;RUN.loot=c;got={k:'chest'};if(s.p){RUN.vouch=1;if(kept('voucher'))for(const o of RUN.stock)if(o.k==='chest'&&o!==s&&!o.sold)o.p=dear(45)}}
 if(s.k==='heal')for(const i of roster())RUN.hp[i]=Math.min(maxHp(i),RUN.hp[i]+maxHp(i)*s.a);
 if(s.k==='boost')RUN.boosts.push(s.id);if(s.k==='up')addUp(s.id);if(s.k==='recruit'){RUN.guest=1;gain(s.id);if(RUN.team.length<3)enlist(s.id)}
 RUN.coins-=s.p;s.sold=1;saveRun();return got}
/* put someone from the bench into the team, in a free place or in someone's */
function enlist(id,out){RUN.bench=RUN.bench.filter(i=>i!==id);if(out){RUN.team[RUN.team.indexOf(out)]=id;RUN.bench.push(out)}else RUN.team.push(id);useRun();saveRun()}
function joinUp(id){if(!RUN.join||!RUN.join.includes(id))return;gain(id);RUN.join=null;enlist(id)}
function equip(id,k){if(!owns(RUN.own,id,k))return;const f=RUN.hp[id]/maxHp(id);RUN.gear[id]=gear[id]=k;RUN.hp[id]=f*maxHp(id);saveRun()}
/* past the Belfry the road splits, and nothing is spent until a way is chosen */
function takeWay(k){RUN.path=k;RUN.chosen=1;RUN.tales=(RUN.tales||[]).concat(planTales(1));RUN.phase='camp';climb()}
function climb(){if(RUN.join||RUN.picks||RUN.loot||RUN.omen)return false;if(RUN.lvl===PER&&!RUN.chosen){RUN.phase='path';saveRun();return true}if(RUN.roads){RUN.phase='cross';saveRun();return true}RUN.lvl++;if(RUN.lvl===NOON+1)RUN.tales=(RUN.tales||[]).concat(planTales(2));RUN.picks=RUN.stock=RUN.bets=RUN.news=null;RUN.paid=reach(RUN.lvl);if(RUN.bet){if(RUN.coins<STAKE)RUN.bet=null;else RUN.coins-=STAKE}route();RUN.phase='fight';if(!RUN.tales)RUN.tales=planTales();if(!(RUN.tales.includes(RUN.lvl)&&!(RUN.teach&&RUN.lvl<4)&&startTale()))saveRun();return true}

/* start at any level with what a run would have by then: one upgrade a fight, three shop upgrades, a third hero and ranked weapons */
function leap(l){RUN.lvl=clamp(l,1,LEVELS);RUN.coins+=120;const n=RUN.lvl-1;if(n>1&&RUN.team.length<3){const id=any(ALL.filter(i=>!RUN.own[i]&&META.known[i]))||any(ALL.filter(i=>!RUN.own[i]));if(id){gain(id);RUN.bench=RUN.bench.filter(i=>i!==id);RUN.team.push(id);useRun()}}
 for(let i=0;i<n;i++){if(hasPick(i+1))addUp(any(offer(3)));if(i%2)addUp(any(Object.keys(UPS).filter(u=>(RUN.ups[u]||0)<3)))}
 for(const e of ELITES)if(e<RUN.lvl){const l=duskOffer(RUN.team);if(l)(RUN.dusk=RUN.dusk||{})[any(l)]=1}
 for(let i=0;i<Math.floor(n/4);i++){const t=RUN.team[i%RUN.team.length],k=RUN.gear[t];RUN.rank[t+k]=Math.min(3,(RUN.rank[t+k]||0)+1)}
 if(RUN.lvl>PER){RUN.chosen=1;RUN.past=RUN.lvl>NOON?2:1;RUN.path=Math.random()*2|0;RUN.tales=planTales(areaOf(RUN.lvl)).filter(x=>x>RUN.lvl)}else RUN.tales=planTales().filter(x=>x>RUN.lvl);RUN.first=false;for(const i of roster())RUN.hp[i]=maxHp(i)}

/* ---------- starting budget, from the second run on ---------- */
let draft={sel:[],hard:false,relic:null};
const knows=()=>ALL.filter(i=>META.known[i]);
const draftCost=()=>draft.sel.reduce((a,[i,k])=>a+COST[i]+COST.W[i][k],draft.relic?relCost():0),draftMax=()=>draft.hard?BUDGET.hard:BUDGET.normal+kept('echo');
const relCost=()=>COST.relic-kept('deep');
const draftOk=()=>draft.sel.length===2&&draftCost()<=draftMax();
function draftPick(id,k){const at=draft.sel.findIndex(a=>a[0]===id);if(at>=0){if(draft.sel[at][1]===k)draft.sel.splice(at,1);else draft.sel[at]=[id,k]}else{if(draft.sel.length>1)draft.sel.shift();draft.sel.push([id,k])}}

