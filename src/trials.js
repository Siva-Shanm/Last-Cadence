/* ---------- trials: try any hero while being taught how they work, any team against a boss, or one enemy attack on repeat. Nothing is earned or lost in here ---------- */
/* team: the best company for that hero by simulation (every team of three against the Perennial, ordinary builds), foes: ones that suit the hero.
   goals, in order. t: shown in the fight, d: the card on the hero's turn. Done either by a move, m: 'hero.move' with an optional check c(hero, target),
   or by something being true, on(). need: what is topped up, so a goal never has to be waited for. any: the card may come on anybody's turn */
const anyFall=()=>foes().some(f=>f.falter),fallen1=(u,f)=>!!f&&f.falter;
const TRIAL={
 vesper:{team:['vesper','bastion','tallow'],foes:['founder'],hp:1.1,goals:[
  {t:'Open a Seam',d:'Her skill leaves a Seam in the enemy. The next 3 hits on it deal extra damage, no matter who lands them.',m:'vesper.skill',need:'sp'},
  {t:'Hit the Seam with somebody else',d:'Now let the others use it up. Every hit on that enemy counts.',m:'*',c:(u,f)=>u.id!=='vesper'&&f.mark>0,any:1},
  {t:'Attack with Vesper after she parries',d:'Each parry of hers makes her next attack 25% more likely to crit, up to 75%. Parry first, then hit.',m:'vesper',c:u=>u.flow>0},
  {t:'Use Last Word on an enemy in Falter',d:'Her ultimate is one huge hit, so save it for Falter. The energy for it is on the house. Drain the gold bar first.',m:'vesper.ult',c:fallen1,need:'ult'}]},
 bastion:{team:['bastion','maul','ode'],foes:['treble','tenor'],hp:1,keep:2,goals:[
  {t:'Shield the team',d:'Hold the Line shields everyone for 2 turns. It grows with his HP and DEF.',m:'bastion.skill',need:'sp'},
  {t:'Let an enemy hit a shield',d:'An enemy that hits a shield loses Cadence. So with him, even a missed parry wears them down.',on:T=>T.blocked,any:1},
  {t:'Hit two enemies with one punch',d:'Knuckle Down also hits whoever stands beside the target for half. Aim at the one with neighbours.',m:'bastion.basic',c:(u,f)=>beside(foes(),f).length>0},
  {t:'Break somebody with Faultline',d:'His ultimate drains 45 Cadence or more. Use it when a gold bar is nearly empty and that enemy Falters right away.',on:T=>T.ult==='bastion'&&anyFall(),need:'ult'}]},
 hex:{team:['hex','maul','harrow'],foes:['ringer','cantor','ringer'],hp:1.25,goals:[
  {t:'Quicken Maul',d:'Quicken makes an ally act next, and hit harder. It belongs on whoever deals the most damage. Each ally can only be pulled forward once between two of Hex\'s turns.',m:'hex.skill',need:'sp'},
  {t:'Attack with whoever was quickened',d:'The bonus lasts 2 of their turns. Use them for the big moves.',m:'*',c:u=>u.id!=='hex'&&u.buffs.some(b=>b.n==='Quicken'),any:1},
  {t:'Slow an enemy',d:'Hex\'s basic attack can slow an enemy, so your team gets more turns than they do.',on:()=>foes().some(f=>f.slow>0)},
  {t:'Use Overture',d:'Everybody moves forward half a turn and crits more. Best right after the others have acted.',m:'hex.ult',need:'ult'}]},
 tallow:{team:['tallow','vesper','bastion'],foes:['clapper','tenor','clapper'],hp:1.4,start:.62,goals:[
  {t:'Feed the flame: parry or dodge twice',d:'Tallow heals Ember, the HP you lost just now. Every parry makes the next heal stronger and lets it reach older wounds. So defend first, heal second.',on:()=>G.flame>=1,any:1},
  {t:'Heal someone with Rekindle',d:'The glowing part of a health bar is Ember. It is gone after 2 turns. The number on each ally says what they would get back.',m:'tallow.skill',need:'sp'},
  {t:'Heal by attacking',d:'Snuff heals too, a little, and it earns a skill point. It is enough when nobody is badly hurt.',m:'tallow.basic'},
  {t:'Use Candlemas',d:'It burns every enemy and heals everyone. Use it after an attack that hit the whole team.',m:'tallow.ult',need:'ult'}]},
 fathom:{team:['fathom','bastion','ode'],foes:['cantor','ringer','cantor'],hp:1.5,goals:[
  {t:'Use Haul In',d:'Whenever anyone spends a skill point, the ghost crow dives after the attack. It leaves the enemy Waterlogged.',m:'fathom.skill',need:'sp'},
  {t:'Send the crow with someone else',d:'It does not have to be Fathom. Use any other hero\'s skill and watch who the crow goes for.',m:'*.skill',c:u=>u.id!=='fathom',need:'sp',any:1},
  {t:'Use Full Fathom Five',d:'For 2 turns the crow also dives on every parry, and Waterlogged enemies take 20% more damage from everybody.',m:'fathom.ult',need:'ult'},
  {t:'Parry while it lasts',d:'Now every parry is an attack.',on:T=>T.did.has('fathom.ult')&&G.log.parry>T.parry,mark:1,any:1}]},
 ode:{team:['ode','maul','harrow'],foes:['clapper','precentor','clapper'],hp:1.1,goals:[
  {t:'Get the song to 6 notes',d:'Each note makes the whole team hit 3% harder. A parry adds 2 notes, a dodge 1, and being hit costs 3. Your basic attack adds 1 as well.',on:()=>G.notes>=6,any:1},
  {t:'Use Twicetold',d:'3 notes at once and energy for the others. For 2 turns every note counts double, so do it before the big hits.',m:'ode.skill',need:'sp'},
  {t:'Attack with someone else while it lasts',d:'The song does not help Ode most, it helps whoever hits hardest.',m:'*',c:u=>u.id!=='ode'&&G.h.ode.buffs.some(b=>b.n==='Twicetold'),any:1},
  {t:'Use Showstopper with 7 notes or more',d:'The ultimate hits harder for each note, and then fills the song.',m:'ode.ult',c:()=>G.notes>=7,need:'ult'}]},
 vigil:{team:['vigil','maul','bastion'],foes:['ringer','clapper','ringer'],hp:1.4,goals:[
  {t:'Use Burning Late on Maul',d:'That ally\'s skills deal 60% more damage for 2 turns. It does nothing for a plain attack, so pick someone who spends points.',m:'vigil.skill',need:'sp'},
  {t:'Use a skill with that ally',d:'A charged Rend counts as a skill.',m:'*.skill',c:u=>u.buffs.some(b=>b.n==='Burning Late'),need:'sp',any:1},
  {t:'Use Overtime',d:'3 skill points, and 1 more for each perfect combo since the last time, up to 5. Use it when you are nearly out.',m:'vigil.ult',need:'ult'},
  {t:'Hold 6 skill points',d:'While Vigil stands, the team can hold 8 points instead of 5.',on:()=>G.sp>=6,any:1}]},
 maul:{team:['maul','vigil','bastion'],foes:['clapper','tenor','ringer'],hp:1.35,goals:[
  {t:'Dig In 3 times, then attack',d:'His skill does not end the turn. Each charge costs a point and makes Rend much stronger, and from the second one it reaches everybody.',m:'maul.basic',c:u=>u.ch>2,need:'sp3'},
  {t:'Attack without charging',d:'That is how you earn the points back. Changed your mind after charging? Step back, and the points return.',m:'maul.basic',c:u=>!u.ch},
  {t:'Use The Whole Pride',d:'It grows with every skill point the team has spent in this fight, and leaves him fully charged for free.',m:'maul.ult',need:'ult'},
  {t:'Attack with the free charges',d:'He is fully charged already, so just attack. Spend nothing.',m:'maul.basic',c:u=>u.ch>2&&!u.paid,need:'ult'}]},
 ocellus:{team:['ocellus','maul','bastion'],foes:['clapper','precentor','clapper'],hp:1.2,goals:[
  {t:'Use Heavy Lids',d:'He closes his stance: enemies aim at him and he takes 40% less damage until his next turn.',m:'ocellus.skill',need:'sp'},
  {t:'Parry twice in the stance',d:'Every parry is stored, his own count for more. His own also cut back and bring his next turn closer.',on:()=>G.h.ocellus.stance&&G.h.ocellus.seen>1||G.trial.T.did.has('ocellus.open'),any:1},
  {t:'Open his eyes',d:'After the stance, his basic attack is Eyes Open. It hits hard, the others for half, and harder for each parry since.',m:'ocellus.basic',c:u=>!!u.stance},
  {t:'Use Heavy Lids on an enemy in Falter',d:'No waiting: his eyes open at once, harder for each parry he has stored, and he keeps them.',m:'ocellus.skill',c:(u,f)=>!u.stance&&f.falter,need:'fall'},
  {t:'Use Last Thing Seen with 5 stored parries',d:'One strike for each stored parry, up to 10. It uses them up, so wait for a good number. Your ultimate is ready.',m:'ocellus.ult',c:u=>u.eyes>4,need:'ult'}]},
 sagitta:{team:['sagitta','ode','bastion'],foes:['clapper','ringer','clapper'],hp:1.7,goals:[
  {t:'Make an enemy Falter',d:'She drains more Cadence than most. Whenever somebody Falters, she shoots them once for free.',on:()=>anyFall(),any:1},
  {t:'Use Briarwork on an enemy in Falter',d:'Cadence she would drain from an enemy in Falter turns into damage. Five arrows drain a lot, so this is her best moment.',m:'sagitta.skill',c:fallen1,need:'sp'},
  {t:'Use Violet Hour',d:'For her next 2 turns she drains and hits harder, and Briarwork reaches every enemy.',m:'sagitta.ult',need:'ult'},
  {t:'Use Briarwork while her bow is violet',d:'Now it hits everyone.',m:'sagitta.skill',c:u=>u.dusk>0,need:'sp'}]},
 harrow:{team:['harrow','ode','maul'],foes:['ringer','treble','ringer'],hp:1.15,goals:[
  {t:'Leave an arrow in an enemy',d:'Deep Set leaves an arrow in the target. Everything drains 40% more Cadence from it, for 2 of its turns.',m:'harrow.skill',need:'sp'},
  {t:'Attack that enemy with someone else',d:'The part of the gold bar that flashes white is what the arrow took on top.',m:'*',c:(u,f)=>u.id!=='harrow'&&f.pin>0,any:1},
  {t:'Use Row by Row',d:'It takes up to 60% of every gold bar. It never empties one alone, so use it once they are below that.',m:'harrow.ult',need:'ult'},
  {t:'Make an enemy Falter',d:'While he stands, the whole team deals 15% more damage to enemies in Falter.',on:()=>anyFall(),any:1}]},
 velella:{team:['velella','maul','bastion'],foes:['cantor','clapper','ringer'],hp:1.45,start:.6,goals:[
  {t:'Fill her glass: parry or dodge',d:'Each parry of the team fills her glass by a fifth, a dodge by half of that. Her skill heals more the fuller it is.',on:()=>G.h.velella.fill>=.2,any:1},
  {t:'Heal someone with Borrowed Tide',d:'It heals at once, and that ally drains 25% more Cadence for 2 turns.',m:'velella.skill',need:'sp'},
  {t:'Hit an enemy in Falter',d:'Whoever hits an enemy in Falter is healed a little, 4 times each Falter. So breaking enemies is how her team stays alive.',m:'*',c:fallen1,any:1},
  {t:'Use The Sea Comes In',d:'The team shares a fifth of its damage as healing, and twice that for what enemies in Falter take.',m:'velella.ult',need:'ult'}]}};
/* weapons and team are lent for a hero trial: your own practice team stays as it was */
let lent=false,lastTrial=()=>startPractice();
const trialGoal=()=>G.trial&&G.trial.goals[G.trial.n];
function startTrial(id){const d=TRIAL[id];practice=true;RUN=null;lent=true;IDS=[...d.team];for(const i of ALL)gear[i]=GEN[i];lastTrial=()=>startTrial(id);
 enter(()=>{onEnd=w=>trialEnd(w);diff={hp:d.hp,atk:.75};const p=fight({foes:d.foes,intro:DEF[id].name+"'s trial"},()=>{G.trial={id,goals:d.goals,n:0,card:-1,T:{did:new Set,ult:'',parry:0,sh:0,blocked:0}};G.h[id].dist=0;G.h[id].first=1;if(d.start)for(const c of alive()){c.ember=stat(c,'hp')*(1-d.start)*.6;c.emT=4;c.hp=n0(stat(c,'hp')*d.start)}goalUp();tick=trialTick});build();return p})}
/* the last one (or two, when neighbours are the lesson) gets back up until everything has been tried */
held=(f,v)=>{const t=G.trial;if(!t||!trialGoal()||v>0||G.foes.filter(o=>o.hp>0).length>(TRIAL[t.id].keep||1))return v;const s=spot(f);pop(s.cx,s.ty-8,'Gets back up','#ffc85a',22,1.3);return Math.round(f.max*.4)};
/* what the next goal needs is there already */
function goalUp(){const g=trialGoal(),c=G.h[G.trial.id];if(!g)return;G.trial.T.parry=G.log.parry;if(g.need==='ult')c.e=DEF[c.id].maxE;if(g.need==='sp'||g.need==='fall')G.sp=Math.max(G.sp,2);if(g.need==='sp3'&&!c.ch)G.sp=Math.max(G.sp,3)}
function goalDone(){const t=G.trial,c=G.h[t.id];t.n++;point(null);pop(c.x+12,c.y-78,'Good','#9be88f',26,1.2);if(ac)SFX.pick();goalUp();if(!trialGoal())say(`That is all ${DEF[t.id].name} needs. Finish the fight`,2.2)}
/* looked at on every step of the clock */
function trialTick(){const t=G.trial;if(!t||!G.on)return;const sh=alive().reduce((a,c)=>a+c.shield,0);if(react.on&&sh<t.T.sh-.5)t.T.blocked=1;t.T.sh=sh;const g=trialGoal();if(g&&g.on&&t.card>=t.n&&g.on(t.T))goalDone()}
/* told about every move of a hero just before it happens */
told=(u,k)=>{const t=G.trial;if(!t)return;const g=trialGoal(),f=tgt();t.T.ult=k==='ult'?u.id:'';if(k==='basic'&&u.stance)t.T.did.add('ocellus.open');
 if(g&&g.m){const[who1,mv]=g.m.split('.');if((who1==='*'||who1===u.id)&&(!mv||mv===(who1==='*'&&k==='basic'&&u.ch?'skill':k))&&(!g.c||g.c(u,f)))goalDone()}t.T.did.add(u.id+'.'+k);point(null)};
/* on a hero's turn: the card for the goal, once, then the button to press keeps glowing */
async function trialTurn(u){const t=G.trial,g=trialGoal();if(!g)return;if(g.need==='fall'&&u.id===t.id&&!foes().some(f=>f.falter)){const f=tgt();f.cad=0;falter(f);await wait(.6)}if(t.card<t.n&&(g.any||u.id===t.id)){t.card=t.n;await readCard(g.t,g.d);if(!G.trial)return;ui()}else if(t.card>=t.n&&g.need&&(u.id===t.id||g.any)){/* wasted it? It is there again */const p=t.T.parry;goalUp();t.T.parry=p;ui()}
 if(g.m&&t.card>=t.n){const[who1,mv]=g.m.split('.');if(mv==='ult'?!g.c||g.c(G.h[t.id],tgt()):who1===u.id&&mv&&(mv!=='basic'||!g.c||g.c(u,tgt())))point(mv);else point(null)}}
function trialEnd(win){const t=G.trial,n=t.goals.length,all=t.n>=n,N=DEF[t.id].name;$('ot').textContent=win?all?`${N}, in a nutshell`:'Too strong for a lesson':'Everyone is down';
 $('op').textContent=all?`You have used everything ${N} can do. ${ROLE[t.id][1]}`:`${t.n} of ${n} done. Next would have been: ${t.goals[t.n].t}.`;$('oq').textContent=win?'':'Nothing is lost in a trial. Dodging is safer than parrying.';
 $('ou').hidden=$('osv').hidden=$('rec').hidden=true;$('go').textContent='Once more';$('gt').textContent='Back to trials';goFn=()=>lastTrial();gtFn=()=>{const i=t.id;toTitle();tv='hero';th=i;openTrials()};$('over').hidden=false;if(byKey)focusOn($('go'))}

/* ---------- defence trainer: one attack, again and again. Nobody can fall and the enemy never tires ---------- */
/* which area an enemy lives in */const HOMES=[ROUTE,ROUTE2,ROUTE3].map(r=>new Set(r.flat(3).filter(Boolean).map(e=>e.replace('*','')))),homeOf=e=>HOMES.findIndex(h=>h.has(e.replace('*','')));
const PACES=[1,.75,.5];
/* the attacks are the ones described in info.js, which rules.py compares with the real plans */
function drillList(e){const v=e.endsWith('*'),id=e.replace('*',''),out=[],d=FOE[id],keep1=G.foes,tr=G.target;
 const look2=(l,set,tag)=>{G.foes=l.map((x,k)=>Object.assign(mkFoe(x.replace('*',''),k,l.length,x.endsWith('*')),set));const f=G.foes.find(f=>f.id===id);for(const m of FMOVES[id](f))if(m.h&&!out.some(o=>o.n===m.n&&o.h.length===m.h.length&&String(o.h)===String(m.h)))out.push({n:m.n,tag,h:m.h,team:m.team,splash:m.splash,clip:m.clip,c:m.c,big:m.big,foes:l,set})};
 try{if(d.boss){for(const p of[1,2,3])look2([e],{phase:p,fly:+(id==='duskwyrm'&&p>1)},'Phase '+p);const m=HARDM[id];out.push({n:m.n,tag:'Hard mode',h:m.h,team:m.team,splash:m.splash,clip:m.clip,c:m.c,foes:[e],set:{phase:2,fly:+(id==='duskwyrm')}})}else if(id==='treble'||id==='tenor'){look2(['treble','tenor'],{},'');look2([e],{solo:true},'Alone')}else{look2([e],{},'');if(id==='topiary'||id==='vivarium')look2([e],{bare:true},'Below half')}}finally{G.foes=keep1;G.target=tr}return out}
function startDrill(e,k=0,pace=1){practice=true;RUN=null;lent=false;IDS=[...practiceTeam];Object.assign(gear,practiceGear);lastTrial=()=>startDrill(e,k,pace);const D={e,id:e.replace('*',''),list:drillList(e),k,pace,n:{parry:0,dodge:0,hit:0},tj:-9,late:0};enter(()=>{runDrill(D)})}
async function runDrill(D){let on='',mine=-1;onEnd=null;diff={hp:1,atk:1};
 for(;;){const m=D.list[D.k];
  if(on!==String(m.foes)){on=String(m.foes);reset({foes:m.foes,place:homeOf(D.id),intro:''});mine=fightId;G.drill=D;G.on=true;$('over').hidden=true;document.body.classList.remove('title');build();ui()}
  const f=G.foes.find(x=>x.id===D.id);for(const o of G.foes)Object.assign(o,{hp:1e7,max:1e7,cad:9999,maxCad:9999,falter:false,rage:0,turns:0,slow:0,pin:0,dull:0,fire:0,charge:0,alive:true});
  const bare=!!m.set.bare;for(const o of G.foes){if(!!o.bare!==bare){o.bare=bare;rest(o,.2)}const air=!!o.fly;Object.assign(o,m.set);if(o.d.take&&air!==!!o.fly)o.d.take(o)}
  for(const c of IDS.map(i=>G.h[i])){if(!c.alive){c.alive=true;pose(c,'idle',.2)}c.hp=stat(c,'hp');c.ember=c.shield=c.e=0;c.buffs=[];c.safe=1}
  speed=D.pace;ui();await wait(.55);if(mine!==fightId||!G.on)return;speed=D.pace;
  f.drill={n:m.n,h:m.h,team:m.team,splash:m.splash,clip:m.clip,c:m.c,big:m.big};await foeTurn(f);if(mine!==fightId||!G.on)return;f.drill=null}}
/* how close the press was: said after every hit */
graded=(r,type,early,key)=>{const D=G.drill,c=react.tg.find(a=>a.alive)||G.h[IDS[0]],ms=early===null?0:Math.round(early*1000),say1=(t,col)=>pop(c.x+4,c.y-84,t,col,20,1.3);D.n[r==='miss'?'hit':r]++;D.late=r==='hit'&&early===null;D.tj=now;
 const when=ms>=0?`${ms} ms before the hit`:`${-ms} ms after it, just in time`;
 if(r==='parry'||r==='dodge')say1(r==='dodge'&&type===2?'A gold one wants a parry':when,'#9be88f');
 else if(key==='parry'&&type===1)say1('Dodge the red ones','#ff8a78');else if(early!==null)say1(`Too early, by ${Math.round((early-(key==='parry'?PW:DW))*1000)} ms`,'#ff8a78')};
/* pressed after the hit had already landed */
tooLate=()=>{const D=G.drill;if(!D||!D.late||now-D.tj>.3)return;D.late=false;const c=react.tg[0]||G.h[IDS[0]];pop(c.x+4,c.y-84,`Too late, by ${Math.max(1,Math.round((now-D.tj)*1000))} ms`,'#ff8a78',20,1.3)};
const drillGo=d=>{const D=G.drill;if(!D)return;D.k=(D.k+d+D.list.length)%D.list.length;ui();snd('ui-move',{g:-6})},drillPace=d=>{const D=G.drill;if(!D)return;D.pace=PACES[(PACES.indexOf(D.pace)+d+PACES.length)%PACES.length];if(!react.on)speed=D.pace;ui();snd('ui-move',{g:-6})};
const pct1=v=>Math.round(v*100)+'%';
function drillBar(){const D=G.drill,m=D.list[D.k];return`<div class="drl"><button data-dr="-1" aria-label="Attack before">\u25C0</button><span><b>${m.n}</b><small>${m.tag?m.tag+', ':''}${D.k+1} of ${D.list.length}</small></span><button data-dr="1" aria-label="Next attack">\u25B6</button><button data-dp="1" aria-label="Speed, ${pct1(D.pace)}">Speed ${pct1(D.pace)}</button></div>`}
$('sp').onclick=e=>{const b=e.target.closest('button');if(!b||!G.drill)return;b.dataset.dr?drillGo(+b.dataset.dr):drillPace(1)};
/* the line under the menu buttons: the goal of a trial, or the count in the trainer */
goalLine=()=>{const e=$('bet'),t=G.on&&G.trial,D=G.on&&G.drill;if(!t&&!D)return false;e.hidden=false;e.className='goal';e.title='';setHTML('bet',t?trialGoal()?`<b>${t.n+1} of ${t.goals.length}</b> ${trialGoal().t}`:'<b>All done.</b> Finish the fight':`<b>${D.n.parry}</b> parried, <b>${D.n.dodge}</b> dodged, <b>${D.n.hit}</b> hit you`);return true};

/* ---------- the window ---------- */
let tv='hero',th='vesper',tb='bell',te='clapper',tk=0,tp=1;
const bossesMet=()=>['bell',...((META.mile||0)>=NOON||(META.seen.f||{}).perennial?['perennial']:[]),...((META.mile||0)>=LEVELS||(META.seen.f||{}).duskwyrm?['duskwyrm']:[])],foesMet=()=>FOELIST.filter(e=>foundFoe(e)||['clapper','ringer','cantor'].includes(e)||bossesMet().includes(e));
function foeShot(e){if(heroShot['f:'+e])return heroShot['f:'+e];const id=e.replace('*',''),v=e.endsWith('*');let s;if(FOE[id].boss){bspr.clear();drawBoss(bspr,0,id);bspr.done();return heroShot['f:'+e]=crop(bspr,...FOE[id].crop)}
 if(FOE[id].clip)return heroShot['f:'+e]=shot3(e,130,110);s=new Spr(FW,FH);FDRAW[id](s,FP[id].idle,0,{seed:0,v});if(v&&FOE[id].scorch)scorch(s);s.done();return heroShot['f:'+e]=crop(s,23,14,130,110)}
const foeName=e=>FOE[e.replace('*','')][e.endsWith('*')?'vname':'name'];
const heroTile=(i,on,d)=>`<button class="tile" data-${d}="${i}" aria-pressed="${!!on}" style="--c:${DEF[i].col}"><img class="ico" src="${shot1(i,GEN[i])}" alt=""><b>${DEF[i].name}</b></button>`,foeTile=(e,on)=>`<button class="tile foe1" data-te="${e}" aria-pressed="${!!on}" style="--c:${FOE[e.replace('*','')].col}"><img class="ico" src="${foeShot(e)}" alt=""><b>${foeName(e)}</b></button>`;
function drawTrials(){const T=[['hero','Learn a hero'],['boss','Boss trial'],['drill','Defence trainer']];
 $('td').innerHTML=`<div class="row ktabs">${T.map(([k,n])=>`<button data-tv="${k}" aria-pressed="${tv===k}">${n}</button>`).join('')}<button id="tx">Close</button></div>`+{hero:heroTab,boss:bossTab,drill:drillTab}[tv]()}
function heroTab(){const d=TRIAL[th];return`<p>Try anyone, even heroes you have not met. They come with good company, and the fight tells you how they work.</p><div class="tiles">${ALL.map(i=>heroTile(i,i===th,'th')).join('')}</div>
 <div class="tcard" style="--c:${DEF[th].col}"><div><b class="h3">${DEF[th].name}</b><p>${elTag(DEF[th].el)}, ${ROLE[th][0].toLowerCase()}. ${ROLE[th][1]}</p><p><small>With ${d.team.slice(1).map(i=>DEF[i].name).join(' and ')}, against ${listUp(d.foes.map(foeName))}.</small></p></div><button class="go" data-go="hero">Start</button></div>`}
const listUp=l=>{const m=[...new Set(l)].map(n=>{const k=l.filter(x=>x===n).length;return k>1?`${WORDN[k]||k} ${n}s`:n.startsWith('The ')?n.replace('The','the'):`${/^[AEIOU]/.test(n)?'an':'a'} ${n}`});return m.length<2?m[0]:m.slice(0,-1).join(', ')+' and '+m[m.length-1]},WORDN=['','one','two','three'];
function bossTab(){return`<p>Any three heroes, any weapons, nothing at stake. Nobody has upgrades here, so the boss is at its plain strength.</p><div class="tiles two1">${bossesMet().map(b=>`<button class="tile foe1" data-tb="${b}" aria-pressed="${tb===b}" style="--c:${FOE[b].col}"><img class="ico" src="${foeShot(b)}" alt=""><b>${FOE[b].name}</b></button>`).join('')}</div>${bossesMet().length<3?'<p><small>The next boss shows up here once you have reached it.</small></p>':''}
 <h3>Your team</h3><div class="tiles">${ALL.map(i=>heroTile(i,practiceTeam.includes(i),'tt')).join('')}</div><div class="tarms">${practiceTeam.map(i=>`<div style="--c:${DEF[i].col}"><b>${DEF[i].name}</b><span class="arms1">${DEF[i].W.map((w,k)=>`<button data-tw="${i}:${k}" aria-pressed="${practiceGear[i]===k}" title="${w.n}" aria-label="${w.n}"><img class="ico" src="${icon('w:'+i+':'+k)}" alt=""></button>`).join('')}</span><small>${DEF[i].W[practiceGear[i]].n}</small></div>`).join('')}</div>
 <div class="tcard" style="--c:${FOE[tb].col}"><div><b class="h3">${FOE[tb].name}</b><p>${practiceTeam.length<3?'Pick one more hero.':practiceTeam.map(i=>DEF[i].name).join(', ')}</p></div><button class="go" data-go="boss" ${practiceTeam.length<3?'disabled':''}>Start</button></div>`}
function drillTab(){const l=foesMet();if(!l.includes(te)){te=l[0];tk=0}const A=drillList(te);tk=Math.min(tk,A.length-1);const m=A[tk];return`<p>One attack, again and again, until you have it. Nobody can fall, and after every hit you see how early or late you were.</p><div class="tiles">${l.map(e=>foeTile(e,e===te)).join('')}</div>
 <h3>Attack</h3><div class="row tmv">${A.map((a,k)=>`<button data-tk="${k}" aria-pressed="${k===tk}">${a.n}${a.tag?` <small>${a.tag}</small>`:''}</button>`).join('')}</div>
 <div class="tcard" style="--c:${FOE[te.replace('*','')].col}"><div><b class="h3">${m.n}</b><p class="hits">${m.h.map(h=>`<img src="${sigIcon(h[3]||0)}" alt="${SIGN[h[3]||0]}">`).join('')} ${m.team?'Hits everyone':m.splash?'One hero and their neighbours':'One hero'}</p><div class="seg">${PACES.map(v=>`<button data-tp="${v}" aria-pressed="${tp===v}">${v===1?'Full speed':pct1(v)}</button>`).join('')}</div></div><button class="go" data-go="drill">Start</button></div><p><small>You can change the attack and the speed during the training too.</small></p>`}
function openTrials(v){if(needSlot())return;if(v)tv=v;if(mode!=='title')return;if(!practiceTeam.every(i=>ALL.includes(i)))practiceTeam=['vesper','bastion','hex'];drawTrials();const d=$('tdlg');if(!d.open)d.showModal();d.scrollTop=0;if(byKey)focusOn(d.querySelector('[aria-pressed=true]'))}
$('tdlg').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset,redo=()=>keep($('tdlg'),drawTrials);if(b.id==='tx')return $('tdlg').close();
 if(d.tv){tv=d.tv;redo();$('tdlg').scrollTop=0}else if(d.th){th=d.th;redo()}else if(d.tb){tb=d.tb;redo()}
 else if(d.tt){const i=d.tt;if(practiceTeam.includes(i))practiceTeam=practiceTeam.filter(x=>x!==i);else practiceTeam=[...practiceTeam,i].slice(-3);redo()}
 else if(d.tw){const[i,k]=d.tw.split(':');practiceGear[i]=+k;store.set('gear',practiceGear);redo()}
 else if(d.te){te=d.te;tk=0;redo()}else if(d.tk){tk=+d.tk;redo()}else if(d.tp){tp=+d.tp;redo()}
 else if(d.go){if(d.go==='boss'&&practiceTeam.length===3)store.set('team',practiceTeam);if(d.go!=='hero'&&practiceTeam.length<3)practiceTeam=[...practiceTeam,...ALL.filter(i=>!practiceTeam.includes(i))].slice(0,3);$('tdlg').close();d.go==='hero'?startTrial(th):d.go==='boss'?startPractice(0,tb):startDrill(te,tk,tp)}};
/* whoever closes it with two heroes picked still has a team */
$('tdlg').addEventListener('close',()=>{if(practiceTeam.length<3)practiceTeam=[...practiceTeam,...ALL.filter(i=>!practiceTeam.includes(i))].slice(0,3);if(mode==='title'&&!loading){IDS=[...practiceTeam];Object.assign(gear,practiceGear);reset();build();ui()}});
