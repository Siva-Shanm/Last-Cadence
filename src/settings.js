/* ---------- settings: opened from the title, or in a fight, where the same window can also restart or leave ---------- */
const CHOICE={shake:['Screen shake',[[1,'On'],[0,'Off']]],soft:['Flashes',[[0,'Full'],[1,'Softer']],'The parry and dodge signals stay just as clear.'],quality:['Picture quality',[['auto','Auto'],['high','High'],['low','Low']],'Auto lowers it if the game runs slowly.'],
 bg:['Title picture',[['auto','Auto'],['road','The Road Out'],['fire','The Last Fire']],'Auto starts on the road, and moves to the fire once you have finished a run.'],speed:['Attack speed',[[1,'Normal'],[1.5,'Fast'],[2,'Faster']],'Only for your own moves and the pauses. Parry and dodge timing never changes.']};
const KEYS=[['WASD or arrows','Move round menus, pick a target or an ally'],['Q','Basic attack, or step back'],['E','Skill, and again to confirm an ally'],['1, 2, 3','Ultimates'],['Space','Parry'],['F','Dodge'],['I','Enemy info'],['C','Characters'],['Escape','Step back, or this window']];
let sureR=false;
const seg=k=>{const[n,l,t]=CHOICE[k];return`<div class="opt"><span><b>${n}</b>${t?`<small>${t}</small>`:''}</span><div class="seg" role="group" aria-label="${n}">${l.map(([v,m])=>`<button data-set="${k}" data-v="${v}" aria-pressed="${SET[k]===v}">${m}</button>`).join('')}</div></div>`};
function drawSet(){const f=mode==='battle'&&G.on,n=triesLeft();
 $('set').innerHTML=`<div class="row"><h2>${f?'Paused':'Settings'}</h2><button id="setx">${f?'Back to the fight':'Close'}</button></div>`
 +(f?`<div class="row sfight"><button id="again" ${RUN&&n<1?'disabled':''}>${RUN?n<1?'No restarts left':sureR?`Sure? Start this fight over`:`Restart this fight <small>${n} left</small>`:'Start over'}</button><button id="quit">Leave to the title</button></div>${RUN?`<p><small>${RUN.teach&&RUN.lvl<4?'Your run is saved. While you are still learning, a fight you leave starts again.':'Your run is saved. A fight you leave goes on from the same turn.'}</small></p>`:''}`:'')
 +`<h3>Sound</h3><div class="opt"><label for="vol"><b>Volume</b></label><div class="seg"><input id="vol" type="range" min="0" max="1" step="0.05" value="${SET.vol}"><button data-mute aria-pressed="${mute}">${mute?'Muted':'Mute'}</button></div></div>
 <h3>Video</h3>${seg('quality')}${seg('shake')}${seg('soft')}${document.fullscreenEnabled?`<div class="opt"><span><b>Full screen</b></span><div class="seg"><button data-full aria-pressed="${!!document.fullscreenElement}">${document.fullscreenElement?'On':'Off'}</button></div></div>`:''}
 <h3>Game</h3>${seg('speed')}${seg('bg')}
 ${drawTools()}
 <h3>Controls</h3><dl class="keys">${KEYS.map(([k,t])=>`<dt>${k.replace(/[^, ]+/g,w=>['or'].includes(w)?w:w==='arrows'?w:`<kbd>${w}</kbd>`)}</dt><dd>${t}</dd>`).join('')}</dl>`}
const saveSet=()=>{LS.set('settings',SET);if(ac)out()};
function openSet(){if(loading||$('set').open)return;if(react.on){say('Finish defending first',.8);return}sureR=false;drawSet();paused=true;$('set').showModal();$('set').scrollTop=0;if(byKey)focusOn($('setx'));else $('setx').focus({focusVisible:false})}
$('set').addEventListener('input',e=>{if(e.target.id!=='vol')return;SET.vol=+e.target.value;mute=false;saveSet();const b=$('set').querySelector('[data-mute]');b.textContent='Mute';b.setAttribute('aria-pressed',false)});
$('set').addEventListener('change',e=>{if(e.target.id==='vol'){audio();SFX.coin()}});
$('set').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset,redo=()=>keep($('set'),drawSet);
 if(b.id==='setx')return $('set').close();
 if(b.id==='quit'){$('set').close();return leave()}
 if(b.id==='again'){if(!RUN){const w=G.boss.id;$('set').close();G.on=false;return startPractice(0,w)}if(!sureR){sureR=true;return redo()}$('set').close();return restart()}
 if(d.set){const v=CHOICE[d.set][1].find(o=>String(o[0])===d.v)[0];SET[d.set]=v;saveSet();if(d.set==='quality'){qual=1;size()}return redo()}
 if(toolClick(d))return redo();
 if('mute'in d){mute=!mute;redo()}
 if('full'in d){const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();p.then(redo,()=>{})}};
$('set').addEventListener('close',()=>{paused=false;sureR=false;sureU=false;if(mode==='title'){titleMenu();if(!$('start').hidden)paintStart()}});
