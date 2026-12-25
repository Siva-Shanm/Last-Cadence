/* ---------- title, loading, flow ---------- */
const CARD={vesper:['The duelist who counts the beats','Her last duel never got its ending. She is still looking for it.'],bastion:['The wall that hits back','He held the door until there was no door. Then he kept holding.'],hex:['The one who is always early','Time runs a little ahead of Hex. The trick is bringing friends.'],tallow:['The keeper of small fires','Nothing is lost while it is still warm. Tallow has checked.'],fathom:['The hunter with a borrowed shadow','The crow drowned years ago. It still comes when Fathom whistles.'],ode:['The voice that walked out of the choir','The Precentor wanted one more hymn. Ode had other songs.'],vigil:['The one who kept the lamps lit','The last hour is still going. Vigil has been awake for all of it.'],maul:['The one who pays up front','Every fight costs something. Maul would rather pay it all at once.']},
 TIPS=['White circle: parry or dodge. Red triangle: dodge only.','The ring closing on your hero lands exactly when the hit does.','Parry every hit of a combo and the target strikes back.','Hold your ultimates for Falter. The Bellwarden takes nearly double while it lasts.','Enemies that hit a shield lose Cadence too.','Final Peal is cancelled if the Bellwarden Falters while it charges.','A gold diamond wants a parry. Dodging it still hurts.','Three parries in a row drain twice the Cadence. Getting hit resets the streak.','A Drowned Ringer shields whoever stands beside it until it Falters.','Cantors give their friends extra hits. Kill them first.','Parry a whole combo for a skill point and a counter.','An arrow up over an enemy means you are strong against it. An arrow down means you are weak.','The first new stock in every shop is free.','Elements change the damage you deal, never the damage you take.','Quicken can only pull each ally forward once between Hex\'s turns.','The crow flies whenever anyone spends a skill point.','Pair upgrades only turn up while both heroes are on the team.','Ode\'s song grows when you defend well. It loses notes when somebody gets hit.','With Vigil on the team you can hold 8 skill points.','Maul can take his charges back until he attacks.','Point at a move to see what it does to the turn order.','A queued ultimate shows up in the turn order, right where it will go off.'];
let loadWho='vesper',loading=true;const lspr=new Spr(130,100);
function card(i){loadWho=i;$('load').style.setProperty('--c',DEF[i].col);$('l1').textContent=DEF[i].name;$('l2').textContent=CARD[i][0];$('l3').textContent=CARD[i][1];$('l4').innerHTML='<b>Tip</b> '+TIPS[Math.random()*TIPS.length|0]}
const prog=(v,s)=>{$('lp').style.width=v+'%';$('lb').style.left=v+'%';$('lq').textContent=Math.round(v)+'%';if(s)$('ls').textContent=s};
function portrait(s,cv,i,name,T,X,Y){s.clear();HERO[i](s,POSE[i][name],T);s.done();const g=cv.getContext('2d');g.clearRect(0,0,cv.width,cv.height);g.drawImage(s.c,-X,-Y)}
const real=ms=>new Promise(r=>setTimeout(r,ms));
function audio(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}}
let practiceGear={...gear},practiceTeam=(t=>Array.isArray(t)&&t.length===3&&t.every(i=>ALL.includes(i))?t:['vesper','bastion','hex'])(store.get('team'));
/* the long loading card only shows on the way in; between levels a quick curtain is enough */
async function enter(go,label='Waking the Bellwarden'){if(loading||G.on)return;loading=true;audio();SFX.bell();document.activeElement.blur();const ids=ALL.filter(i=>i!==loadWho&&(ALL.indexOf(i)<3||META.known[i]));card(any(ids));prog(0,'Starting the climb');$('load').classList.remove('out');await real(480);
 $('menu').hidden=true;$('over').hidden=true;
 if(go!=='camp'&&go!=='tale'){mode='battle';reset();document.body.classList.remove('title','camping');size();ui()}
 for(let k=1;k<=50;k++){prog(100*EZ.io(k/50),k>35?label:k>16?'Opening the doors':null);await real(fast?1:32)}
 $('load').classList.add('out');loading=false;if(go==='camp')showCamp();else if(go==='tale')showTale();else go()}
let fast=false;
async function curtain(go){if(loading)return;loading=true;$('veil').className='on';await real(fast?10:300);loading=false;go();await real(fast?1:120);$('veil').className=''}
function syncPractice(){if(practice){practiceGear={...gear};practiceTeam=[...IDS]}}
function startPractice(){practice=true;RUN=null;IDS=[...practiceTeam];Object.assign(gear,practiceGear);enter(()=>{onEnd=null;diff={hp:1,atk:1};const p=fight(BELL);build();return p})}
function startRun(){if(RUN.phase==='tale'||RUN.phase==='prize'){useRun();return enter('tale',RUN.phase==='tale'?'Finding the landing':'Looking through what is left')}if(RUN.phase==='camp'){useRun();return enter('camp','Lighting the shop')}useRun();enter(()=>toLevel(),RUN.lvl===LEVELS?'Waking the Bellwarden':'Counting the stairs')}
function toLevel(){mode='battle';document.body.classList.remove('title','camping');$('camp').hidden=$('tale').hidden=true;$('over').hidden=true;size();runFight();$('lvl').innerHTML=`<img class="ico" src="${icon('m:'+kindOf(RUN.lvl))}" alt="">${RUN.lvl}/${LEVELS}${RUN.hard?' · Hard':''}`}
build0=()=>{build();ui()};
let goFn=null;
function endScreen(won){const l=RUN.log,lv=RUN.lvl;$('ot').textContent=won?'The hour moves on':'The evening goes on';$('op').textContent=(won?'The Drowned Belfry is quiet for the first time in years. ':`The climb ended on level ${lv} of ${LEVELS}. `)+`${l.turns} turns, ${l.parry} parries, ${l.dodge} dodges, ${l.perfect} perfect combos.`;
 $('oq').textContent=META.runs===1?'From now on you choose who starts, from everyone and everything you have found, within a budget.':won?'Try hard mode, or a pair you have not used yet.':'Kill the Cantor first, and save an ultimate for the elites.';{const f=RUN.fresh||[];$('ou').hidden=!f.length;$('ou').innerHTML=f.length?`<span>New upgrades to find:</span>`+f.map(u=>`<span class="st" title="${gift(u).d}"><img class="ico" src="${icon(u)}" alt="">${gift(u).n}</span>`).join(''):''}$('go').textContent='New run';goFn=()=>{toTitle();openStart()};$('over').hidden=false;RUN=null}
function toTitle(){mode='title';practice=true;onEnd=null;diff={hp:1,atk:1};IDS=[...practiceTeam];Object.assign(gear,practiceGear);reset();document.body.classList.add('title');document.body.classList.remove('camping');$('camp').hidden=$('tale').hidden=true;$('start').hidden=true;$('menu').hidden=false;$('over').hidden=true;$('any').hidden=true;$('opts').hidden=false;$('lvl').textContent='';titleMenu();size();build();ui();seeAgain()}
function titleMenu(){const r=store.get('run');RUN=r&&r.v===1&&r.lvl>=1&&r.lvl<=LEVELS?r:null;$('mr').hidden=!RUN;if(RUN)$('mr').textContent=RUN.phase==='prize'?'Collect your reward':`Continue, level ${RUN.lvl}`;$('mb').textContent=RUN?'New run':'Start a run'}
function openStart(){if(needSlot())return;if(RUN&&RUN.phase==='prize')return startRun();if(META.wins&&!META.known.ode)learn('ode',0);if(!META.runs){newRun();return startRun()}draft={sel:[],hard:false,relic:null};for(const i of knows().slice(0,2))draft.sel.push([i,META.known[i][0]?0:1]);$('menu').hidden=true;$('start').hidden=false;paintStart()}
/* logged in but no slot chosen: ask first, so nothing lands in the guest save */
const needSlot=()=>{if(auth&&!slotNow()){openAcct();return true}};
function leave(){if(loading||react.on)return;if(practice)practiceGear={...gear};G.on=false;toTitle()}
function wake(){if(loading||$('any').hidden)return;audio();SFX.bell();$('any').hidden=true;$('opts').hidden=false;titleMenu();($('mr').hidden?$('mb'):$('mr')).focus();seeAgain()}
const snd=()=>{mute=!mute;for(const b of['snd','ms'])$(b).textContent=mute?'Sound off':'Sound on'};
$('any').onclick=wake;$('menu').addEventListener('click',e=>{if(!e.target.closest('button'))wake()});$('mb').onclick=openStart;$('mr').onclick=startRun;$('mp').onclick=startPractice;$('go').onclick=()=>{const f=goFn;goFn=null;f?f():startPractice()};$('quit').onclick=leave;$('inf').onclick=openFoes;$('foes').onpointerdown=null;$('mc').onclick=$('chr').onclick=openWin;$('gt').onclick=toTitle;$('ms').onclick=$('snd').onclick=snd;$('mh').onclick=()=>{$('hw').innerHTML=wheel();helpLessons();$('help').showModal()};$('hl').onclick=()=>{if(META.teach)delete META.teach;else META.teach=1;store.set('meta',META);helpLessons()};$('hx').onclick=()=>$('help').close();
/* Digits go by position, so they work with any layout or a held Shift. Nothing here may use WASD except moving round. */
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const k=/^(Digit|Numpad)\d$/.test(e.code)?e.code.slice(-1):e.key.toLowerCase(),dir=DIR[k],box=document.querySelector('dialog[open]');
 if(loading)return;
 if(box){if(e.target.tagName==='INPUT'&&k!=='arrowup'&&k!=='arrowdown')return;if(dir){e.preventDefault();nav(box,dir)}else if(!e.repeat&&(box.id==='foe'&&k==='i'||box.id==='dlg'&&k==='c'))box.close();return}
 if(mode==='title'&&!$('any').hidden){if(!e.repeat){e.preventDefault();wake()}return}
 if(mode!=='battle'||!$('over').hidden){const r=navRoot();if(dir&&r){e.preventDefault();nav(r,dir)}else if(k==='c'&&mode==='camp'&&!e.repeat)openWin();return}
 if(nextFn){if(k==='enter'||k===' '){e.preventDefault();if(!e.repeat)coachNext()}return}
 if(!G.on)return;if(k===' '||dir)e.preventDefault();if(e.repeat)return;
 if(react.on){if(k===' ')press('parry');else if(k==='f')press('dodge');return}
 if(dir){const d=dir[0]+dir[1];if(sel)moveSel(d);else cycle(d)}
 else if(k==='q'){if(sel){sel=false;ui()}else act('basic')}
 else if(k==='e'){if(sel){const a=allies(G.active)[selI];if(a)act('skill',a)}else act('skill')}
 else if(k==='escape'){if(sel){sel=false;ui()}else undoCharge()}
 else if(k>='1'&&k<='4'){const i=IDS[k-1];if(i)ult(i)}
 else if(k==='c')openWin();else if(k==='i')openFoes()});
const helpLessons=()=>{$('hl').textContent=META.teach||!META.runs&&!META.noTeach?'Lessons: on for your next new run':'Play the lessons again';$('hl').disabled=!META.runs&&!META.noTeach};
let last=performance.now(),auto=true;
function frame(t){if(auto){const raw=t-last,d=Math.min(.05,raw/1000);last=t;if(raw<400&&!document.hidden){seen++;if(raw>26)slowF++;if(seen===90){if(slowF>45&&qual>.2){qual*=.5;size()}seen=slowF=0}}if(mode==='camp')campFrame(t/1000);else if(mode==='tale')taleFrame(t/1000);else{if(mode!=='title')step(d);render(d);if(mode!=='title')live()}
  if(loading)portrait(lspr,$('lc'),loadWho,loadWho==='bastion'?'guard':'wind',t/1000,12,20);if($('dlg').open)portrait(pspr,$('dcv'),who,'idle',t/1000,0,0);if($('foe').open)foePortrait(t/1000)}requestAnimationFrame(frame)}
(async()=>{IDS=[...practiceTeam];reset();faces();build();ui();prog(15,'Lighting the lamps');portrait(lspr,$('lc'),'vesper','wind',0,12,20);await real(60);
 try{await Promise.race([Promise.all([document.fonts.load('40px "Jacquard 24"'),document.fonts.load('20px "Jersey 20"')]),real(3000)])}catch(e){}prog(40,'Raising the ruins');await real(60);
 GLX=initGL();prog(70,'Setting the sun');await real(60);size();render();prog(92,'Stopping the clocks');requestAnimationFrame(frame);new ResizeObserver(size).observe($('stage'));addEventListener('resize',size);await real(900);prog(100,'Ready');await real(350);loading=false;$('load').classList.add('out');bootCloud()})();
