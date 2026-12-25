/* ---------- the shop screen and the starting budget screen ---------- */
const kindOf=l=>l===LEVELS?'boss':isElite(l)?'elite':'normal';
const coins=n=>`<span class="coins"><img class="ico" src="${icon('coin')}" alt="chimes">${n}</span>`;
let happy=0,reveal=null,line='';
const esc=s=>s;
function showCamp(){mode='camp';paused=false;practice=false;useRun();document.body.classList.remove('title');document.body.classList.add('camping');$('camp').hidden=false;$('over').hidden=true;$('say').textContent='';line=any(isElite(RUN.lvl)?[VERGER2[RUN.lvl/5-1]]:VERGER);reveal=null;if(RUN.teach&&!RUN.teach.shop){RUN.teach.shop=1;saveRun();line='First time? One gift is free. The rest costs chimes, which you earn by winning. Do not like my stock? The first change is free.'}paintCamp();scrollTo(0,0);$('cmid').scrollTop=0;seeAgain()}
function track(){return Array.from({length:LEVELS},(_,i)=>{const l=i+1,k=kindOf(l);return`<li class="${k}${l<=RUN.lvl?' done':l===RUN.lvl+1?' next':''}" title="Level ${l}${LNAME[l]?', '+LNAME[l]:''}"><img class="ico" src="${icon('m:'+k)}" alt="Level ${l}, ${k}"><span>${l}</span></li>`}).join('')}
const card1=(ic,n,d,x='')=>`<img class="ico" src="${ic}" alt=""><span><b class="h3">${n}</b>${d}${x}</span>`;
const heroShot={};
function shot1(id,w){if(w!==undefined&&w!==gear[id]){const g=gear[id];gear[id]=w;try{return shot1(id)}finally{gear[id]=g}}const k=id+gear[id];if(heroShot[k])return heroShot[k];const s=new Spr(130,100);HERO[id](s,POSE[id].idle,.4);s.done();return heroShot[k]=crop(s,28,30,72,64)}
function paintCamp(){if(mode==='camp')keep($('camp'),drawCamp)}
function drawCamp(){const r=RUN,left=r.picks;
 $('ctrack').innerHTML=track();$('cpurse').innerHTML=coins(r.coins)+(r.hard?'<span class="hard">Hard</span>':'');
 $('cline').textContent=line;
 $('cpick').innerHTML=r.join?`<h2>${r.join.length>1?'Someone wants to join. Pick one':'You are not climbing alone'}</h2>`+r.join.map(i=>`<button class="up who" data-join="${i}" style="--c:${DEF[i].col}">${card1(shot1(i),DEF[i].name,CARD[i][0]+'. '+DEF[i].weap+'.')}</button>`).join('')
  :left?'<h2>Take one, free</h2>'+left.map((u,i)=>`<button class="up" data-pick="${i}">${card1(icon(u),UPS[u][0]+(r.ups[u]?' '+WORDS[r.ups[u]+1]:''),UPS[u][1])}</button>`).join('')
  :`<h2>Carried so far</h2><div class="bag">${Object.keys(r.ups).map(u=>`<span class="st" title="${UPS[u][0]}: ${UPS[u][1]}"><img class="ico" src="${icon(u)}" alt="${UPS[u][0]}">${r.ups[u]>1?'x'+r.ups[u]:''}</span>`).join('')||'Nothing yet.'}</div>`;
 $('cpick').className=r.join||left?'':'thin';
 $('cstock').innerHTML=r.stock.map((s,i)=>{const ic=s.k==='recruit'?shot1(s.id):icon(s.k==='heal'?'heal':s.k==='chest'?'chest':s.id),poor=r.coins<s.p;return`<button class="it k-${s.k}${s.sold?' sold':poor?' poor':''}" data-buy="${i}" ${s.sold||poor?'disabled':''}><img class="ico" src="${ic}" alt=""><span class="pr">${s.sold?'Sold':coins(s.p)}</span><b class="h3">${s.n}</b><span class="d">${s.d}</span></button>`}).join('');
 {const c=rollCost(),b=$('croll');b.disabled=r.coins<c;b.innerHTML=`<span>New stock</span>${c?coins(c):'<span class="free">Free</span>'}`;b.title='Changes the boosts, the upgrade and any recruit. The pot and the chest stay.'}
 $('cteam').innerHTML=[...r.team,...r.bench].map(i=>{const mx=maxHp(i),hp=Math.min(mx,r.hp[i]);return`<button class="mate${r.team.includes(i)?'':' bench'}" data-who="${i}" style="--c:${DEF[i].col};--f:url(${FACE[i]})"><i></i><span><b class="h3">${DEF[i].name}</b><small>${r.team.includes(i)?'':'<span class="bn">Bench </span>'}${n0(hp)}/${n0(mx)}</small><span class="bar"><b style="width:calc(${hp/mx*100}% - 4px)"></b></span></span></button>`}).join('')+r.boosts.map(b=>`<span class="st big" title="${BOOSTS[b][0]}: ${BOOSTS[b][1]}"><img class="ico" src="${icon(b)}" alt="${BOOSTS[b][0]}"></span>`).join('');
 const n=r.lvl+1;$('cgo').disabled=!!(r.join||left);$('cgo').innerHTML=`<img class="ico" src="${icon('m:'+kindOf(n))}" alt=""><span>${r.join?'Meet them first':left?'Take a gift first':'Climb to level '+n}<small>${LNAME[n]||''}</small></span>`}
$('camp').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled||reveal)return;const d=b.dataset;
 if(d.join){joinUp(d.join);SFX.bell();line=DEF[d.join].name+' is with you now.';paintCamp()}
 else if(d.pick){takePick(+d.pick);SFX.pick();happy=performance.now()+600;paintCamp()}
 else if(d.buy){const got=buy(+d.buy);if(!got){line='Nothing left in that chest you do not already have.';return paintCamp()}SFX.coin();happy=performance.now()+900;paintCamp();if(got.k==='chest')openChest(got);if(got.k==='recruit')newcomer(got.id)}
 else if(b.id==='croll'){if(restock()){SFX.coin();happy=performance.now()+600;line=any(['Fine. Look again.','Everything moves down here. Even the shelves.','New things. Old dust.'])}else line='That is all there is. Truly.';paintCamp()}
 else if(d.who){who=d.who;win();$('dlg').showModal()}
 else if(b.id==='cgo'&&climb())curtain(toLevel);
 else if(b.id==='cquit')leave()};
/* the chest opens in front of you: shut, creaking, open, then the weapon rises out of it */
async function openChest(got){reveal=got;const c=$('chest'),v=DEF[got.id].W[got.w];c.style.setProperty('--c',DEF[got.id].col);c.className='';c.innerHTML='<canvas id="chcv" width="44" height="44"></canvas><div id="chw"></div>';c.showModal();const s=new Spr(44,44),g=$('chcv').getContext('2d'),paint=o=>{s.clear();ITEM.chest(s,o);s.done();g.clearRect(0,0,44,44);g.drawImage(s.c,0,0)};paint(0);await real(fast?5:420);c.className='shake';await real(fast?5:420);c.className='';SFX.chest();for(const o of[.15,.3,.45,.7,1]){paint(o);await real(fast?1:75)}
 const r=RUN.rank[got.id+got.w]||0;c.className='open';$('chw').innerHTML=`<img class="ico" src="${icon('w:'+got.id+':'+got.w)}" alt=""><h2>${v.n}${r?' +'+r:''}</h2><p>${got.dup?`${DEF[got.id].name}'s weapon ranks up. Its stat bonus is 50% stronger per rank.`:`A ${DEF[got.id].weap.toLowerCase()} for ${DEF[got.id].name}. ${v.t}`}</p><div class="row">${RUN.gear[got.id]!==got.w?'<button class="go" id="cheq">Equip now</button>':''}<button class="${RUN.gear[got.id]!==got.w?'':'go'}" id="chok">${RUN.gear[got.id]!==got.w?'Keep it for later':'Good'}</button></div>`;
 const done=()=>{reveal=null;c.close();paintCamp()};if($('cheq'))$('cheq').onclick=()=>{equip(got.id,got.w);done()};$('chok').onclick=done}
$('chest').addEventListener('cancel',e=>{if(!$('chok'))e.preventDefault();else reveal=null});$('chest').addEventListener('close',()=>{reveal=null;paintCamp()});
function newcomer(id){if(RUN.team.includes(id)){paintCamp();return}reveal={id};const c=$('chest');c.style.setProperty('--c',DEF[id].col);c.className='open';c.innerHTML=`<div id="chw"><img class="ico wide" src="${shot1(id)}" alt=""><h2>${DEF[id].name}</h2><p>${CARD[id][0]}. ${CARD[id][1]} Teams stay at three, so who sits out? You can change this in any shop.</p><div class="row">${RUN.team.map(i=>`<button data-out="${i}" style="--c:${DEF[i].col}">${DEF[i].name}</button>`).join('')}<button id="chok">${DEF[id].name} waits</button></div></div>`;c.showModal();c.querySelectorAll('[data-out]').forEach(b=>b.onclick=()=>{enlist(id,b.dataset.out);c.close()});$('chok').onclick=()=>c.close()}
function campFrame(t){const cv=$('ccv'),g=cv.getContext('2d');drawShop(g,t,{happy:performance.now()<happy,party:RUN&&!RUN.picks&&!RUN.join?RUN.team:[]})}

function paintStart(){keep($('start'),drawStart)}
function drawStart(){const c=draftCost(),m=draftMax();
 $('slist').innerHTML=knows().map(i=>{const s=draft.sel.find(a=>a[0]===i);return`<div class="pick${s?' on':''}" style="--c:${DEF[i].col}"><img class="ico wide" src="${shot1(i)}" alt=""><h3><b><img class="ei" src="${icon('s:el-'+DEF[i].el)}" alt="${EL[DEF[i].el].n}" title="${EL[DEF[i].el].n}">${DEF[i].name}</b><span>${COST[i]}</span></h3>${[0,1].map(k=>{const o=META.known[i][k];return`<button data-h="${i}" data-k="${k}" aria-pressed="${!!s&&s[1]===k}" ${o?'':'disabled'}><img class="ico${o?'':' lock'}" src="${icon('w:'+i+':'+k)}" alt=""><span>${o?DEF[i].W[k].n:'Not found'}</span><b>${COST.W[i][k]}</b></button>`}).join('')}</div>`}).join('');
 $('sbud').innerHTML=Array.from({length:m},(_,i)=>`<i class="${i<Math.min(c,m)?'f':''}"></i>`).join('')+`<span class="${c>m?'over':''}">${c} of ${m}${c>m?', too much':''}</span>`;
 $('shard').setAttribute('aria-pressed',draft.hard);$('shard').textContent=draft.hard?'Hard mode on':'Hard mode off';$('sgo').disabled=!draftOk()}
$('start').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.h)draftPick(b.dataset.h,+b.dataset.k);else if(b.id==='shard')draft.hard=!draft.hard;else if(b.id==='sback'){$('start').hidden=true;$('menu').hidden=false;return}else if(b.id==='sgo'){newRun(draft.sel.map(a=>[...a]),draft.hard);$('start').hidden=true;return startRun()}paintStart()};
