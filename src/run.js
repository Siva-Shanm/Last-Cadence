/* ---------- one run: 15 levels of the Belfry, a choice of ways, 15 of the Conservatory. A free pick and a shop between fights ---------- */
const PER=15,LEVELS=30,isBoss=l=>l%PER===0,isElite=l=>l%5===0&&!isBoss(l),areaOf=l=>l>PER?1:0;
const AREAS=['The Drowned Belfry','The Glass Conservatory'];
const ROUTE=[null,[['clapper','clapper']],[['clapper','ringer']],[['clapper','cantor'],['clapper','clapper','cantor']],[['ringer','cantor'],['clapper','ringer','clapper']],[['tenor','treble']],
 [['clapper','clapper','cantor'],['ringer','clapper']],[['ringer','clapper','cantor']],[['clapper*','clapper'],['clapper*','cantor']],[['ringer*','cantor'],['clapper','ringer*']],[['clapper','precentor','clapper']],
 [['clapper*','clapper*','cantor'],['ringer','clapper*','cantor']],[['ringer*','clapper*'],['clapper*','ringer','clapper*']],[['ringer','clapper','cantor*'],['clapper*','ringer*','cantor']],[['clapper*','ringer*','cantor*']],[['bell']]];
/* the two ways through the Conservatory. Same length, same boss. Each says what it holds before you choose */
const WAYS=[{n:'The Long Gallery',t:'Smaller groups, and benches to rest on: everyone heals 10% after each fight.'},{n:'The Overgrown Wing',t:'Three enemies in nearly every fight, and the scorched ones sooner. 50% more coins, one more upgrade to pick from, and a free weapon chest after each elite.'}];
const ROUTE2=[[[['shearbill','douser']],[['glazier','douser'],['shearbill','shearbill']],[['shearbill','glazier']],[['douser','shearbill','douser'],['glazier','shearbill']],[['topiary']],
  [['shearbill','douser','shearbill'],['glazier','glazier']],[['shearbill*','douser'],['shearbill','glazier','douser']],[['glazier*','shearbill'],['shearbill*','shearbill']],[['shearbill*','douser*'],['glazier*','douser']],[['douser','headgardener','shearbill']],
  [['shearbill*','douser','glazier'],['glazier*','shearbill*']],[['shearbill*','douser*','shearbill'],['glazier*','douser*']],[['shearbill','glazier*','douser*'],['shearbill*','shearbill*']],[['shearbill*','glazier*','douser*']],[['perennial']]],
 [[['shearbill','douser','shearbill']],[['shearbill','glazier','douser'],['shearbill*','douser']],[['shearbill*','glazier','shearbill']],[['shearbill*','douser','shearbill'],['glazier','douser*','glazier']],[['topiary','douser']],
  [['shearbill*','douser*','shearbill'],['glazier*','douser','shearbill']],[['shearbill*','glazier*','douser']],[['glazier*','shearbill*','shearbill']],[['shearbill*','douser*','shearbill*'],['glazier*','douser*','glazier']],[['douser*','headgardener','shearbill*']],
  [['shearbill*','douser*','glazier*']],[['shearbill*','glazier*','shearbill*']],[['glazier*','douser*','glazier*']],[['shearbill*','glazier*','douser*']],[['perennial']]]];
const LNAME={5:'The Twin Ringers',10:'The Precentor',15:'The Bellwarden',20:'The Topiary',25:'The Head Gardener',30:'The Perennial'};
const waysTo=l=>l>PER?ROUTE2[RUN.path||0][l-PER-1]:ROUTE[l];
/* what the shop sells; each stacks up to three times. The free picks are in boons.js */
const UPS={
 whet:['Whetstone','The team deals 10% more ATK damage.'],rivet:['Iron Rivets','+14% DEF for the team.'],oak:['Oak Heart','+12% max HP for the team, and heals that much now.'],boots:['Worn Boots','+6 SPD for the team.'],eye:['Glass Eye','+8% CRIT Rate for the team.'],thread:['Red Thread','+18% CRIT DMG for the team.'],
 peg:['Tuning Peg','Each parry drains 3 more Cadence.'],metro:['Metronome','A perfect combo gives the whole team 8 energy.'],shell:['Snail Shell','Start each battle with a shield worth 8% of max HP.'],jar:['Storm Jar','Start each battle with 25 more energy.'],key:['Spare Key','Start each battle with 1 more skill point. The third one also lets you hold 1 more.'],
 shot:['Chain Shot','Splash hits deal 15% more of the main damage.'],rest:['Bedroll','Heal 6% max HP after each battle.'],purse:['Heavy Purse','Earn 25% more coins.'],band:['Mourning Band','Faltered enemies take 20% more damage.'],cloak:['Quick Cloak','Each dodge gives 4 energy.']};
Object.assign(UPS,{fuse:['Short Fuse','Skills deal 10% more damage.'],lens:['Burning Lens','Ultimates deal 12% more damage.'],tip:['Tip Jar','Each perfect combo earns 5 more coins.']});
UPS.whet[1]='+10% ATK for the team.';
const BOOSTS={tonic:['Fury Tonic','+25% ATK next battle.'],broth:['Stone Broth','+30% DEF next battle.'],draught:['Swift Draught','+12 SPD next battle.'],ink:['Bright Ink','Start the next battle with full energy.'],lunch:['Packed Lunch','Start the next battle with 3 more skill points, even past the limit.'],pepper:['Red Pepper','+40% ATK next battle, but 20% less DEF.'],sand:['Pocket Sand','Enemies start the next battle half a turn late.']};
const LS={get(k){try{return JSON.parse(localStorage.getItem('lastcadence.'+k))}catch(e){return null}},set(k,v){try{v===null?localStorage.removeItem('lastcadence.'+k):localStorage.setItem('lastcadence.'+k,JSON.stringify(v))}catch(e){}}};
/* a playthrough is 'meta' and 'run'. Logged in, both live under the player's slot; cloud.js hears about every write */
let onSave=()=>{},onRunEnd=()=>{};/* SEAT belongs to this tab, so two tabs can play two slots. No slot chosen yet reads as empty, never as the guest save */
const mySeat=(uid,n)=>{try{if(n===undefined){const s=(sessionStorage.getItem('lastcadence.seat')||'').split(' ');return s[0]===uid&&+s[1]||null}n?sessionStorage.setItem('lastcadence.seat',uid+' '+n):sessionStorage.removeItem('lastcadence.seat')}catch(e){return null}};
let SEAT=(a=>({uid:a?a.uid:null,n:a?mySeat(a.uid)||LS.get('seat'):null}))(LS.get('auth'));const slotKey=k=>(k==='meta'||k==='run')&&SEAT.uid?`u.${SEAT.uid}.${SEAT.n||0}.${k}`:k;
const store={get:k=>LS.get(slotKey(k)),set(k,v){LS.set(slotKey(k),v);if(k==='meta'||k==='run')onSave()}};
/* meta remembers what you have met, which is what the budget lets you start with */
const freshMeta=()=>({runs:0,wins:0,best:0,known:{},mile:0,sparks:0,keep:{}});let META;
const kindOf=l=>isBoss(l)?'boss':isElite(l)?'elite':'normal';
const learn=(id,k)=>{const o=META.known[id]=META.known[id]||[0,0];o[k]=1;store.set('meta',META)};
const saveRun=()=>store.set('run',RUN);
const roster=()=>[...RUN.team,...RUN.bench];
const maxHp=id=>{const k=IDS;const v=stat({id,buffs:[]},'hp');return v};
const any=a=>a[Math.random()*a.length|0],shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

function useRun(){practice=false;IDS=RUN.team.filter(i=>!(RUN.away&&RUN.away.id===i));for(const i of ALL)gear[i]=RUN.gear[i]||0}
function newRun(start=[['vesper',0],['bastion',0]],hard=false,relic=null){RUN={v:1,relic,tales:planTales(),met:[],tale:null,bet:null,bets:null,away:null,scar:0,lvl:1,path:0,phase:'fight',team:[],bench:[],own:{},gear:{},rank:{},hp:{},coins:0,ups:{},boosts:[],hard,first:META.runs===0,teach:META.runs===0&&!META.noTeach||META.teach?{}:null,picks:null,stock:null,join:null,enc:null,log:{parry:0,dodge:0,hurt:0,turns:0,perfect:0}};
 if(META.teach){delete META.teach;store.set('meta',META)}unlocks();useRun();for(const[id,k]of start)gain(id,k);RUN.team=start.map(a=>a[0]);RUN.bench=[];useRun();for(const i of RUN.team)RUN.hp[i]=maxHp(i);RUN.cast=null;RUN.cast=castOf();if(rel('purse'))RUN.coins=120;RUN.coins+=[0,20,40][kept('pocket')];route();saveRun()}
function gain(id,k=0){const isNew=!RUN.own[id];const o=RUN.own[id]=RUN.own[id]||[0,0];o[k]=1;learn(id,k);if(isNew){RUN.gear[id]=gear[id]=k;RUN.hp[id]=maxHp(id);RUN.bench.push(id)}}
/* the next fight is decided while you shop, so the shopkeeper can warn you about it */
const encFor=l=>RUN.teach&&l===3?waysTo(l)[0]:any(waysTo(l));
function route(){RUN.enc=RUN.next||encFor(RUN.lvl);RUN.next=null}
/* how much tougher a level is than the table in foes.js */
const TUNE={hp:.06,atk:.24,elite:1.4,bossHp:1.2,bossAtk:1.75,hardHp:1.2,hardAtk:1.35,
 /* the Conservatory: [first level, more for each level after] */
 hp2:[2.1,.11],atk2:[4.8,.22],elite2:1,boss2Hp:2,boss2Atk:2.9,wing:1.1};
function levelScale(l){const h=RUN.hard,H0=h?TUNE.hardHp:1,A0=h?TUNE.hardAtk:1;if(l>PER){const k=l-PER-1,w1=RUN.path&&!isBoss(l)?TUNE.wing:1;return isBoss(l)?{hp:TUNE.boss2Hp*H0,atk:TUNE.boss2Atk*A0}:{hp:(TUNE.hp2[0]+TUNE.hp2[1]*k)*w1*H0,atk:(TUNE.atk2[0]+TUNE.atk2[1]*k)*(isElite(l)?TUNE.elite2:1)*w1*A0}}return isBoss(l)?{hp:TUNE.bossHp*(h?TUNE.hardHp:1),atk:TUNE.bossAtk*(h?TUNE.hardAtk:1)}:{hp:(1+TUNE.hp*(l-1))*(h?TUNE.hardHp:1),atk:(1+TUNE.atk*(l-1))*(isElite(l)?TUNE.elite:1)*(h?TUNE.hardAtk:1)}}
function runFight(){const l=RUN.lvl;RUN.phase='fight';useRun();saveRun();diff=levelScale(l);onEnd=win=>afterFight(win);
 return fight({foes:RUN.enc,place:areaOf(l),intro:RUN.again?'Second Wind':(isBoss(l)?LNAME[l]+' wakes':LNAME[l]||'Level '+l)+(RUN.paid?` · +${RUN.paid} spark${RUN.paid>1?'s':''}`:''),mood:Math.min(1,(l-1)%PER/14)},()=>{RUN.paid=RUN.again=0;G.sp=rel('pawn')?1:rel('glass')?spMax():clamp(3+up('key'),0,spMax());if(boost('lunch'))G.sp=Math.min(SP_TOP,G.sp+3);G.free=up('gift');G.bet=RUN.bet?{id:RUN.bet,n:0,lost:false}:null;if(rel('anchor')||RUN.early>0)for(const f of G.foes)f.dist=5000;if(boost('sand'))for(const f of G.foes)f.dist+=5000;
  for(const c of alive()){const mx=stat(c,'hp');c.hp=clamp(RUN.hp[c.id]||mx,1,rel('candle')?mx*.75:mx);c.e=Math.min(DEF[c.id].maxE,40+25*up('jar'));if(boost('ink'))c.e=DEF[c.id].maxE;if(up('shell')){c.shield=mx*.08*up('shell');c.shT=3}}if(RUN.teach)coach.start();build0()})}
let build0=()=>{};
function afterFight(win){const l=RUN.lvl;for(const k in RUN.log)RUN.log[k]+=G.log[k]||0;
 if(!win)return kept('wind')&&!RUN.wind?getUp():endRun(false);if(l===LEVELS)return endRun(true);
 const fell=IDS.filter(i=>!G.h[i].alive),rest1=.06*up('rest')+(areaOf(l)&&!RUN.path?.1:0);RUN.last={fell,low:Math.min(1,...alive().map(c=>c.hp/stat(c,'hp'))),clean:G.log.hurt<1};RUN.news=[];if(RUN.early>0)RUN.early--;
 for(const i of IDS){const c=G.h[i],mx=stat(c,'hp');RUN.hp[i]=Math.min(mx,(c.alive?c.hp:mx*.2)+mx*rest1)}
 const pay=n0((isBoss(l)?170:isElite(l)?110+areaOf(l)*30:34+(l>PER?PER*3+l-PER:l*3))*(1+.25*up('purse')+(RUN.path?.5:0)))+Math.min(15,G.log.perfect*3)+5*up('tip')*G.log.perfect;RUN.coins+=pay;if(up('loose')&&G.sp>0)RUN.coins+=G.sp*(up('loose')>1?5:3);RUN.boosts=[];if(G.bet){const w=betWon(G.bet);RUN.last.bet=w?'won':'lost';if(w)RUN.coins+=PRIZE;RUN.bet=null}
 if(RUN.earned){RUN.news.push(`${RUN.earned.map(i=>DEF[i].name).join(' and ')} earned a new weapon.`);RUN.earned=null}
 if(RUN.bed){if(fell.length){RUN.bed=null;RUN.news.push('Somebody fell, and what you planted dried out.')}else if(!--RUN.bed.n){RUN.bed=null;RUN.coins+=BEDPAY;RUN.news.push(`What you planted came up: ${BEDPAY} coins.`)}}
 if(RUN.away&&!--RUN.away.n){RUN.news.push(DEF[RUN.away.id].name+' is back.');RUN.away=null}META.best=Math.max(META.best,l);if(l===10)META.ten=1;if(isBoss(l)){META.wins++;RUN.past=1;store.set('meta',META);return bossDown()}store.set('meta',META);
 openCamp(pay);showCamp()}
/* Second Wind: the same fight again, once */
function getUp(){RUN.wind=1;for(const i of RUN.team)RUN.hp[i]=n0(maxHp(i)*.5);RUN.again=1;saveRun();curtain(toLevel)}
/* a run saved at the old end of the game was already counted, so it is not counted twice */
function endRun(win){const counted=RUN.lvl>PER&&!RUN.past;if(!counted){onRunEnd(win,RUN);META.runs++}if(roster().includes('maul'))META.mauled=1;META.last=RUN.lvl;if(win){META.full=(META.full||0)+1;META.best=LEVELS;META.sparks+=6;RUN.sparks=(RUN.sparks||0)+6}else META.best=Math.max(META.best,RUN.lvl-1);const fresh=unlocks();RUN.fresh=fresh;store.set('meta',META);if(!win){store.set('run',null);return endScreen(false)}bossDown()}
/* the reward is part of the save, so closing the page does not lose it */
function bossDown(){RUN.phase='prize';RUN.prize=prizes();if(RUN.prize.step)meetPrize();saveRun();showTale()}

/* ---------- what the camp offers ---------- */
function openCamp(pay=0){const l=RUN.lvl,big=isBoss(l),el=isElite(l)||big;RUN.phase='camp';RUN.pay=pay;RUN.next=big?null:encFor(l+1);if(big){for(const i of roster())RUN.hp[i]=maxHp(i);RUN.boosts=[];RUN.bet=RUN.away=null}const open=Object.keys(UPS).filter(u=>(RUN.ups[u]||0)<3);const deck=shuffle(open);RUN.picks=offer(3+(rel('mirror')?1:0)+kept('open')+(big||RUN.path?1:0));RUN.bet=null;RUN.bets=canBet()?shuffle(Object.keys(BETS)).slice(0,2):null;
 if(l===2&&!RUN.hard){const m=shuffle(missing().filter(inCast));/* someone you have never met goes first */RUN.join=RUN.first&&m.includes('hex')?['hex']:m.sort((a,b)=>!!META.known[a]-!!META.known[b]).slice(0,2)}
 RUN.line=null;RUN.rolls=0;/* after a boss everyone is rested already, so the pot becomes a second chest */const S0=big?[{k:'chest',n:'Weapon chest',d:'A new weapon, or a rank for one you own.',p:dear(45)}]:[{k:'heal',n:el?'Feast pot':'Warm pot',d:`Heals everyone for ${el?50:30}% max HP.`,p:dear((el?30:40)+l*2),a:el?.5:.3}];
 S0.push({k:'chest',n:'Weapon chest',d:'A new weapon, or a rank for one you own.',p:RUN.path&&isElite(l)?0:dear(big?45:el?55:80)});
 RUN.stock=[...S0,...shelf(deck[0])];if(big){RUN.stock.splice(RUN.stock.findIndex(s=>s.k==='boost'),1);if(deck[1])RUN.stock.push(ware.up(deck[1],el))}saveRun()}
/* the part of the stock that changes: a recruit sometimes, two boosts and an upgrade */
const dear=p=>n0(p*(rel('purse')?1.25:1));
const ware={recruit:(id,el)=>({k:'recruit',id,n:DEF[id].name,d:ROLE[id][1],p:dear(el?70:100)}),boost:id=>({k:'boost',id,n:BOOSTS[id][0],d:BOOSTS[id][1],p:dear(28)}),up:(id,el)=>({k:'up',id,n:UPS[id][0],d:UPS[id][1],p:dear(el?45:75)})};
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
function addUp(u){const before={};for(const i of roster())before[i]=maxHp(i);RUN.ups[u]=(RUN.ups[u]||0)+1;for(const i of roster())RUN.hp[i]=Math.min(maxHp(i),RUN.hp[i]+Math.max(0,maxHp(i)-before[i]))}
function takePick(i){if(!RUN.picks||!RUN.picks[i])return false;addUp(RUN.picks[i]);RUN.picks=null;saveRun();return true}
function chestLoot(){const l=[];for(const i of roster())for(const k of[0,1]){if(!RUN.own[i][k])l.push([i,k,0],[i,k,0],[i,k,0]);else if((RUN.rank[i+k]||0)<3)l.push(...Array(RUN.gear[i]===k?2:1).fill([i,k,1]))}return l.length?any(l):null}
/* returns what was bought, or null; the screen decides how to show it */
function buy(i){const s=RUN.stock&&RUN.stock[i];if(!s||s.sold||RUN.coins<s.p)return null;let got={k:s.k,id:s.id};
 if(s.k==='chest'){const c=chestLoot();if(!c)return null;const[id,k,dup]=c;if(dup)RUN.rank[id+k]=(RUN.rank[id+k]||0)+1;else gain(id,k);got={k:'chest',id,w:k,dup}}
 if(s.k==='heal')for(const i of roster())RUN.hp[i]=Math.min(maxHp(i),RUN.hp[i]+maxHp(i)*s.a);
 if(s.k==='boost')RUN.boosts.push(s.id);if(s.k==='up')addUp(s.id);if(s.k==='recruit'){gain(s.id,0);if(RUN.team.length<3)enlist(s.id)}
 RUN.coins-=s.p;s.sold=1;saveRun();return got}
/* put someone from the bench into the team, in a free place or in someone's */
function enlist(id,out){RUN.bench=RUN.bench.filter(i=>i!==id);if(out){RUN.team[RUN.team.indexOf(out)]=id;RUN.bench.push(out)}else RUN.team.push(id);useRun();saveRun()}
function joinUp(id){if(!RUN.join||!RUN.join.includes(id))return;gain(id,0);RUN.join=null;enlist(id)}
function equip(id,k){if(!RUN.own[id]||!RUN.own[id][k])return;const f=RUN.hp[id]/maxHp(id);RUN.gear[id]=gear[id]=k;RUN.hp[id]=f*maxHp(id);saveRun()}
/* past the Belfry the road splits, and nothing is spent until a way is chosen */
function takeWay(k){RUN.path=k;RUN.chosen=1;RUN.tales=(RUN.tales||[]).concat(18+(Math.random()*2|0),21+(Math.random()*4|0),26+(Math.random()*4|0));RUN.phase='camp';climb()}
function climb(){if(RUN.join||RUN.picks)return false;if(RUN.lvl===PER&&!RUN.chosen){RUN.phase='path';saveRun();return true}RUN.lvl++;RUN.picks=RUN.stock=RUN.bets=RUN.news=null;RUN.paid=reach(RUN.lvl);if(RUN.bet){if(RUN.coins<STAKE)RUN.bet=null;else RUN.coins-=STAKE}route();RUN.phase='fight';if(!RUN.tales)RUN.tales=planTales();if(!(RUN.tales.includes(RUN.lvl)&&!(RUN.teach&&RUN.lvl<4)&&startTale()))saveRun();return true}

/* ---------- starting budget, from the second run on ---------- */
let draft={sel:[],hard:false,relic:null};
const knows=()=>ALL.filter(i=>META.known[i]);
const draftCost=()=>draft.sel.reduce((a,[i,k])=>a+COST[i]+COST.W[i][k],draft.relic?COST.relic:0),draftMax=()=>draft.hard?BUDGET.hard:BUDGET.normal;
const draftOk=()=>draft.sel.length===2&&draftCost()<=draftMax();
function draftPick(id,k){const at=draft.sel.findIndex(a=>a[0]===id);if(at>=0){if(draft.sel[at][1]===k)draft.sel.splice(at,1);else draft.sel[at]=[id,k]}else{if(draft.sel.length>1)draft.sel.shift();draft.sel.push([id,k])}}

