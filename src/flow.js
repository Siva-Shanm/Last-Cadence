/* ---------- title, loading, flow ---------- */
const CARD={vesper:['The duelist who counts the beats','She lost her name to the bell. She means to cut it back out.'],bastion:['The wall that hits back','He built the belfry. He would like a word with what moved in.'],hex:['The one who is always early','Time runs a little ahead of Hex. The trick is bringing friends.'],tallow:['The keeper of small fires','Nothing is lost while it is still warm. Tallow has checked.']},
 TIPS=['A white flash can be parried. A red one can only be dodged.','Parry every hit of a combo and the target strikes back.','Hold your ultimates for Falter. The Bellwarden takes nearly double while it lasts.','Enemies that hit a shield lose Cadence too.','Final Peal is cancelled if the Bellwarden Falters while it charges.','A gold flash wants a parry. Dodging it still hurts.','Three parries in a row drain twice the Cadence. Getting hit resets the streak.','A Drowned Ringer shields whoever stands beside it until it Falters.','Cantors give their friends extra hits. Kill them first.','Parry a whole combo for a skill point and a counter.','Quicken can only pull each ally forward once between Hex\'s turns.'];
let loadWho='vesper',loading=true;const lspr=new Spr(130,100);
function card(i){loadWho=i;$('load').style.setProperty('--c',DEF[i].col);$('l1').textContent=DEF[i].name;$('l2').textContent=CARD[i][0];$('l3').textContent=CARD[i][1];$('l4').innerHTML='<b>Tip</b> '+TIPS[Math.random()*TIPS.length|0]}
const prog=(v,s)=>{$('lp').style.width=v+'%';$('lb').style.left=v+'%';$('lq').textContent=Math.round(v)+'%';if(s)$('ls').textContent=s};
function portrait(s,cv,i,name,T,X,Y){s.clear();HERO[i](s,POSE[i][name],T);s.done();const g=cv.getContext('2d');g.clearRect(0,0,cv.width,cv.height);g.drawImage(s.c,-X,-Y)}
const real=ms=>new Promise(r=>setTimeout(r,ms));
function audio(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}}
let practiceGear={...gear},practiceTeam=(t=>Array.isArray(t)&&t.length===3&&t.every(i=>ALL.includes(i))?t:['vesper','bastion','hex'])(store.get('team'));
/* the long loading card only shows on the way in; between levels a quick curtain is enough */
async function enter(go,label='Waking the Bellwarden'){if(loading||G.on)return;loading=true;audio();SFX.bell();document.activeElement.blur();const ids=ALL.filter(i=>i!==loadWho&&(i!=='tallow'||META.known.tallow));card(any(ids));prog(0,'Climbing the belfry');$('load').classList.remove('out');await real(480);
 $('menu').hidden=true;$('over').hidden=true;
 if(go!=='camp'){mode='battle';reset();document.body.classList.remove('title','camping');size();ui()}
 for(let k=1;k<=50;k++){prog(100*EZ.io(k/50),k>35?label:k>16?'Winding the chains':null);await real(fast?1:32)}
 $('load').classList.add('out');loading=false;if(go==='camp')showCamp();else go()}
let fast=false;
async function curtain(go){if(loading)return;loading=true;$('veil').className='on';await real(fast?10:300);loading=false;go();await real(fast?1:120);$('veil').className=''}
function syncPractice(){if(practice){practiceGear={...gear};practiceTeam=[...IDS]}}
function startPractice(){practice=true;RUN=null;IDS=[...practiceTeam];Object.assign(gear,practiceGear);enter(()=>{onEnd=null;diff={hp:1,atk:1};const p=fight(BELL);build();return p})}
function startRun(){if(RUN.phase==='camp'){useRun();return enter('camp','Lighting the shop')}useRun();enter(()=>toLevel(),RUN.lvl===LEVELS?'Waking the Bellwarden':'Counting the stairs')}
function toLevel(){mode='battle';document.body.classList.remove('title','camping');$('camp').hidden=true;$('over').hidden=true;size();runFight();$('lvl').innerHTML=`<img class="ico" src="${icon('m:'+kindOf(RUN.lvl))}" alt="">${RUN.lvl}/${LEVELS}${RUN.hard?' · Hard':''}`}
build0=()=>{build();ui()};
let goFn=null;
function endScreen(won){const l=RUN.log,lv=RUN.lvl;$('ot').textContent=won?'The bell is silent':'The bell tolls on';$('op').textContent=(won?'The Drowned Belfry is quiet for the first time in years. ':`The climb ended on level ${lv} of ${LEVELS}. `)+`${l.turns} turns, ${l.parry} parries, ${l.dodge} dodges, ${l.perfect} perfect combos.`;
 $('oq').textContent=META.runs===1?'From now on you choose who starts, from everyone and everything you have found, within a budget.':won?'Try hard mode, or a pair you have not used yet.':'Kill the Cantor first, and save an ultimate for the elites.';$('go').textContent='New run';goFn=()=>{toTitle();openStart()};$('over').hidden=false;RUN=null}
function toTitle(){mode='title';practice=true;onEnd=null;diff={hp:1,atk:1};IDS=[...practiceTeam];Object.assign(gear,practiceGear);reset();document.body.classList.add('title');document.body.classList.remove('camping');$('camp').hidden=true;$('start').hidden=true;$('menu').hidden=false;$('over').hidden=true;$('any').hidden=true;$('opts').hidden=false;$('lvl').textContent='';titleMenu();size();build();ui()}
function titleMenu(){const r=store.get('run');RUN=r&&r.v===1&&r.lvl>=1&&r.lvl<=LEVELS?r:null;$('mr').hidden=!RUN;if(RUN)$('mr').textContent=`Continue, level ${RUN.lvl}`;$('mb').textContent=RUN?'New run':'Enter the belfry'}
function openStart(){if(!META.runs){newRun();return startRun()}draft={sel:[],hard:false};for(const i of knows().slice(0,2))draft.sel.push([i,META.known[i][0]?0:1]);$('menu').hidden=true;$('start').hidden=false;paintStart()}
function leave(){if(loading||react.on)return;if(practice)practiceGear={...gear};G.on=false;toTitle()}
function wake(){if(loading||$('any').hidden)return;audio();SFX.bell();$('any').hidden=true;$('opts').hidden=false;titleMenu();($('mr').hidden?$('mb'):$('mr')).focus()}
const snd=()=>{mute=!mute;for(const b of['snd','ms'])$(b).textContent=mute?'Sound off':'Sound on'};
$('any').onclick=wake;$('menu').addEventListener('click',e=>{if(!e.target.closest('button'))wake()});$('mb').onclick=openStart;$('mr').onclick=startRun;$('mp').onclick=startPractice;$('go').onclick=()=>{const f=goFn;goFn=null;f?f():startPractice()};$('quit').onclick=leave;$('foes').onpointerdown=null;$('mc').onclick=$('chr').onclick=openWin;$('gt').onclick=toTitle;$('ms').onclick=$('snd').onclick=snd;$('mh').onclick=()=>$('help').showModal();$('hx').onclick=()=>$('help').close();
addEventListener('keydown',e=>{if(e.repeat||$('dlg').open||$('help').open||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase();
 if(mode==='title'){if(!$('any').hidden){e.preventDefault();return wake()}if(!$('start').hidden)return;const o=[...$('opts').children].filter(b=>!b.hidden),n=o.indexOf(document.activeElement);if(k==='arrowdown')o[(n+1)%o.length].focus();if(k==='arrowup')o[(n-1+o.length)%o.length].focus();return}
 if(mode==='camp'){if(k==='c')openWin();return}
 if(react.on){if(k===' '){e.preventDefault();return press('parry')}if(k==='d')return press('dodge')}else if(k===' '&&G.on)e.preventDefault();
 if(!react.on&&(k==='arrowleft'||k==='arrowright')){e.preventDefault();cycle(k==='arrowleft'?-1:1)}
 if(k==='1'||k==='2'||k==='3'){if(sel){const o=allies(G.active)[k-1];if(o)act('skill',o)}else if(k!=='3')act(k==='1'?'basic':'skill')}
 else if(k==='escape'&&sel){sel=false;ui()}else if(k==='q'||k==='w'||k==='e'){const i=IDS['qwe'.indexOf(k)];if(i)ult(i)}else if(k==='c')openWin()});
let last=performance.now(),auto=true;
function frame(t){if(auto){const raw=t-last,d=Math.min(.05,raw/1000);last=t;if(raw<400&&!document.hidden){seen++;if(raw>26)slowF++;if(seen===90){if(slowF>45&&qual>.2){qual*=.5;size()}seen=slowF=0}}if(mode==='camp')campFrame(t/1000);else{if(mode!=='title')step(d);render(d);if(mode!=='title')live()}
  if(loading)portrait(lspr,$('lc'),loadWho,loadWho==='bastion'?'guard':'wind',t/1000,12,20);if($('dlg').open)portrait(pspr,$('dcv'),who,'idle',t/1000,0,0)}requestAnimationFrame(frame)}
(async()=>{IDS=[...practiceTeam];reset();faces();build();ui();prog(15,'Lighting the lamps');portrait(lspr,$('lc'),'vesper','wind',0,12,20);await real(60);
 try{await Promise.race([Promise.all([document.fonts.load('40px "Jacquard 24"'),document.fonts.load('20px "Jersey 20"')]),real(3000)])}catch(e){}prog(40,'Raising the ruins');await real(60);
 GLX=initGL();prog(70,'Casting the bell');await real(60);size();render();prog(92,'Flooding the nave');requestAnimationFrame(frame);new ResizeObserver(size).observe($('stage'));addEventListener('resize',size);await real(900);prog(100,'Ready');await real(350);loading=false;$('load').classList.add('out')})();
