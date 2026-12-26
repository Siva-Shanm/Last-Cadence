/* ---------- achievements: [name, what to do, sparks, when it is checked, the check]. Runs that skipped ahead and practice do not count ---------- */
const TOT=(k,n)=>()=>(META.tot[k]||0)>=n;
const FEATS={
 end:['The First Evening','Finish a run, win or lose.',3,'end',()=>true],
 parry1:['Good Ears','Parry 50 hits in total.',2,'parry',TOT('parry',50),'parry',50],
 parry2:['Sixth Sense','Parry 300 hits in total.',4,'parry',TOT('parry',300),'parry',300],
 parry3:['Living Metronome','Parry 1000 hits in total.',6,'parry',TOT('parry',1000),'parry',1000],
 perf1:['Not One Through','Land 10 perfect combos in total.',2,'perfect',TOT('perfect',10),'perfect',10],
 perf2:['Clockwork','Land 75 perfect combos in total.',4,'perfect',TOT('perfect',75),'perfect',75],
 streak:['Ten Count','Parry 10 times in a row in one fight.',3,'streak',v=>v>=10],
 dodge:['Somewhere Else','Dodge 100 hits in total.',3,'dodge',TOT('dodge',100),'dodge',100],
 blow1:['Heavy Hand','Deal more than 1000 damage in one hit.',2,'blow',v=>v>1000],
 blow2:['Was That Thunder?','Deal more than 2000 damage in one hit.',3,'blow',v=>v>2000],
 blow3:['The Floor Is Gone','Deal more than 4000 damage in one hit.',5,'blow',v=>v>4000],
 pair:['Two Birds','Defeat 2 enemies with one move.',2,'pair',()=>true],
 clean:['Clean Coat','Win a fight without anyone losing HP.',2,'won',()=>G.log.hurt<1],
 spotless:['Immaculate','Beat an elite or a boss without anyone losing HP.',5,'won',()=>G.log.hurt<1&&kindOf(RUN.lvl)!=='normal'],
 lamps:['All Lamps Lit','Hold 8 skill points.',2,'points',v=>v>=8],
 bets:['The House Loses','Win 5 wagers in total.',3,'bet',TOT('bet',5),'bet',5],
 bell:['The Bell Stops','Beat the Bellwarden.',3,'boss',()=>RUN.lvl===PER],
 noon:['Four in the Afternoon','Beat the Perennial.',5,'boss',()=>RUN.lvl===LEVELS],
 bare:['No Safety Net','Beat the Perennial without a defender or a healer on the team.',5,'boss',()=>RUN.lvl===LEVELS&&bold()],
 hard1:['The Hard Way','Beat the Bellwarden in hard mode.',5,'boss',()=>RUN.hard&&RUN.lvl===PER],
 hard2:['Harder Still','Beat the Perennial in hard mode.',8,'boss',()=>RUN.hard&&RUN.lvl===LEVELS],
 fire:['Full Campfire','Meet every hero.',4,'known',()=>ALL.every(i=>META.known[i])],
 arms:['Everyone Is Armed','Own both weapons of every hero.',6,'known',()=>ALL.every(i=>META.known[i]&&META.known[i][1])]};
const COUNTED=['parry','perfect','dodge','bet'];
feat=(k,v)=>{if(k!=='known'&&(!RUN||practice||RUN.skip))return;if(COUNTED.includes(k))META.tot[k]=(META.tot[k]||0)+1;let got=false;
 for(const id in FEATS){const f=FEATS[id];if(f[3]!==k||META.ach[id]||!f[4](v))continue;META.ach[id]=1;META.sparks+=f[2];got=true;if(RUN)(RUN.feats=RUN.feats||[]).push(id);toast(`<img class="ico" src="${icon('medal')}" alt=""><span><b>${f[0]}</b>${f[1]}</span>${spark1('+'+f[2])}`)}
 if(got||k==='won')store.set('meta',META)};
let toastT=0;const toastL=[];
function toast(h){toastL.push(h);if(toastL.length===1)nextToast()}
function nextToast(){const e=$('toast');clearTimeout(toastT);if(!toastL.length){e.hidden=true;return}e.innerHTML=toastL[0];e.hidden=false;if(ac)SFX.gold();toastT=setTimeout(()=>{toastL.shift();nextToast()},3400)}

/* ---------- tickets: one for each boss beaten, or 10 sparks. A ticket shows a few heroes and you keep one ----------
   A later area adds a line here with its own heroes. A higher tier means heroes from later places, never stronger ones */
const TIER={1:{n:'Ticket',cost:10,who:['vesper','bastion','hex','tallow','fathom','vigil','maul','ode']}};
/* Maul only after the first Bellwarden, and Ode is the Bellwarden's own reward: a ticket can only bring extra copies of her */
const LOCK={maul:()=>META.wins>0,ode:()=>!!META.known.ode};
/* extra copies: the same three steps for everybody */
const BOND=['','Costs 1 less when you start a run with them','Their weapons start every run at +1','They start every battle with half their energy'];
const bond=i=>META.bond&&META.bond[i]||0;
const deckOf=t=>TIER[t].who.filter(i=>(!LOCK[i]||LOCK[i]())&&(!META.known[i]||bond(i)<3)),tix=t=>META.tix[t]||0;
function bossTicket(){RUN.tixGot=0;if(RUN.skip)return;if(deckOf(1).length){RUN.tixGot=RUN.hard?2:1;META.tix[1]=tix(1)+RUN.tixGot}else earn(10);store.set('meta',META)}
function buyTicket(t=1){if(META.sparks<TIER[t].cost||!deckOf(t).length)return false;META.sparks-=TIER[t].cost;META.tix[t]=tix(t)+1;store.set('meta',META);return true}
/* the cards are saved, so closing the page never deals new ones. At least one is somebody new while there is anybody */
function useTicket(t=1){if(META.hand||!tix(t))return false;const d=shuffle(deckOf(t)),fresh=d.filter(i=>!META.known[i]);META.tix[t]--;if(!d.length)META.sparks+=TIER[t].cost;else{const l=fresh.length?[fresh[0]]:[];for(const i of d)if(l.length<3+kept('stub')&&!l.includes(i))l.push(i);META.hand={t,l:shuffle(l)}}store.set('meta',META);return true}
function keepCard(id){const h=META.hand;if(!h||!h.l.includes(id))return false;META.hand=null;if(META.known[id])META.bond[id]=Math.min(3,bond(id)+1);else META.known[id]=[1,0];store.set('meta',META);feat('known');return true}

/* ---------- the window for all of it ---------- */
let ktab='keep',knote='';
const spark1=n=>`<span class="coins"><img class="ico" src="${icon('spark')}" alt="sparks">${n}</span>`,tick1=n=>`<span class="coins"><img class="ico" src="${icon('ticket')}" alt="tickets">${n}</span>`;
const pips=n=>`<span class="pips" title="Bond ${n} of 3">${[1,2,3].map(i=>`<i class="${i<=n?'f':''}"></i>`).join('')}</span>`;
const feats=()=>Object.keys(META.ach).filter(k=>FEATS[k]).length;
function drawKeep(){const T=[['keep','Keepsakes'],['tix','Tickets'],['ach','Achievements']];
 $('kb').innerHTML=`<div class="row ktabs">${T.map(([k,n])=>`<button data-ktab="${k}" aria-pressed="${ktab===k}">${n}${k==='tix'&&(tix(1)||META.hand)?' '+(tix(1)+(META.hand?1:0)):''}</button>`).join('')}<button id="kx">Close</button></div>`
 +(ktab==='keep'?keepTab():ktab==='tix'?tixTab():achTab())}
const keepTab=()=>`<div class="khead"><h2>Keepsakes</h2>${spark1(META.sparks)}</div><p>Things you carry out, whatever happens. Every run pays sparks, win or lose. New levels pay the most, and hard mode pays double.</p><div class="klist">${Object.keys(KEEPS).map(k=>{const[n,t,p,ic]=KEEPS[k],l=kept(k),c=keepCost(k);return`<button class="up${c?'':' full'}" data-keep="${k}" ${c&&META.sparks>=c?'':'disabled'}><img class="ico" src="${icon(ic)}" alt=""><span><b class="h3">${n}${p.length>1&&l?' '+WORDS[l]:''}</b>${t(c?l+1:l)}</span><em>${c?spark1(c):'Yours'}</em></button>`}).join('')}</div><p><small>Hard mode ignores ${SOFT.map(k=>KEEPS[k][0]).join(', ').replace(/, ([^,]*)$/,' and $1')}.</small></p>`;
function tixTab(){const h=META.hand,d=deckOf(1),c=TIER[1].cost;
 return`<div class="khead"><h2>${h?'Keep one':'Tickets'}</h2>${tick1(tix(1))}${spark1(META.sparks)}</div>${knote?`<p role="status" class="knote">${knote}</p>`:''}`
 +(h?`<p>The others go back, and can turn up again.</p><div class="hand">${h.l.map(i=>{const n=bond(i)+1;return`<button data-card="${i}" style="--c:${DEF[i].col}"><img class="ico wide" src="${shot1(i,0)}" alt=""><b class="h3">${DEF[i].name}</b><i>${META.known[i]?`Bond ${n} of 3`:'New hero'}</i><span>${META.known[i]?BOND[n]+'.':ROLE[i][1]}</span></button>`}).join('')}</div>`
 :`<p>A ticket shows ${3+kept('stub')} heroes, and you keep one. You get one for every boss you beat, two in hard mode.${d.length?'':' You have everyone and everything for now, so bosses pay 10 sparks instead.'}</p><div class="row tbtn"><button class="go" data-use ${tix(1)?'':'disabled'}>Use a ticket</button><button data-tbuy ${META.sparks>=c&&d.length?'':'disabled'}>Buy one ${spark1(c)}</button></div>`)
 +`<h3>At the fire</h3><div class="folk">${ALL.map(i=>`<div class="${META.known[i]?'':'far'}" style="--c:${DEF[i].col}"><img class="ico" src="${shot1(i,0)}" alt=""><span><b class="h3">${META.known[i]?DEF[i].name:MEET[i]?'Not met yet':DEF[i].name}</b>${META.known[i]?pips(bond(i))+(bond(i)<3?`<small>Next: ${BOND[bond(i)+1].toLowerCase()}.</small>`:'<small>Nothing more to give.</small>'):`<small>${MEET[i]||'Turns up in a run, or from a ticket.'}</small>`}</span></div>`).join('')}</div><p><small>Every copy of a hero you already know is one step of their bond. Hard mode only counts the first step.</small></p>`}
function achTab(){const arms=ALL.filter(i=>META.known[i]&&!META.known[i][1]);
 return`<div class="khead"><h2>Achievements</h2><span class="coins">${feats()} of ${Object.keys(FEATS).length}</span></div><div class="alist">${Object.keys(FEATS).map(k=>{const f=FEATS[k],y=META.ach[k];return`<div class="${y?'got':''}"><img class="ico" src="${icon('medal')}" alt=""><span><b class="h3">${f[0]}</b>${f[1]}${f[5]&&!y?` <small>${Math.min(f[6],META.tot[f[5]]||0)} of ${f[6]}</small>`:''}</span>${y?'<em>Done</em>':spark1(f[2])}</div>`}).join('')}</div>`
 +(arms.length?`<h3>Weapons to earn</h3><ul>${arms.map(i=>`<li><b>${DEF[i].W[1].n}</b>, for ${DEF[i].name}. ${DEED[i][0]}</li>`).join('')}</ul>`:'')}
function openKeep(t='keep'){if(needSlot())return;ktab=t;knote='';drawKeep();$('kdlg').showModal();$('kdlg').scrollTop=0}
$('kdlg').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset,redo=()=>keep($('kdlg'),drawKeep);if(b.id==='kx')return $('kdlg').close();
 if(d.ktab){ktab=d.ktab;knote='';redo();$('kdlg').scrollTop=0}
 else if(d.keep){if(buyKeep(d.keep)){audio();SFX.gold();redo()}}
 else if('use'in d){if(useTicket()){audio();SFX.chest();knote=META.hand?'':'Nobody is left to meet, so the ticket became 10 sparks.';redo();const f=$('kdlg').querySelector('[data-card]');if(f&&byKey)focusOn(f)}}
 else if('tbuy'in d){if(buyTicket()){audio();SFX.coin();knote='';redo()}}
 else if(d.card){const n=!META.known[d.card],N=DEF[d.card].name;if(keepCard(d.card)){audio();SFX.gold();knote=n?`${N} is at the fire now. Start a run with them, or meet them on the way.`:`${N}: ${BOND[bond(d.card)].toLowerCase()}.`;redo()}}};
$('kdlg').addEventListener('close',()=>{if(!$('start').hidden)paintStart();if(mode==='title')titleMenu()});
