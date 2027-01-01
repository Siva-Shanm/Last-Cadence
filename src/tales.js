/* ---------- events between a shop and a fight, wagers, and the boss's reward ---------- */
/* set() decides everything there is to decide and is saved, so reloading never rerolls. It returns null when the event makes no sense right now */
const ROMAN=['','','II','III'],mates=()=>RUN.team.filter(i=>!isAway(i)),gname=(u,n)=>gift(u).n+(BOON[u]&&n>1?' II':'');
const isAway=i=>!!RUN&&!!RUN.away&&RUN.away.id===i;
const got1=u=>{addUp(u);return{ic:u,t:`<b>${gname(u,RUN.ups[u])}</b>${gift(u,RUN.ups[u]).d}`}};
const newBoon=()=>{const l=pool();return l.length?any(l):null};
const spare=()=>pool().reduce((a,u)=>a+2-(RUN.ups[u]||0),0);
const EVENT={
 flood:{in:0,n:'The Flooded Chest',t:'A chest sits at the bottom of a flooded stairwell. The water is black and very cold.',set:()=>chestLoot()?{}:null,
  o:()=>[{n:'Swim down',d:'Everyone loses 40% of their max HP, but never the last point. You get a weapon, or a rank for one.',go(){for(const i of roster())RUN.hp[i]=Math.min(RUN.hp[i],Math.max(1,RUN.hp[i]-maxHp(i)*.4));const c=chestLoot(),[id,k,dup]=c;if(dup)RUN.rank[id+k]=(RUN.rank[id+k]||0)+1;else gain(id,k);const v=DEF[id].W[k];return{t:dup?`${DEF[id].name}'s ${v.n} gains a rank.`:`${v.n}, for ${DEF[id].name}. ${v.t} You can equip it in the next shop.`,l:[{ic:'w:'+id+':'+k,t:`<b>${v.n}${dup?' +'+RUN.rank[id+k]:''}</b>`}]}}}]},
 stair:{in:0,n:'The Broken Stair',t:'Something glints on the far side of a broken stair. Whoever climbs over will need a while to find the way back.',set:()=>RUN.away||mates().length<3||!pool().some(u=>!RUN.ups[u])?null:{who:shuffle(mates()).slice(0,2)},
  o:a=>a.who.map(i=>({n:'Send '+DEF[i].name,ic:'h:'+i,d:`${DEF[i].name} misses the next 2 fights. You get a random upgrade at level II.`,go(){RUN.away={id:i,n:2};const u=any(pool().filter(x=>!RUN.ups[x]));addUp(u);return{t:`${DEF[i].name} throws it across and waves you on.`,l:[got1(u)]}}}))},
 scales:{n:'The Honest Scales',t:'Brass scales, taller than you. One pan is already loaded.',set(){const o=Object.keys(RUN.ups).filter(u=>BOON[u]||isPair(u));if(!o.length||spare()<4)return null;const top=Math.max(...o.map(u=>RUN.ups[u]));return{u:any(o.filter(u=>RUN.ups[u]===top))}},
  o:a=>{const n=(RUN.ups[a.u]||1)+1;return[{n:'Put it on the pan',d:`Lose ${gname(a.u,RUN.ups[a.u])} for good. Get ${n===2?'two':'three'} random upgrades.`,go(){const was=gname(a.u,RUN.ups[a.u]);delete RUN.ups[a.u];const l=[];for(let i=0;i<n;i++){const p=pool().filter(u=>u!==a.u&&!l.some(x=>x.ic===u));if(p.length)l.push(got1(any(p)))}return{t:`${was} is gone. The other pan comes down.`,l}}}]}},
 cracked:{in:0,n:'The Cracked Bell',t:'A small bell hangs by one bolt. Ring it, and something will hear.',set:()=>RUN.enc.length<3&&newBoon()?{}:null,
  o:()=>[{n:'Ring it',d:'A random upgrade. One more enemy joins the next fight.',go(){RUN.enc=[...RUN.enc,RUN.lvl<7?'clapper':'clapper*'];return{t:'It sounds lovely. Below you, a second bell answers.',l:[got1(newBoon())]}}}]},
 gambler:{in:0,n:'The Drowned Gambler',t:'"Double or nothing," says the water. Two dice float up.',set:()=>RUN.coins>=30?{}:null,
  o:()=>[{n:'Stake everything',d:`All ${RUN.coins} of your coins. Half the time they double, half the time they are gone.`,go(){const w=Math.random()<.5,c=RUN.coins;RUN.coins=w?c*2:0;return{t:w?`Two sixes. You now have ${c*2} coins.`:'Snake eyes. The water keeps every last coin.',l:[]}}}]},
 pool:{in:0,n:'The Warm Pool',t:'Steam, candles, clean water. It is the first warm thing in this whole tower. That should worry you.',set:()=>(RUN.scar||0)<2&&mates().some(i=>RUN.hp[i]<maxHp(i)*.75)?{}:null,
  o:()=>[{n:'Get in',d:'Everyone heals to full. Everyone has 15% less max HP for the rest of the run.',go(){RUN.scar=(RUN.scar||0)+1;for(const i of roster())RUN.hp[i]=maxHp(i);return{t:'You climb out rested, and a little less than you were.',l:[]}}}]},
 till:{in:1,n:'The Honour Box',t:'A tin box on a stool. The sign says: take what you need, leave what you can. Nobody is watching, except everything.',set:()=>RUN.capd?null:{},
  o:()=>[{n:'Take it all',d:'120 coins. The team can hold 1 fewer skill point for the rest of the run.',go(){RUN.capd=1;RUN.coins+=120;return{t:'The lid closes on its own, very quietly. Your hands feel slower.',l:[]}}}]},
 bed:{in:1,n:'The Empty Bed',t:'One flower bed has nothing in it. The label says: patience.',set:()=>RUN.coins>=60&&RUN.lvl<NOON-3&&!RUN.bed?{}:null,
  o:()=>[{n:'Bury 60 coins',d:`Win 3 fights without anyone falling and ${BEDPAY} coins come up. If somebody falls, they are gone.`,go(){RUN.coins-=60;RUN.bed={n:3};return{t:'You pat the soil flat. It feels warm, and a bit too eager.',l:[]}}}]},
 rose:{in:1,n:'The Locked Rose',t:'A rose in a glass case. The key is in the lock, and everything in the room has turned to look at you.',set:()=>pool().some(u=>!RUN.ups[u])?{}:null,
  o:()=>[{n:'Cut the rose',d:'A random upgrade at level II. In the next 2 fights, enemies start half a turn ahead.',go(){const u=any(pool().filter(x=>!RUN.ups[x]));addUp(u);RUN.early=2;return{t:'Snip. Somewhere above you, a great many leaves stop moving.',l:[got1(u)]}}}]},
 hammock:{in:1,n:'The Hammock',t:'A hammock between two palms, in the only shade there is. It has been swinging the whole time.',set:()=>RUN.coins>=40&&mates().some(i=>RUN.hp[i]<maxHp(i)*.8)?{}:null,
  o:()=>[{n:'Lie down',d:`Everyone heals to full. Half of your coins roll out of your pockets: ${Math.ceil(RUN.coins/2)}.`,go(){const c=Math.ceil(RUN.coins/2);RUN.coins-=c;for(const i of roster())RUN.hp[i]=maxHp(i);return{t:`Best sleep in years. ${c} coins are somewhere in the ferns now.`,l:[]}}}]},
 vine:{in:1,n:'The Thick Vine',t:'A vine as wide as a door goes straight up through the ceiling. It is holding very still.',set:()=>kindOf(RUN.lvl+1)==='normal'?{}:null,
  o:()=>[{n:'Climb it',d:`Skip level ${RUN.lvl}. No fight, but no coins, no free upgrade and no shop either.`,go(){RUN.lvl++;RUN.next=RUN.road=null;RUN.paid=reach(RUN.lvl);route();return{t:`You come out on level ${RUN.lvl}. The vine lets go of your ankle, politely.`,l:[]}}}]},
 wheel:{n:'The Grinding Wheel',t:'A whetstone turns by itself. It wants a hand on it, not only a blade.',set(){const l=shuffle(mates().filter(i=>(RUN.rank[i+RUN.gear[i]]||0)<3)).slice(0,2);return l.length?{who:l}:null},
  o:a=>a.who.map(i=>{const k=RUN.gear[i],v=DEF[i].W[k].n;return{n:`${DEF[i].name}'s ${v}`,ic:'w:'+i+':'+k,d:`${v} gains 2 ranks. ${DEF[i].name} drops to 1 HP.`,go(){RUN.rank[i+k]=Math.min(3,(RUN.rank[i+k]||0)+2);RUN.hp[i]=1;return{t:`The wheel stops. ${v} is now +${RUN.rank[i+k]}, and ${DEF[i].name} can barely stand.`,l:[]}}}})}};
Object.assign(EVENT,{
 booth:{in:2,n:'The Empty Booth',t:'Nobody sits behind the glass. The machine still stamps whatever you push through the slot.',set(){const o=pool().filter(u=>RUN.ups[u]===1);return o.length&&RUN.coins>=90?{l:shuffle(o).slice(0,2)}:null},
  o:a=>a.l.map(u=>({n:'Stamp '+gname(u,1),ic:u,d:`90 coins. ${gname(u,1)} goes to level II. ${gift(u,2).d}`,go(){RUN.coins-=90;return{t:'The stamp comes down. The ink is still wet, after all this time.',l:[got1(u)]}}}))},
 trunk:{in:2,n:'The Unclaimed Trunk',t:'A heavy trunk goes round on the belt, again and again. Something on the platform has noticed you looking.',set:()=>RUN.enc.length<3&&Object.keys(UPS).some(u=>(RUN.ups[u]||0)<3)?{}:null,
  o:()=>[{n:'Take it off the belt',d:'Two random shop upgrades. A Dusk Fareling joins the next fight.',go(){RUN.enc=[...RUN.enc,'hare*'];const l=[];for(let i=0;i<2;i++){const u=any(Object.keys(UPS).filter(u=>(RUN.ups[u]||0)<3));if(u)l.push(got1(u))}return{t:'The lock gives. Behind you, two long ears go up.',l}}}]},
 waiting:{in:2,n:'The Waiting Room',t:'Warm light, deep chairs, a row of people who have been asleep for years. One chair is free.',set:()=>mates().some(i=>RUN.hp[i]<maxHp(i)*.7)?{}:null,
  o:()=>[{n:'Sit down for a while',d:'Everyone heals to full. In the next 2 fights, enemies start half a turn ahead.',go(){for(const i of roster())RUN.hp[i]=maxHp(i);RUN.early=2;return{t:'You wake up with a blanket over you. The chair next to yours is empty now.',l:[]}}}]},
 locker:{in:2,n:'The Left Locker',t:'One locker in the long wall is warm to the touch. Your name is on it, in your own handwriting.',set(){const l=Object.keys(DUSK).filter(k=>RUN.team.includes(DUSK[k][0])&&!dusk(k));return l.length&&mates().every(i=>RUN.hp[i]>1)?{k:any(l)}:null},
  o:a=>[{n:'Open it',d:'A random Duskmark for someone on the team. Everyone loses half of the HP they have now.',go(){for(const i of roster())RUN.hp[i]=Math.max(1,n0(RUN.hp[i]/2));(RUN.dusk=RUN.dusk||{})[a.k]=1;const[h,,t]=DUSK[a.k];return{t:'The light that falls out is heavier than it looks.',l:[{ic:'d:'+a.k,t:`<b>${duskName(a.k)}</b>${DEF[h].name}: ${t}`}]}}}]},
 fast:{in:2,n:'The Fast Clock',t:'A small clock on the wall runs ahead of all the others. It would not take much to turn it back.',set:()=>RUN.coins>=120?{}:null,
  o:()=>[{n:'Turn it back',d:'120 coins. You get 1 more restart for this run.',go(){RUN.coins-=120;RUN.tries=triesLeft()+1;return{t:'The hand goes back without a sound. For a moment you remember something that has not happened.',l:[]}}}]}});
/* three in each area, one in each stretch between the elites. Wandering Feet adds one */
const BEDPAY=180;
const planTales=(a=0)=>{const l=a===2?[27+(Math.random()*2|0),30+(Math.random()*2|0),33+(Math.random()*2|0)]:a?[15+(Math.random()*2|0),18+(Math.random()*3|0),22+(Math.random()*3|0)]:[3+(Math.random()*2|0),6+(Math.random()*3|0),10+(Math.random()*3|0)];if(kept('wander'))l.push(any((a===2?[27,28,30,31,33,34]:a?[15,16,18,19,20,22,23,24]:[4,6,7,8,10,11,12]).filter(x=>!l.includes(x))));return l};
function startTale(){const l=shuffle(Object.keys(EVENT).filter(k=>!(RUN.met||[]).includes(k)&&(EVENT[k].in===undefined||EVENT[k].in===areaOf(RUN.lvl))));for(const id of l){const a=EVENT[id].set();if(a){RUN.tale={id,a};(RUN.met=RUN.met||[]).push(id);RUN.phase='tale';saveRun();return true}}return false}

/* ---------- wagers: made in the shop, before a normal fight ---------- */
const STAKE=25,PRIZE=100,prize=()=>kept('dice')?150:PRIZE;
const BETS={
 clean:['Untouched','Win without anyone losing HP.','hurt'],nododge:['Flat Feet','Win without a single dodge.','dodge'],noskill:['Bare Hands','Win without spending a skill point.','skill'],noult:['Hold Your Breath','Win without an ultimate.','ult'],
 whole:['Note for Note','Parry every hit that can be parried in one enemy turn. Do it 3 times.','',3],
 spender:['Big Spender','Spend 7 skill points in this fight.','skill',7],answer:['Answer Back','Counter twice in this fight.','counter',2],pockets:['Empty Pockets','Win with no skill points left.','']};
function betEvent(k){const b=G.bet,d=BETS[b.id];if(b.lost)return;if(k==='whole'?b.id==='whole':d[3]&&d[2]===k){if(b.n<d[3]){b.n++;if(b.n===d[3])say('Wager goal reached. Now win',1.6)}}else if(!d[3]&&d[2]===k){b.lost=true;say('Wager lost',1.4)}}
const betWon=b=>!b.lost&&(b.id!=='pockets'||G.sp<1)&&(!BETS[b.id][3]||b.n>=BETS[b.id][3]);
/* trials.js puts its goal on the same line */let goalLine=()=>false;
function betLine(){if(goalLine())return;const b=G.on&&G.bet;$('bet').hidden=!b;if(b)setHTML('bet',`<b>${BETS[b.id][0]}</b> ${b.lost?'Lost':BETS[b.id][3]?`${b.n} of ${BETS[b.id][3]}`:b.id==='pockets'?G.sp<1?'Empty':'Not empty':'Holding'}`),$('bet').className=b.lost?'lost':'',$('bet').title=BETS[b.id][1]}
const canBet=()=>kindOf(RUN.lvl+1)==='normal'&&!(RUN.teach&&RUN.lvl<3);

/* ---------- after a boss: a relic, then a new face ---------- */
function prizes(){const have=META.relics||[],r=shuffle(Object.keys(RELIC).filter(k=>!have.includes(k))).slice(0,3),un=['ode'].filter(i=>!META.known[i]),w=[];if(ALL.every(i=>META.known[i]))for(const i of ALL)DEF[i].W.forEach((x,k)=>{if(!owns(META.known,i,k))w.push([i,k],...(x.general?[]:[[i,k],[i,k]]))});return{relics:r,who:un[0]||null,gun:!un.length&&w.length?any(w):null,tix:RUN.tixGot||0,step:r.length?0:1}}
/* halfway through a run, whoever turns up comes along at once. In hard mode nobody joins for free, so they are only remembered */
const comesNow=()=>RUN.lvl<LEVELS&&!RUN.hard;
function meetPrize(){const{who,gun}=RUN.prize;if(who){if(comesNow()&&!RUN.own[who]){gain(who);if(RUN.team.length<3)enlist(who)}else if(!RUN.skip)learn(who)}else if(gun){if(RUN.own[gun[0]])gain(...gun);else if(!RUN.skip)learn(...gun)}}
function wear(k){RUN.relic=k;if(k==='purse')RUN.coins+=120}
function takeRelic(k){if(!RUN.skip)(META.relics=META.relics||[]).push(k);const p=RUN.prize;p.got=k;p.step=1;store.set('meta',META);if(RUN.lvl<LEVELS){if(RUN.relic)p.step='swap';else wear(k)}meetPrize();saveRun()}
function swapRelic(yes){if(yes)wear(RUN.prize.got);RUN.prize.step=1;saveRun()}
function endPrize(){if(RUN.lvl<LEVELS){if(!RUN.past&&!RUN.back){RUN.back=1;RUN.coins+=170}/* it was finished when the game ended here: the run goes on, and is not counted a second time */if(RUN.lvl===NOON&&RUN.past!==2){RUN.past=2;RUN.done=1;RUN.coins+=170}RUN.prize=null;$('tale').hidden=true;openCamp();return showCamp()}
 store.set('run',null);$('tale').hidden=true;mode='battle';document.body.classList.remove('camping');size();if(IDS.some(i=>!G.h[i]))reset();endScreen(true)}

/* ---------- the screen for all of these ---------- */
let taleArt=null,taleT=0;
const optBtn=(i,ic,n,d,x='')=>`<button class="up" data-o="${i}">${card1(ic,n,d,x)}</button>`,pic=k=>k.startsWith('h:')?FACE[k.slice(2)]:icon(k);
function showTale(){mode='tale';paused=false;practice=false;useRun();document.body.classList.remove('title');document.body.classList.add('camping');$('camp').hidden=$('over').hidden=true;$('say').textContent='';$('tale').hidden=false;$('tale').scrollTop=0;paintTale();seeAgain()}
function paintTale(){if(mode==='tale')keep($('tale'),drawTale)}
function drawTale(){let n,t,o='';const c=$('tale');c.style.setProperty('--c','#ffc46b');
 if(RUN.phase==='prize'){const p=RUN.prize;if(!p.step){taleArt=markOf(RUN.lvl);n=`${LNAME[RUN.lvl]} leaves something behind`;t=`Pick one relic. It is yours for good, and you can bring one into any later run for ${relCost()} of your budget.${RUN.lvl<LEVELS&&!RUN.relic?' It also works right away.':''}`;o=p.relics.map(k=>optBtn(k,icon('r-'+k),RELIC[k][0],RELIC[k][1],`<br><i class="dn">${RELIC[k][2]}</i>`)).join('')}
  else if(p.step==='swap'){taleArt='r-'+p.got;n='One at a time';t='A run only has room for one relic. Which one do you carry from here? You keep both for later runs.';o=[[p.got,'take'],[RUN.relic,'stay']].map(([k,a])=>optBtn(a,icon('r-'+k),RELIC[k][0]+(a==='stay'?', the one you have':''),RELIC[k][1],`<br><i class="dn">${RELIC[k][2]}</i>`)).join('')}
  else if(p.who){taleArt=null;c.style.setProperty('--c',DEF[p.who].col);n=DEF[p.who].name+' will climb with you';t=`${CARD[p.who][0]}. ${CARD[p.who][1]} ${RUN.lvl<LEVELS&&!RUN.hard?`${DEF[p.who].name} comes with you now, and you can swap them in from Characters in any shop. `:''}From now on you can start a run with ${DEF[p.who].name}.`;o=`<img class="ico big" src="${shot1(p.who)}" alt="">`+'<button class="go" data-o="end">Onwards</button>'}
  else{const[i,k]=p.gun||[],v=p.gun&&DEF[i].W[k];taleArt=p.gun?'w:'+i+':'+k:p.tix?p.tix<0?'looking':'shard':markOf(RUN.lvl);n=v?v.n:p.tix?p.tix<0?'A whole Mirror':p.tix>1?'Two Mirror Shards':'A Mirror Shard':'The hour moves on';t=v?`A ${DEF[i].weap.toLowerCase()} for ${DEF[i].name}. ${v.t} You can start a run with it from now on.${p.tix?` You also found ${p.tix<0?'the last shard of a Mirror':p.tix>1?'2 Mirror Shards':'a Mirror Shard'}.`:''}`:p.tix?p.tix<0?'That was the last piece. Look into it on the title screen, under Keepsakes, and see who looks back.':`You have ${shards()} of ${SHARDS} now. A whole Mirror shows a new look for one of your heroes.`:'You already have everything it kept.';o='<button class="go" data-o="end">Onwards</button>'}}
 else if(RUN.phase==='path'){taleArt='m:path';n='Two ways through the glass';t='It is still noon in here, and very warm. Both ways end at the same place, and you only get to walk one of them.';o=WAYS.map((v,i)=>optBtn(i,icon('m:way'+i),v.n,v.t)).join('')+'<button class="up plain" data-o="shop"><span><b class="h3">Back to the shop</b>Nothing is decided yet.</span></button>'}
 else if(RUN.phase==='cross'){taleArt='m:cross';n='Crossroads';t=`Every road ends on level ${RUN.lvl+1}. Pick who you fight there, and what you get for it.`;o=RUN.roads.map(roadBtn).join('')+'<button class="up plain" data-o="shop"><span><b class="h3">Back to the shop</b>The roads will still be here.</span></button>'}
 else{const{id,a,out}=RUN.tale,e=EVENT[id];taleArt='e-'+id;n=e.n;
  if(out){t=out.t;o=out.l.map(x=>`<div class="up got"><img class="ico" src="${pic(x.ic)}" alt=""><span>${x.t.replace('<b>','<b class="h3">')}</span></div>`).join('')+`<button class="go" data-o="on">Climb on</button>`}
  else{t=e.t;o=e.o(a).map((x,i)=>optBtn(i,pic(x.ic||'e-'+id),x.n,x.d)).join('')+'<button class="up plain" data-o="walk"><span><b class="h3">Walk away</b>Nothing happens.</span></button>'}}
 $('tt').textContent=n;$('tx').textContent=t;$('tst').innerHTML=RUN.phase==='prize'?'':`${coins(RUN.coins)}`+RUN.team.map(i=>{const m=maxHp(i),h=Math.min(m,RUN.hp[i]);return`<span class="tm1" style="--c:${DEF[i].col}" title="${DEF[i].name}"><img src="${FACE[i]}" alt="${DEF[i].name}">${isAway(i)?'Away':n0(h)+'/'+n0(m)}</span>`}).join('');$('to').innerHTML=o}
$('tale').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled||loading)return;const k=b.dataset.o;
 if(b.id==='tquit')return leave();if(!k)return;
 if(k==='end')return endPrize();
 if(RUN.phase==='path'||RUN.phase==='cross'){if(k==='shop'){RUN.phase='camp';saveRun();$('tale').hidden=true;return curtain(showCamp)}RUN.phase==='cross'?takeRoad(+k):takeWay(+k);snd('ui-confirm')||SFX.cast();return curtain(RUN.phase==='tale'?showTale:toLevel)}
 if(RUN.phase==='prize'){if(k==='take'||k==='stay')swapRelic(k==='take');else takeRelic(k);SFX.chest();happy=performance.now()+800;return RUN&&paintTale()}
 if(k==='on'||k==='walk'){RUN.tale=null;RUN.phase='fight';saveRun();return curtain(toLevel)}
 if(RUN.tale.out)return;const o=EVENT[RUN.tale.id].o(RUN.tale.a)[+k];if(!o)return;RUN.tale.out=o.go();saveRun();SFX.bell();paintTale()};
/* a landing between two floors, painted once */
let stairBG=null;function paintStairs(){const s=new Spr(W,H),bay=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],di=(x,y)=>bay[(y&3)*4+(x&3)]/16,wall=R('#120812','#1e0e1e','#321630','#4b2140','#6d3350','#96505c');
 const lit=(x,y)=>{let v=.35;for(const[a,b,r,k]of[[62,64,120,1.8],[262,40,110,1.5],[150,190,140,.8]]){const d=Math.hypot(x-a,(y-b)*1.1)/r;if(d<1)v+=k*(1-d)*(1-d)*1.8}return v};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const r=y/15|0,o=(r&1)*16,j=y%15===0||(x+o)%32===0,b=((r*41+((x+o)/32|0)*83)%9)/9;s.px(x,y,wall[clamp(Math.floor(lit(x,y)*(j?.55:1)+b*.4+di(x,y)*.8),0,5)])}
 /* tall window with the drowned sky */
 const sky=R('#4a1d46','#8d3557','#d9635f','#f0935f','#ffe7b4');for(let y=10;y<118;y++)for(let x=238;x<288;x++){const u=(x-263)/24,top=34-Math.sqrt(Math.max(0,1-u*u))*24;if(Math.abs(u)>1||y<top)continue;const e=Math.abs(u)>.86||y<top+3||y>114;s.px(x,y,e?wall[x>263?5:2]:Math.abs(x-263)<1.2||y===70?C.iron[0]:sky[clamp(Math.floor((y-14)/22+di(x,y)),0,4)])}
 /* stairs climbing out to the right, a floor of wet flagstones */
 for(let i=0;i<9;i++){const x=300+i*13,y=170-i*15;for(let a=x;a<W;a++)for(let b=y;b<y+15&&b<H;b++)s.px(a,b,wall[clamp((b-y<3?4:2)+(di(a,b)>.7?1:0)-(a-x>40?1:0),0,5)]);s.line(x,y,W,y,wall[5])}
 for(let y=172;y<H;y++)for(let x=0;x<W;x++){const e=(y-160)/65,u=(x-190)/e*.05,j=Math.abs(u-Math.round(u))<.03/e||((y-172)%13===0),g=Math.max(0,1-Math.abs(x-250-(172-y)*.6)/(40+e*30));s.px(x,y,wall[clamp(Math.floor(1.1+g*2.2+di(x,y)*.9-(j?1:0)),0,5)])}
 for(const x of[12,206])for(let y=0;y<172;y++)s.px(x+(y%4>1?1:0),y,C.rope[y%4?1:0]);s.ell(12,150,3,8,CLOTH);
 s.g.putImageData(s.im,0,0);return s.c}
function taleFrame(t){const cv=$('tcv'),g=cv.getContext('2d');const st=RUN&&RUN.lvl>NOON,gd=RUN&&(RUN.lvl>PER||RUN.phase==='path');if(!stairBG)stairBG=paintStairs();g.imageSmoothingEnabled=false;g.globalAlpha=1;g.globalCompositeOperation='source-over';g.drawImage(st?terminusPic():gd?gardenPic():stairBG,0,0);if(gd){g.fillStyle=st?'#1a0c2c':'#0c2420';g.globalAlpha=.32;g.fillRect(0,0,W,H);g.globalAlpha=1}
 const l=(RUN&&RUN.team||[]).filter(i=>!isAway(i));l.forEach((i,k)=>{const s=c0[i],X=[112,74,38][k],Y=[196,206,192][k];s.clear();HERO[i](s,POSE[i].idle,t+k*3,{song:1});s.done();g.save();g.globalAlpha=.25;g.translate(0,Y*2+2);g.scale(1,-1);g.drawImage(s.c,X-dimOf(i)[2],Y-dimOf(i)[3]);g.restore();g.fillStyle='#0008';g.fillRect(X-12,Y,24,2);g.drawImage(s.c,X-dimOf(i)[2],Y-dimOf(i)[3])});
 if(taleArt){const im=taleImg(taleArt),b=Math.round(Math.sin(t*1.7)*1.5);g.fillStyle='#0007';g.beginPath();g.ellipse(168,203,26,4,0,0,7);g.fill();g.drawImage(im,136,136+b,64,64)}
 g.globalCompositeOperation='lighter';for(const[x,y]of gd?[]:[[62,64]]){const f=Math.sin(t*8)>0?1:0;for(const[r,a]of[[44,.05],[28,.08],[14,.14]]){g.globalAlpha=a+f*.01;g.fillStyle='#ff9a45';g.beginPath();g.arc(x,y,r,0,7);g.fill()}g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#1c0d1b';g.fillRect(x-5,y+4,11,9);g.fillStyle='#8c4a22';g.fillRect(x-4,y+5,9,7);g.fillStyle='#ff7a45';g.fillRect(x-2,y-4-f,5,9+f);g.fillStyle='#ffe9a6';g.fillRect(x-1,y-1,3,5)}
 g.globalCompositeOperation='lighter';g.fillStyle=gd&&!st?'#e8f79a':'#ffbe80';for(let i=0;i<22;i++){g.globalAlpha=.2+.2*Math.sin(t*2+i);g.fillRect((i*53+t*(3+i%4))%400|0,(200-(i*31+t*5*(i%3+1))%200)|0,1,1)}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
const taleImgs={};function taleImg(k){if(!taleImgs[k]){taleImgs[k]=new Image;taleImgs[k].src=icon(k)}return taleImgs[k]}
