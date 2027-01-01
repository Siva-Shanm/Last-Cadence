/* ---------- accounts, three save slots and run history, kept in Supabase ---------- */
/* The key is the public one: the database rules in supabase/migrations decide who can touch what. */
/* Every save lands on this device first, then goes online. The game never waits for the network. */
const CLOUD={url:'https://pfkprpzdbxhzytgbpjle.supabase.co',key:'sb_publishable_VzRYiH20Tyu9peHuh2WPhQ_EauGqk_u'},GAME_V='0.12',SLOTS=[1,2,3];
let auth=LS.get('auth'),lost=false,offline=false,clash={},moving=false;
const uuid=()=>{if(crypto.randomUUID)return crypto.randomUUID();const b=crypto.getRandomValues(new Uint8Array(16));b[6]=b[6]&15|64;b[8]=b[8]&63|128;const h=[...b].map(v=>v.toString(16).padStart(2,'0')).join('');return[h.slice(0,8),h.slice(8,12),h.slice(12,16),h.slice(16,20),h.slice(20)].join('-')};
const at=(n,k)=>`u.${auth.uid}.${n}.${k}`,syncOf=n=>LS.get(at(n,'sync'))||{rev:null,next:null,dirty:0,at:0},setSync=(n,s)=>LS.set(at(n,'sync'),s);
const slotNow=()=>auth?SEAT.n:null,sitting=()=>mode==='title'&&!loading&&$('start').hidden;
const okMeta=m=>m&&typeof m==='object'&&m.known&&typeof m.known==='object';
const slotData=n=>({meta:LS.get(at(n,'meta')),run:LS.get(at(n,'run'))}),putSlot=(n,d)=>{LS.set(at(n,'meta'),d&&okMeta(d.meta)?d.meta:null);LS.set(at(n,'run'),d&&d.run||null)};
const wipeSlot=n=>{putSlot(n,null);LS.set(at(n,'sync'),null);LS.set(at(n,'before'),null)};

async function http(path,{method='GET',body,token,prefer}={}){const c=new AbortController(),t=setTimeout(()=>c.abort(),12000);let r;
 try{r=await fetch(CLOUD.url+path,{method,signal:c.signal,headers:{apikey:CLOUD.key,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{}),...(prefer?{Prefer:prefer}:{})},body:body===undefined?undefined:JSON.stringify(body)});const s=await r.text();offline=false;let j=null;try{j=s?JSON.parse(s):null}catch(e){}
  if(!r.ok)throw{status:r.status,code:j&&(j.error_code||j.code)};return j}
 catch(e){if(e&&e.status)throw e;offline=true;throw{status:0}}finally{clearTimeout(t)}}
const keepAuth=(r,name)=>{auth={uid:r.user.id,skip:!!(r.user.app_metadata&&r.user.app_metadata.skip),name:r.user.user_metadata&&r.user.user_metadata.username||name,t:r.access_token,rt:r.refresh_token,exp:Date.now()+r.expires_in*1000};lost=false;LS.set('auth',auth)};
/* starting anywhere is a flag on the account, in the part only the server can write */
const maySkip=()=>!!(auth&&auth.skip);
/* refresh tokens work once, so only one tab may use one at a time */
const alone=f=>navigator.locks?navigator.locks.request('lastcadence.auth',f):f();
async function token(){if(!auth||lost)throw{status:401};if(auth.exp-Date.now()>60000)return auth.t;
 return alone(async()=>{const l=LS.get('auth');if(!l||!auth||l.uid!==auth.uid)throw{status:401};auth=l;if(auth.exp-Date.now()>60000)return auth.t;
  try{const r=await http('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:{refresh_token:auth.rt}});keepAuth(r,auth.name);return auth.t}catch(e){if(e.status>=400&&e.status<500&&e.status!==429)lost=true;throw e}})}
const api=async(path,o={})=>http('/rest/v1/'+path,{...o,token:await token()});

/* ---------- keeping a slot in step ---------- */
let pushT=0,pushing=null;
onSave=(ms=900)=>{const n=slotNow();if(!n)return;const s=syncOf(n);s.dirty++;s.at=Date.now();setSync(n,s);later(ms)};
const later=ms=>{clearTimeout(pushT);pushT=setTimeout(push,ms)};
const unsaved=()=>auth?SLOTS.filter(n=>syncOf(n).dirty):[];
function push(){if(pushing)return pushing;clearTimeout(pushT);return pushing=(async()=>{await 0;/* or an empty push would clear the flag before it is set */const who=auth&&auth.uid;try{
  for(const n of who?SLOTS:[])for(let go=0;go<5&&!clash[n];go++){let s=syncOf(n);if(!s.dirty)break;const was=s.dirty;s.next=s.next||uuid();setSync(n,s);
   const r=await api('rpc/save_slot',{method:'POST',body:{p_slot:n,p_data:slotData(n),p_rev:s.rev,p_next:s.next}});if(!auth||auth.uid!==who)return;s=syncOf(n);
   if(r.ok){s.rev=r.rev;s.next=null;if(s.dirty===was)s.dirty=0}
   else if(r.save&&r.save.rev===s.next){s.rev=s.next;s.next=null}/* our own save, whose reply got lost */
   else{clash[n]={save:r.save};break}
   setSync(n,s)}
  const l=LS.get(runKey())||[];if(who&&l.length){try{await api('runs?on_conflict=id',{method:'POST',body:l.map(r=>({recap:null,...r})),prefer:'resolution=ignore-duplicates,return=minimal'})}catch(e){if(!(e.status===400||e.status===409))throw e}
   const sent=new Set(l.map(r=>r.id));LS.set(runKey(who),(LS.get(runKey(who))||[]).filter(r=>!sent.has(r.id)))}
   if(unsaved().some(n=>!clash[n]))later(900);/* something was saved while this was on its way */
 }catch(e){if(auth&&!lost)later(60000)}finally{pushing=null;paintAcct();askClash()}})()}
/* what the server has, against what this device has */
async function fetchSaves(){const who=auth&&auth.uid;if(!who)return false;let l;try{if(pushing)await pushing;l=await api('saves?select=slot,data,rev,updated_at')}catch(e){paintAcct();return false}
 if(!auth||auth.uid!==who)return false;
 for(const n of SLOTS){const r=l.find(a=>a.slot===n)||null,s=syncOf(n);if(n===slotNow()&&!sitting())continue;
  if(r&&r.rev===s.rev||!r&&!s.rev){if(!s.dirty)delete clash[n];continue}
  if(r&&r.rev===s.next){s.rev=s.next;s.next=null;setSync(n,s);continue}
  if(s.dirty)clash[n]={save:r};else if(r)takeSave(n,r);else wipeSlot(n)}
 if(sitting())seat();await guestMove();push();paintAcct();return true}
const takeSave=(n,r)=>{delete clash[n];if(!r)return wipeSlot(n);putSlot(n,r.data);setSync(n,{rev:r.rev,next:null,dirty:0,at:Date.parse(r.updated_at)||0})};
/* point the game at whoever is playing: a slot, or the guest save */
function seat(){META=store.get('meta');META=ready(okMeta(META)?META:freshMeta());if(ALL.some(hasSkin))faces();if(mode==='title')titleMenu();paintAcct()}
function sitAt(n){SEAT={uid:auth?auth.uid:null,n};LS.set('seat',n);mySeat(SEAT.uid,n);seat()}

/* ---------- moving a guest save into an account ---------- */
const guest=()=>({meta:LS.get('meta'),run:LS.get('run')}),guestHas=()=>{const g=guest();return!!(g.run||okMeta(g.meta)&&(g.meta.runs||Object.keys(g.meta.known).length))};
const emptySlot=n=>{const d=slotData(n);return!d.meta&&!d.run&&!syncOf(n).rev&&!clash[n]};
function moveGuest(n){const s=syncOf(n);putSlot(n,guest());setSync(n,{rev:s.rev,next:null,dirty:s.dirty+1,at:Date.now()});const l=LS.get('runs')||[];if(l.length)LS.set(runKey(),[...(LS.get(runKey())||[]),...l.map(r=>({...r,slot:n}))]);const old=LS.get('past');if(old)LS.set(at(n,'past'),[...old,...(LS.get(at(n,'past'))||[])].slice(0,PASTMAX));for(const k of['meta','run','runs','past'])LS.set(k,null);moving=false;sitAt(n);acctNote=`Your guest save is now in slot ${n}.`;push()}
async function guestMove(){if(!moving||!sitting())return;if(!guestHas()){moving=false;return}const n=SLOTS.find(emptySlot);if(n)moveGuest(n)}

/* ---------- history: one line for every finished run ---------- */
const runKey=(id=auth&&auth.uid)=>id?`u.${id}.runs`:'runs';
onRunEnd=(won,r)=>{if(r.test)return;/* changed with the testing tools */const g=r.log,l=LS.get(runKey())||[];let recap=snapRun(r);if(JSON.stringify(recap).length>12000)recap=null;const e={id:uuid(),slot:slotNow(),won:!!won,level:r.lvl,hard:!!r.hard,team:Object.fromEntries(r.team.map(i=>[i,r.gear[i]||0])),turns:n0(g.turns),parries:n0(g.parry),dodges:n0(g.dodge),perfect:n0(g.perfect),version:GAME_V,finished_at:new Date().toISOString(),recap};l.push(e);notePast(e);LS.set(runKey(),l.slice(-100));if(auth)later(900)};

/* ---------- the account window ---------- */
let acctTab='in',acctNote='',busy=false,sure=null,err='',mustPick=false;
const ago=t=>{const m=(Date.now()-t)/6e4;return!t?'':m<2?'just now':m<60?n0(m)+' min ago':m<1440?n0(m/60)+(n0(m/60)===1?' hour ago':' hours ago'):n0(m/1440)+(n0(m/1440)===1?' day ago':' days ago')};
function saveLine(d,t){const r=relay(d&&d.run),m=d&&d.meta;if(!r&&!okMeta(m))return'<p>Empty</p>';
 const team=r&&Array.isArray(r.team)?r.team.filter(i=>DEF[i]):[];
 return`<p>${r?`Level ${+r.lvl||1} of ${LEVELS}${r.hard?', hard':''}`:'Between runs'}</p>${team.length?`<div class="tm">${team.map(i=>`<img class="ico" src="${shot1(i,r.gear&&DEF[i].W[r.gear[i]]?r.gear[i]:GEN[i])}" alt="${DEF[i].name}">`).join('')}</div>`:''}<small>${r?`${n0(+r.coins||0)} coins<br>`:''}${okMeta(m)?`${+m.runs||0} ${+m.runs===1?'run':'runs'} finished, ${+m.wins||0} past the Bellwarden<br>`:''}${t?'Played '+ago(t):''}</small>`}
function paintAcct(){const b=$('ma'),n=slotNow();b.textContent=auth?(n?`Save slots (slot ${n})`:'Save slots'):'Log in';if($('acct').open&&auth&&!busy)keep($('acct'),drawAcct)}
function drawAcct(){const a=$('acct');a.setAttribute('aria-label',auth?'Save slots':'Account');
 if(!auth){const up=acctTab==='up';a.innerHTML=`<div class="row"><button data-tab="in" aria-pressed="${!up}">Log in</button><button data-tab="up" aria-pressed="${up}">Create account</button><button data-x>Close</button></div>
  <form id="af"><p>${up?'An account gives you 3 save slots you can play from any device.':'Pick up where you left off, on any device.'}${guestHas()?' The save you have now comes with you.':''}</p>
  <label>Username<input id="au" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="16" required></label>${up?'<small>3 to 16 letters, numbers or underscores.</small>':''}
  <label>Password<input id="ap" name="password" type="password" autocomplete="${up?'new-password':'current-password'}" required></label>${up?'<small>At least 8 characters. <b>Write it down: a forgotten password cannot be reset yet.</b></small>':''}
  <p id="ae" role="alert">${err}</p><button class="go" id="ago">${up?'Create account':'Log in'}</button></form>`;return}
 const cur=slotNow(),u=unsaved(),full=moving&&guestHas()&&!SLOTS.some(emptySlot),st=lost?'You were logged out. Log in again to save online.':offline?'No connection. You can keep playing, and it saves online once you are back.':Object.keys(clash).length?'One slot needs a decision.':u.length?'Saving online...':'Everything is saved online.';
 a.innerHTML=`<div class="row"><h2>${full?'All 3 slots are taken':'Save slots'}</h2><button data-x>Close</button></div>${acctNote?`<p role="status"><b>${acctNote}</b></p>`:''}${full?'<p>Which one should your guest save replace? That slot would be gone for good. Or keep it on this device, for when you are logged out.</p>':mustPick&&!cur?'<p>Pick a slot. Each one is its own playthrough with its own unlocks.</p>':''}
 <div id="sl">${SLOTS.map(n=>{const d=slotData(n),e=emptySlot(n);return`<div class="sl${n===cur?' on':''}"><h3>Slot ${n}</h3>${saveLine(d,syncOf(n).at)}<div class="sb">${sure===n?`<p>${full?'Replace':'Delete'} slot ${n} for good?</p><button class="bad" data-yes="${n}">${full?'Replace it':'Delete it'}</button><button data-no>${full?'Go back':'Keep it'}</button>`:full?`<button data-del="${n}">Replace this</button>`:clash[n]?`<button data-fix="${n}">Sort out saves</button>`:`<button class="go" data-sit="${n}">${n===cur?'Playing this':e?'Start here':'Play'}</button>${e?'':`<button data-del="${n}">Delete</button>`}`}</div></div>`}).join('')}</div>
 <p id="ae" role="alert">${err}</p><div class="row ft"><span>${auth.name}. ${st}</span>${full?'<button data-stay>Keep it on this device</button>':''}${lost?'<button data-re>Log in again</button>':''}<button data-out>${sure==='out'?'Log out anyway':'Log out'}</button></div>`}
function openAcct(t){if(loading)return;err='';acctNote='';sure=null;acctTab=typeof t==='string'?t:auth||LS.get('known')?'in':'up';drawAcct();$('acct').showModal();if(auth&&!lost)fetchSaves();else if(!auth)$('au').focus()}
const WHY={user_already_exists:'That username is taken.',email_exists:'That username is taken.',invalid_credentials:'Wrong username or password.',weak_password:'That password is too easy to guess. Use at least 8 characters.',over_request_rate_limit:'Too many tries. Wait a few minutes.'};
async function submitAcct(){if(busy)return;const name=$('au').value.trim(),pw=$('ap').value,up=acctTab==='up',fail=t=>{err=t;$('ae').textContent=t};
 if(!/^[A-Za-z0-9_]{3,16}$/.test(name))return fail('Usernames are 3 to 16 letters, numbers or underscores.');if(up&&pw.length<8)return fail('Use at least 8 characters for the password.');
 busy=true;fail('');$('ago').disabled=true;$('ago').textContent='One moment...';const email=name.toLowerCase()+'@players.last-cadence.invalid';
 try{const r=await http(up?'/auth/v1/signup':'/auth/v1/token?grant_type=password',{method:'POST',body:up?{email,password:pw,data:{username:name}}:{email,password:pw}});
  keepAuth(r,name);SEAT={uid:auth.uid,n:null};LS.set('seat',null);mySeat(auth.uid,null);LS.set('known',1);clash={};err='';moving=guestHas();mustPick=true;busy=false;seat();drawAcct();
  const got=await fetchSaves();if(!got&&auth)err='Could not load your saves. Close this and try again in a moment.';if(auth&&$('acct').open)drawAcct();const f=$('acct').querySelector('[data-sit],[data-del]');if(f)f.focus()}
 catch(e){busy=false;if(!$('ago'))return;$('ago').disabled=false;$('ago').textContent=up?'Create account':'Log in';fail(WHY[e.code]||(e.status===429?WHY.over_request_rate_limit:e.status?'Something went wrong. Try again in a moment.':'Cannot reach the save server. You can still play as a guest.'))}}
async function logout(){const u=unsaved();if(u.length&&sure!=='out'){await push();if(unsaved().length){sure='out';err=`Slot ${unsaved().join(' and ')} is not saved online yet. It stays on this device until you log in here again.`;return drawAcct()}}
 const t=auth.t;for(const n of SLOTS)if(!syncOf(n).dirty)wipeSlot(n);LS.set('auth',null);auth=null;sitAt(null);lost=false;clash={};moving=false;sure=null;acctTab='in';http('/auth/v1/logout?scope=local',{method:'POST',token:t}).catch(()=>{});seat();$('acct').close()}
async function eraseSlot(n){sure=null;err='';busy=true;clearTimeout(pushT);try{if(pushing)await pushing;await api('saves?slot=eq.'+n,{method:'DELETE'});delete clash[n];wipeSlot(n);if(n===slotNow())seat()}catch(e){err='Could not delete it. Check your connection and try again.'}busy=false;drawAcct();if(unsaved().length)later(900)}
$('acct').addEventListener('submit',e=>{e.preventDefault();submitAcct()});
$('acct').addEventListener('close',()=>{sure=null;err='';acctNote='';if(moving&&auth&&!SLOTS.some(emptySlot))moving=false;if($('menu').hidden)return;const b=$('mr').hidden?$('mb'):$('mr');if(byKey)focusOn(b)});
$('acct').onclick=e=>{const b=e.target.closest('button');if(!b||busy)return;const d=b.dataset,redo=()=>keep($('acct'),drawAcct);if(!('sit'in d))acctNote='';
 if('x'in d)$('acct').close();else if(d.tab){acctTab=d.tab;err='';const v=$('au').value;drawAcct();$('au').value=v;$('au').focus()}
 else if(d.sit){mustPick=false;sitAt(+d.sit);$('acct').close()}else if(d.del){sure=+d.del;redo()}else if('no'in d){sure=null;redo()}
 else if(d.yes){const n=+d.yes;if(moving&&guestHas()&&!SLOTS.some(emptySlot)){sure=null;moveGuest(n);redo()}else eraseSlot(n)}
 else if(d.fix){$('acct').close();askClash()}else if('stay'in d){moving=false;redo()}
 else if('re'in d){const n=auth.name;LS.set('auth',null);auth=null;sitAt(null);acctTab='in';drawAcct();$('au').value=n;$('ap').focus()}
 else if('out'in d)logout()};

/* ---------- two versions of one slot: always ask ---------- */
function askClash(){const n=+Object.keys(clash)[0];if(!n||!auth||loading||document.querySelector('dialog[open]')||!(sitting()&&$('any').hidden||mode==='camp'))return;const c=clash[n],k=$('clash');if(c.seen)return;
 k.dataset.n=n;k.innerHTML=`<h2>Two versions of slot ${n}</h2><p>${c.save?'This slot was also played somewhere else. Which one do you want to keep? The other one is gone for good.':'This slot was deleted on another device, but this one still has it.'}</p><div id="cl"><div class="sl"><h3>Online</h3>${c.save?saveLine(c.save.data,Date.parse(c.save.updated_at)):'<p>Deleted</p>'}<div class="sb"><button data-keep="net">${c.save?'Keep the online one':'Delete it here too'}</button></div></div><div class="sl"><h3>This device</h3>${saveLine(slotData(n),syncOf(n).at)}<div class="sb"><button data-keep="here">Keep this one</button></div></div></div><button data-keep="">Decide later</button>`;k.showModal()}
$('clash').onclick=e=>{const b=e.target.closest('button');if(!b)return;const n=+$('clash').dataset.n,c=clash[n],k=b.dataset.keep;
 if(c&&k==='net'){takeSave(n,c.save);if(n===slotNow()){if(mode==='camp'||mode==='tale')toTitle();seat()}}
 else if(c&&k==='here'){const s=syncOf(n);s.rev=c.save?c.save.rev:null;s.next=null;s.dirty++;setSync(n,s);delete clash[n];push()}
 $('clash').close()};
$('clash').addEventListener('close',()=>{const c=clash[$('clash').dataset.n];if(c)c.seen=true;paintAcct()});
const seeAgain=()=>{for(const n in clash)clash[n].seen=false;setTimeout(askClash,0)};
$('ma').onclick=openAcct;
addEventListener('online',()=>push());addEventListener('visibilitychange',()=>{if(document.hidden&&unsaved().length)push()});
/* another tab logged in or out, or changed slot */
addEventListener('storage',e=>{if(e.key==='lastcadence.auth'){const l=LS.get('auth');if((l&&l.uid)!==(auth&&auth.uid)){auth=l;SEAT={uid:l?l.uid:null,n:null};clash={};lost=false;if(mode==='title')seat();else toTitle()}else auth=l}});
function bootCloud(){if(auth&&!slotNow())mustPick=true;paintAcct();if(auth)fetchSaves()}
