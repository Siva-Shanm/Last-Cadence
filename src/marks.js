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
 noon:['Four in the Afternoon','Beat the Perennial.',5,'boss',()=>RUN.lvl===NOON],
 bare:['No Safety Net','Beat the Perennial without a defender or a healer on the team.',5,'boss',()=>RUN.lvl===NOON&&bold()],
 hard1:['The Hard Way','Beat the Bellwarden in hard mode.',5,'boss',()=>RUN.hard&&RUN.lvl===PER],
 hard2:['Harder Still','Beat the Perennial in hard mode.',8,'boss',()=>RUN.hard&&RUN.lvl===NOON],
 gate:['Beyond the Glass','Reach the Violet Terminus.',3,'level',v=>v===NOON+1],
 stand:['Stood Your Ground','Parry The Last Departure.',4,'stand',()=>true],
 dusk1:['Night at Last','Beat the Duskwyrm.',6,'boss',()=>RUN.lvl===LEVELS],
 dusk2:['Every Clock Running','Beat the Duskwyrm in hard mode.',10,'boss',()=>RUN.hard&&RUN.lvl===LEVELS],
 fire:['Full Campfire','Meet every hero.',4,'known',()=>ALL.every(i=>META.known[i])],
 arms:['Everyone Is Armed','Earn the signature weapon of every hero.',6,'known',()=>ALL.every(i=>META.known[i]&&META.known[i][SIG[i]])]};
const COUNTED=['parry','perfect','dodge','bet','fell','elite'];
feat=(k,v)=>{if(k!=='known'&&(!RUN||practice||RUN.skip))return;if(COUNTED.includes(k))META.tot[k]=(META.tot[k]||0)+1;let got=false;
 for(const id in FEATS){const f=FEATS[id];if(f[3]!==k||META.ach[id]||!f[4](v))continue;META.ach[id]=1;META.sparks+=f[2];got=true;if(RUN)(RUN.feats=RUN.feats||[]).push(id);toast(`<img class="ico" src="${icon('medal')}" alt=""><span><b>${f[0]}</b>${f[1]}</span>${spark1('+'+f[2])}`)}
 if(got||k==='won')store.set('meta',META)};
let toastT=0;const toastL=[];
function toast(h){toastL.push(h);if(toastL.length===1)nextToast()}
function nextToast(){const e=$('toast');clearTimeout(toastT);if(!toastL.length){e.hidden=true;return}e.innerHTML=toastL[0];e.hidden=false;if(ac)SFX.gold();toastT=setTimeout(()=>{toastL.shift();nextToast()},3400)}

/* ---------- Mirrors: 4 shards make one, and one shows a random skin you do not have yet. A shard for each boss, two in hard mode ----------
   A new hero brings a skin, so the pool grows with them */
const SHARDS=4,skinless=()=>ALL.filter(i=>!hasSkin(i)),mirrors=()=>META.mir.n||0,shards=()=>META.mir.sh||0;
/* 30 sparks, and 5 more for each one bought */
const mirCost=()=>30+5*(META.mir.b||0),mirLeft=()=>skinless().length-mirrors();
function bossShard(){RUN.tixGot=0;if(RUN.skip)return;if(mirLeft()>0){const n=RUN.tixGot=RUN.hard?2:1,m=META.mir;m.sh=shards()+n;if(m.sh>=SHARDS){m.sh-=SHARDS;m.n=mirrors()+1;RUN.tixGot=-n}}else earn(10);store.set('meta',META)}
function buyMirror(){const c=mirCost();if(META.sparks<c||mirLeft()<1)return false;const m=META.mir;META.sparks-=c;m.b=(m.b||0)+1;m.n=mirrors()+1;store.set('meta',META);return true}
/* returns whose skin it was. It is worn at once, and saved before anything is shown */
function useMirror(){const l=skinless();if(!mirrors()||!l.length)return null;const i=any(l);META.mir.n--;META.skins[i]=1;wearSkin(i,1);return i}

/* ---------- the window for all of it ---------- */
let ktab='keep',knote='',seen1=null;
const spark1=n=>`<span class="coins"><img class="ico" src="${icon('spark')}" alt="sparks">${n}</span>`,mir1=(n,k='looking')=>`<span class="coins"><img class="ico" src="${icon(k)}" alt="${k==='looking'?'Mirrors':'Mirror Shards'}">${n}</span>`;
const feats=()=>Object.keys(META.ach).filter(k=>FEATS[k]).length;
const hires=()=>Object.keys(HIRE).filter(i=>canHire(i)&&META.sparks>=HIRE[i][0]).length;
function drawKeep(){const T=[['keep','Keepsakes',0],['folk','Heroes',hires()],['mir','Mirrors',mirrors()],['ach','Achievements',0]];
 $('kb').innerHTML=`<div class="row ktabs">${T.map(([k,n,c])=>`<button data-ktab="${k}" aria-pressed="${ktab===k}">${n}${c?' '+c:''}</button>`).join('')}<button id="kx">Close</button></div>`
 +(META.back?`<p role="status" class="knote">Tickets and bonds are gone. You got ${META.back} sparks back for yours.</p>`:'')+{keep:keepTab,folk:folkTab,mir:mirTab,ach:achTab}[ktab]()}
const keepTab=()=>`<div class="khead"><h2>Keepsakes</h2>${spark1(META.sparks)}</div><p>Things you carry out, whatever happens. Every run pays sparks, win or lose. New levels pay the most, and hard mode pays double.</p><div class="klist">${Object.keys(KEEPS).map(k=>{const[n,t,p,ic]=KEEPS[k],l=kept(k),c=keepCost(k);return`<button class="up${c?'':' full'}" data-keep="${k}" ${c&&META.sparks>=c?'':'disabled'}><img class="ico" src="${icon(ic)}" alt=""><span><b class="h3">${n}${p.length>1&&l?' '+WORDS[l]:''}</b>${t(c?l+1:l)}</span><em>${c?spark1(c):'Yours'}</em></button>`}).join('')}</div><p><small>Hard mode ignores ${SOFT.map(k=>KEEPS[k][0]).join(', ').replace(/, ([^,]*)$/,' and $1')}.</small></p>`;
function folkTab(){return`<div class="khead"><h2>Heroes</h2>${spark1(META.sparks)}</div>${knote?`<p role="status" class="knote">${knote}</p>`:''}<p>Whoever is at the fire can start a run with you, and can turn up in one.</p><div class="folk">${ALL.map(i=>{const k=META.known[i],h=HIRE[i],can=canHire(i),far=!k&&MEET[i]&&!can;
 return`<div class="${far?'far':''}" style="--c:${DEF[i].col}"><img class="ico" src="${shot1(i,GEN[i])}" alt=""><span><b class="h3">${far?'Not met yet':DEF[i].name}</b>${k||can||!MEET[i]?`<small>${ROLE[i][0]}. ${ROLE[i][1]}</small>`:`<small>${MEET[i]}${h&&h[2]&&h[2]()?` ${h[2]()}.`:''}${h?` Then ${h[0]} sparks.`:''}</small>`}${can?`<button data-hire="${i}" ${META.sparks>=h[0]?'':'disabled'}>Invite ${spark1(h[0])}</button>`:k?'<small class="ok">At the fire</small>':!MEET[i]?'<small>Turns up in a run.</small>':''}</span></div>`}).join('')}</div>`}
function mirTab(){const l=skinless().length,n=mirrors(),c=mirCost(),i=seen1;
 return`<div class="khead"><h2>Mirrors</h2>${mir1(n)}${mir1(shards()+' of '+SHARDS,'shard')}${spark1(META.sparks)}</div>`
 +(i?`<div class="glass" style="--c:${DEF[i].col}" role="status"><img class="ico" src="${lookAs(true,()=>shot1(i))}" alt=""><span><b class="h3">${SKN[i]}</b>A new look for ${DEF[i].name}. ${META.known[i]?'They are wearing it now.':'It waits for them until you meet.'}</span></div>`:'')
 +`<p>A Mirror shows one random skin, never one you have. Skins only change how a hero looks. Every boss leaves a shard, two in hard mode, and ${SHARDS} shards make a Mirror.${l?'':' You have every skin there is for now, so bosses pay 10 sparks instead.'}</p><div class="row tbtn"><button class="go" data-look ${n&&l?'':'disabled'}>Look into a Mirror</button><button data-mbuy ${META.sparks>=c&&mirLeft()>0?'':'disabled'}>Buy one ${spark1(c)}</button></div>`
 +`<h3>Skins, ${ALL.length-l} of ${ALL.length}</h3><div class="folk">${ALL.map(i=>{const h=hasSkin(i),far=!META.known[i]&&MEET[i];return`<div class="${h?'':'far'}" style="--c:${DEF[i].col}"><img class="ico" src="${lookAs(true,()=>shot1(i,GEN[i]))}" alt=""><span><b class="h3">${h?SKN[i]:'Not found yet'}</b><small>${h||!far?DEF[i].name:'Someone you have not met'}</small>${h?`<button data-wear="${i}" aria-pressed="${worn(i)}">${worn(i)?'Wearing it':'Wear it'}</button>`:''}</span></div>`}).join('')}</div>`}
function achTab(){const arms=ALL.filter(i=>META.known[i]&&!META.known[i][SIG[i]]);
 return`<div class="khead"><h2>Achievements</h2><span class="coins">${feats()} of ${Object.keys(FEATS).length}</span></div><div class="alist">${Object.keys(FEATS).map(k=>{const f=FEATS[k],y=META.ach[k];return`<div class="${y?'got':''}"><img class="ico" src="${icon('medal')}" alt=""><span><b class="h3">${f[0]}</b>${f[1]}${f[5]&&!y?` <small>${Math.min(f[6],META.tot[f[5]]||0)} of ${f[6]}</small>`:''}</span>${y?'<em>Done</em>':spark1(f[2])}</div>`}).join('')}</div>`
 +(arms.length?`<h3>Signature weapons to earn</h3><ul>${arms.map(i=>`<li><b>${DEF[i].W[SIG[i]].n}</b>, for ${DEF[i].name}. ${DEED[i][0]}</li>`).join('')}</ul>`:'')}
function openKeep(t='keep'){if(needSlot())return;ktab=t;knote='';seen1=null;drawKeep();$('kdlg').showModal();$('kdlg').scrollTop=0}
$('kdlg').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset,redo=()=>keep($('kdlg'),drawKeep);if(b.id==='kx')return $('kdlg').close();
 if(d.ktab){ktab=d.ktab;knote='';seen1=null;redo();$('kdlg').scrollTop=0}
 else if(d.keep){if(buyKeep(d.keep)){audio();SFX.gold();redo()}}
 else if(d.hire){if(hire(d.hire)){audio();SFX.gold();knote=`${DEF[d.hire].name} is at the fire now. Start a run with them, or meet them on the way.`;redo()}}
 else if('look'in d){const i=useMirror();if(i){audio();SFX.chest();seen1=i;redo();$('kdlg').scrollTop=0}}
 else if('mbuy'in d){if(buyMirror()){audio();SFX.coin();redo()}}
 else if(d.wear){wearSkin(d.wear,!worn(d.wear));redo()}};
$('kdlg').addEventListener('close',()=>{if(META.back){delete META.back;store.set('meta',META)}if(!$('start').hidden)paintStart();if(mode==='title')titleMenu()});
