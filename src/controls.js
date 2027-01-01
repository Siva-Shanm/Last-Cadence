/* ---------- controls: every key and every controller button ----------
   Arrows and WASD only ever move, on purpose, and cannot be given to anything else. Escape always steps back too, so nobody can lock themselves out. Enter always confirms in menus.
   [name, key, controller button, where it counts: d defending, t your turn and the rest of a fight, m menus]. Two controls may share a key only if one is d and the other m */
const ACTS={basic:['Basic attack','q',2,'t'],skill:['Skill','e',3,'t'],ult1:['Ultimate, first hero','1',4,'t'],ult2:['Ultimate, second hero','2',5,'t'],ult3:['Ultimate, third hero','3',7,'t'],
 parry:['Parry',' ',0,'d'],dodge:['Dodge','f',1,'d'],info:['Enemy info','i',6,'t'],chars:['Characters','c',8,'t'],menu:['Menu','m',9,'t'],
 confirm:['Confirm','enter',0,'m'],back:['Step back','escape',1,'m'],
 pace:['Attack speed',null,null,'t'],mute:['Mute',null,null,'t'],full:['Full screen',null,null,'t'],stock:['New stock, in a shop',null,null,'t'],climb:['Climb on, in a shop',null,null,'t']};
const STUCK=['shift','control','alt','altgraph','meta','tab','capslock','escape','contextmenu','dead','process','unidentified'];
/* SET.keys holds only what was changed: k for keys, p for the controller */
const bound=(a,pad)=>{const m=SET.keys&&SET.keys[pad?'p':'k'];return m&&a in m?m[a]:ACTS[a][pad?2:1]};
const actsOf=(k,pad)=>Object.keys(ACTS).filter(a=>bound(a,pad)===k&&k!==null);
const share=(a,b)=>[ACTS[a][3],ACTS[b][3]].sort().join('')==='dm';
const keyId=e=>/^(Digit|Numpad)\d$/.test(e.code)?e.code.slice(-1):(e.key||'').toLowerCase();
const KEYNAME={' ':'Space',escape:'Esc',enter:'Enter',backspace:'Backspace',delete:'Delete',insert:'Insert',home:'Home',end:'End',pageup:'Page Up',pagedown:'Page Down'};
const PADNAME={xbox:['A','B','X','Y','LB','RB','LT','RT','View','Menu','L3','R3'],ps:['\u2715','\u25CB','\u25A1','\u25B3','L1','R1','L2','R2','Share','Options','L3','R3'],nin:['B','A','Y','X','L','R','ZL','ZR','\u2212','+','L3','R3']};
let byPad=false,padKind='xbox',binding=null,bindNote='';
const nameOf=(k,pad)=>k===null||k===undefined?'None':pad?PADNAME[padKind][k]||'Button '+(k+1):KEYNAME[k]||(k.length===1?k.toUpperCase():k[0].toUpperCase()+k.slice(1));
/* what to press for this, on whatever was used last. Nothing bound on the controller falls back to the key */
const keyName=a=>{const p=byPad&&bound(a,1)!==null;return nameOf(bound(a,p),p)};
/* text in the page that names a key */
const labelKeys=()=>{for(const e of document.querySelectorAll('[data-key]'))e.textContent=keyName(e.dataset.key);$('any').textContent=byPad?'Press any button':'Press any key'};
function usedPad(v){if(byPad===v)return;byPad=v;labelKeys();uim='';if(mode==='battle'&&G.on)ui()}

/* ---------- giving something another key ---------- */
/* false if it cannot be done; bindNote says what happened either way */
function bind(a,k,pad){const m=pad?'p':'k',old=bound(a,pad),set=(x,v)=>{const K=SET.keys=SET.keys||{},o=K[m]=K[m]||{};if(v===ACTS[x][pad?2:1])delete o[x];else o[x]=v};
 if(k===old&&k!==null){bindNote='';return true}
 if(k!==null&&!pad&&(DIR[k]||STUCK.includes(k)||/^f\d+$/.test(k))){bindNote=DIR[k]?'Arrows and WASD always move, so they cannot be used here.':`${nameOf(k)} cannot be used.`;return false}
 const had=k===null?[]:actsOf(k,pad).filter(b=>b!==a&&!share(a,b));
 /* they swap. Without an old key to hand over, or if that one does not fit, the other has to be changed first */
 if(had.length){const b=had[0];if(had.length>1||old===null||old==='escape'||actsOf(old,pad).some(c=>c!==a&&c!==b&&!share(b,c))){bindNote=`${nameOf(k,pad)} is ${had.map(x=>ACTS[x][0]).join(' and ')}. Change that first.`;return false}set(a,k);set(b,old);bindNote=`Swapped: ${ACTS[b][0]} is ${nameOf(old,pad)} now.`}
 else{set(a,k);bindNote=`${ACTS[a][0]}: ${nameOf(k,pad)}.`}
 saveSet();labelKeys();uim='';return true}
const unbindAll=()=>{delete SET.keys;bindNote='Everything is back to how it was.';saveSet();labelKeys();uim=''};
const OPTIONAL=Object.keys(ACTS).filter(a=>ACTS[a][1]===null);
function drawControls(){const cell=(a,pad)=>{const on=binding&&binding.a===a&&binding.pad===pad,k=bound(a,pad);return`<button data-bind="${a}" data-pad="${pad}" aria-pressed="${!!on}" class="${k===null?'none':''}" aria-label="${ACTS[a][0]}, ${pad?'controller':'keyboard'}: ${nameOf(k,pad)}">${on?pad?'Press a button':'Press a key':nameOf(k,pad)}</button>`},row=a=>`<b>${ACTS[a][0]}</b>${cell(a,0)}${cell(a,1)}`;
 return`<p class="bnote" role="status">${binding?`${ACTS[binding.a][0]}: press the new ${binding.pad?'button. Esc':'key. Esc'} cancels${OPTIONAL.includes(binding.a)?', Delete clears it':''}.`:bindNote||'Pick one to change it. If it is taken, the two swap.'}</p>
 <div class="binds"><i></i><i>Keyboard</i><i>Controller</i>${Object.keys(ACTS).filter(a=>!OPTIONAL.includes(a)).map(row).join('')}<i class="sub">Empty until you want them</i>${OPTIONAL.map(row).join('')}</div>
 <p><small>WASD, arrows, the left stick and the D-pad always move. Esc always steps back, and opens the menu in a fight. ${padNow?'Controller connected.':'For a controller, plug it in and press a button on it.'}</small></p><div class="row"><button data-rebind ${SET.keys?'':'disabled'}>Reset all controls</button></div>`}

/* ---------- what a press does, wherever it came from. True if it was used ---------- */
const topBox=()=>[...document.querySelectorAll('dialog[open]')].pop();
const stepOut=box=>{if(box.dispatchEvent(new Event('cancel',{cancelable:true})))box.close()};
function pressFocused(root){const l=buttons(root),a=document.activeElement;if(!l.includes(a)){if(l.length)focusOn(l[0]);return}if(a.tagName==='BUTTON')a.click()}
function everywhere(a){if(a==='mute'){mute=!mute;say(mute?'Muted':'Sound on',.9);if($('set').open)keep($('set'),drawSet)}
 else if(a==='full'){const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();if(p)p.catch(()=>{})}
 else if(a==='pace'){const l=CHOICE.speed[1].map(o=>o[0]);SET.speed=l[(l.indexOf(SET.speed)+1)%l.length];saveSet();say('Attack speed: '+CHOICE.speed[1].find(o=>o[0]===SET.speed)[1],.9);if($('set').open)keep($('set'),drawSet)}
 else return false;return true}
function useAct(a,pad=false){if(loading)return false;const box=topBox();if(everywhere(a))return true;
 if(box){if(a==='confirm')pressFocused(box);else if(a==='back')stepOut(box);else if(box.id==='foe'&&a==='info'||box.id==='dlg'&&a==='chars'||box.id==='set'&&a==='menu')box.close();else return false;return true}
 if(mode==='title'&&!$('any').hidden){wake();return true}
 if(mode!=='battle'||!$('over').hidden){const r=navRoot();
  if(a==='confirm'){if(r)pressFocused(r)}else if(a==='chars'&&mode==='camp')openWin();else if(a==='menu')openSet();
  else if(a==='back'){if(!$('start').hidden)$('sback').click();else if($('over').hidden&&mode!=='title')openSet();else return false}
  else if(a==='stock'&&mode==='camp'&&!$('croll').disabled)$('croll').click();else if(a==='climb'&&mode==='camp'&&!$('cgo').disabled)$('cgo').click();else return false;return true}
 if(nextFn){if(a==='confirm'||a==='parry')coachNext();return a==='confirm'||a==='parry'}
 if(!G.on)return false;
 if(a==='parry'||a==='dodge'){if(react.on)press(a);else tooLate();return true}
 if(react.on){/* the trainer can be stopped at any moment */if(!G.drill||a!=='back'&&a!=='menu')return false;openSet();return true}
 if(a==='basic'){if(sel){sel=false;ui()}else act('basic')}
 else if(a==='skill'||a==='confirm'&&sel){if(sel){const c=allies(G.active)[selI];if(c)act('skill',c)}else act('skill')}
 else if(a==='back'){if(sel){sel=false;ui()}else if(G.active&&pick&&G.active.paid+G.active.gave>0)undoCharge();else if(!pad)openSet()}
 else if(a==='menu')openSet();
 else if(a.startsWith('ult')){const i=IDS[a[3]-1];if(i)ult(i)}
 else if(a==='chars')openWin();else if(a==='info')openFoes();else return false;return true}
function useDir(dir){if(loading)return false;const box=topBox();
 if(box){navS(box,dir);return true}
 if(mode==='title'&&!$('any').hidden){wake();return true}
 if(mode!=='battle'||!$('over').hidden){const r=navRoot();if(r)navS(r,dir);return!!r}
 if(nextFn||!G.on||react.on&&!G.drill)return true;
 if(G.drill){dir[0]?drillGo(dir[0]):drillPace(dir[1]);return true}
 const d=dir[0]+dir[1];if(sel)moveSel(d);else cycle(d);return true}
/* a press can mean parry or something else, depending on whether there is something to parry */
const choose=l=>{const d=l.filter(a=>ACTS[a][3]==='d'),o=l.filter(a=>ACTS[a][3]!=='d');return mode==='battle'&&$('over').hidden&&!topBox()&&(react.on||nextFn||!o.length)?d[0]||o[0]:o[0]||d[0]};

/* Digits go by position, so they work with any layout or a held Shift */
addEventListener('keydown',e=>{if(!binding||binding.pad)return;const k=keyId(e);if(e.ctrlKey||e.metaKey||e.altKey||['shift','control','alt','meta'].includes(k))return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;const a=binding.a;
 if(k==='escape'){binding=null;bindNote=''}else if((k==='delete'||k==='backspace')&&OPTIONAL.includes(a)){binding=null;bind(a,null,0)}else if(bind(a,k,0))binding=null;keep($('set'),drawSet)},true);
addEventListener('keydown',e=>{if(binding&&keyId(e)==='escape'){binding=null;bindNote='';e.preventDefault();keep($('set'),drawSet);return}
 if(e.ctrlKey||e.metaKey||e.altKey)return;usedPad(false);const k=keyId(e),dir=DIR[k],box=topBox();if(loading)return;
 if(box&&e.target.tagName==='INPUT'&&k!=='arrowup'&&k!=='arrowdown')return;
 if(dir){if(box||mode!=='battle'||!$('over').hidden||!e.repeat||mode==='title'){if(useDir(dir))e.preventDefault()}else e.preventDefault();return}
 const fight=!box&&mode==='battle'&&$('over').hidden,menu1=!fight&&!(mode==='title'&&!$('any').hidden);
 /* the browser does these itself */if(menu1&&(k==='enter'||k===' ')||box&&k==='escape')return;
 if(mode==='title'&&!box&&!$('any').hidden){if(!e.repeat){e.preventDefault();wake()}return}
 const l=actsOf(k);if(k==='escape'&&!l.includes('back'))l.push('back');if(nextFn&&(k==='enter'||k===' '))l.push('confirm');
 if(fight&&k===' ')e.preventDefault();if(!l.length)return;if(e.repeat){if(fight)e.preventDefault();return}
 /* before a window opens, or the browser closes it again at once */if(useAct(choose(l)))e.preventDefault()});

/* ---------- a controller. Read once a frame, before the game moves ---------- */
let padNow=false;const padWas={b:null,d:'',at:0};
function padPoll(t=performance.now()){let g=null;try{const l=navigator.getGamepads?[...navigator.getGamepads()].filter(p=>p&&p.connected&&p.buttons.length>9):[];g=l.find(p=>p.mapping==='standard')||l[0]||null}catch(e){}
 if(!g){if(padNow){padNow=false;padWas.b=null;usedPad(false);if(mode==='battle'&&G.on&&!paused&&!react.on)openSet()}return}
 const now1=g.buttons.map(b=>b.pressed||b.value>.5),first=!padNow||!padWas.b;
 if(!padNow){padNow=true;padKind=/054c|dualsense|dualshock|playstation|wireless controller/i.test(g.id)?'ps':/057e|nintendo|joy-con|pro controller/i.test(g.id)?'nin':'xbox'}
 const ax=g.axes[0]||0,ay=g.axes[1]||0,far=Math.max(Math.abs(ax),Math.abs(ay))>(padWas.d?.4:.6),dir=now1[14]?[-1,0]:now1[15]?[1,0]:now1[12]?[0,-1]:now1[13]?[0,1]:far?Math.abs(ax)>Math.abs(ay)?[Math.sign(ax),0]:[0,Math.sign(ay)]:null,was=padWas.b;padWas.b=now1;
 if(first){padWas.d=dir?''+dir:'';padWas.at=t+400;return}
 for(let i=0;i<Math.min(12,now1.length);i++)if(now1[i]&&!was[i])padPress(i);
 const d=dir?''+dir:'';if(d&&(d!==padWas.d||t>=padWas.at)){const again=d===padWas.d;padWas.at=t+(again?130:400);usedPad(true);byKey=true;const a=document.activeElement;
  if(binding);else if(dir[0]&&a&&a.type==='range'&&topBox()){a.value=+a.value+dir[0]*a.step;a.dispatchEvent(new Event('input',{bubbles:true}))}
  /* holding it walks through menus, but never flips through targets */else if(!again||topBox()||mode!=='battle')useDir(dir)}padWas.d=d}
function padPress(i){usedPad(true);byKey=true;if(loading)return;if(ac||mode==='title')audio();
 if(binding){if(!binding.pad)return;if(bind(binding.a,i,1))binding=null;return keep($('set'),drawSet)}
 const l=actsOf(i,1);if(l.length)useAct(choose(l),true);else if(mode==='title'&&!$('any').hidden)wake()}
addEventListener('pointerdown',()=>usedPad(false),true);
