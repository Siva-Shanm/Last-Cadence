/* ---------- what stays between runs: sparks, Keepsakes, deeds, who can turn up ---------- */
/* sparks for reaching a level for the first time, win or lose. Later runs get 1 for each elite or boss they pass again */
const SPARK={3:1,5:2,8:2,10:3,13:3,15:4,18:2,20:3,23:3,25:4,28:4,30:5};
/* [name, what level n gives, prices, icon]. A finite list, and small on purpose: the game has to be winnable without any of it. Hard mode ignores the first two */
const KEEPS={
 coat:['Warm Coat',n=>`+${[0,3,5][n]}% max HP for everyone, in every run.`,[1,3],'oak'],
 edge:['Old Whetstone',n=>`+${[0,3,5][n]}% ATK for everyone, in every run.`,[2,3],'whet'],
 pocket:['Sewn-in Pocket',n=>`Start every run with ${[0,20,40][n]} coins.`,[1,3],'purse'],
 regular:['Regular Customer',()=>'The first two shop resets are free, not just one.',[4],'peg'],
 open:['Open Hand',()=>'Every free pick shows one more upgrade.',[5],'gift'],
 wind:['Second Wind',()=>'Once per run, when the whole team falls, get up at half health and try the fight again.',[7],'last']};
const kept=k=>META.keep&&META.keep[k]||0,statKeep=k=>RUN&&!practice&&!RUN.hard?[0,3,5][kept(k)]:0;
const keepCost=k=>KEEPS[k][2][kept(k)];
function buyKeep(k){const c=keepCost(k);if(!c||META.sparks<c)return false;META.sparks-=c;(META.keep=META.keep||{})[k]=kept(k)+1;store.set('meta',META);return true}
const pays=(a,b)=>Object.keys(SPARK).reduce((n,l)=>n+(+l>a&&+l<=b?SPARK[l]:0),0);
/* called on every new level */
function reach(l){let n=0;if(l>META.mile){n=SPARK[l]||0;META.mile=l}else if(l>5&&(l-1)%5===0)n=1;if(n){META.sparks+=n;RUN.sparks=(RUN.sparks||0)+n}store.set('meta',META);return n}
/* saves from before Keepsakes: paid once for how far the slot has been, and nobody it could already meet is taken away */
function ready(m){if(m.mile===undefined){m.mile=m.runs||m.best?m.wins?PER:Math.min(PER,(m.best||0)+1):0;m.sparks=pays(0,m.mile)+Math.min(3,Math.max(0,(m.wins||0)-1));m.keep={};if(m.runs>0)m.old=1;if(m.wins)m.gold=1}return m}

META=ready(store.get('meta')||freshMeta());

/* ---------- when new heroes start turning up: one at a time, each with a way that needs no skill ---------- */
const MEET={fathom:['Finish a run.',m=>m.runs>0],maul:['Beat the elite on level 10, or finish 3 runs.',m=>m.ten||m.runs>2],vigil:['Finish a run with Maul on the team, or finish 5 runs.',m=>m.mauled||m.runs>4],ode:['Beat the Bellwarden.',m=>m.wins>0]};
const around=i=>!!META.known[i]||!MEET[i]||(i!=='ode'&&!!META.old)||!!MEET[i][1](META);
const missing=()=>ALL.filter(i=>!RUN.own[i]&&around(i));
/* at most four new faces in one run, and the ones you have never had come first */
const castOf=()=>shuffle(missing()).sort((a,b)=>!!META.known[a]-!!META.known[b]).slice(0,4);

/* ---------- deeds: a hero's second weapon, earned for good by showing you can use it. Chests still have them too ---------- */
const DEED={vesper:['Land 6 crits in one fight.',6],bastion:['Block 700 damage with shields in one fight.',700],hex:['Slow enemies 3 times in one fight.',3],tallow:['Heal 1200 HP in one fight.',1200],fathom:['Have the crow hit Waterlogged enemies 8 times in one fight.',8],ode:['Add to a song that is already full, 15 times in one fight.',15],vigil:['Have the team spend 15 skill points in one fight.',15],maul:['Defeat 2 enemies with one Rend.',1]};
function deed(id,n=1){if(practice||!RUN||!G.on||!RUN.own[id]||META.known[id]&&META.known[id][1])return;const d=G.deeds;d[id]=(d[id]||0)+n;if(d[id]<DEED[id][1])return;gain(id,1);const w=DEF[id].W[1].n;RUN.earned=(RUN.earned||[]).concat(id);say(`Earned: ${w}`,2.2);pop(G.h[id]?G.h[id].x:120,96,w,'#ffd98a',26,1.8);SFX.gold()}

/* ---------- the Keepsakes window ---------- */
const spark1=n=>`<span class="coins"><img class="ico" src="${icon('spark')}" alt="sparks">${n}</span>`;
function drawKeep(){const far=ALL.filter(i=>MEET[i]&&!around(i)),arms=ALL.filter(i=>META.known[i]&&!META.known[i][1]);
 $('kb').innerHTML=`<div class="khead"><h2>Keepsakes</h2>${spark1(META.sparks)}</div><p>Things you carry out, whatever happens. Sparks come from reaching new levels, win or lose, and a few from passing old ones again.</p><div class="klist">${Object.keys(KEEPS).map(k=>{const[n,t,p,ic]=KEEPS[k],l=kept(k),c=keepCost(k);return`<button class="up${c?'':' full'}" data-keep="${k}" ${c&&META.sparks>=c?'':'disabled'}><img class="ico" src="${icon(ic)}" alt=""><span><b class="h3">${n}${p.length>1&&l?' '+WORDS[l]:''}</b>${t(c?l+1:l)}</span><em>${c?spark1(c):'Yours'}</em></button>`}).join('')}</div><p><small>Hard mode ignores Warm Coat and Old Whetstone.</small></p>`
 +(far.length?`<h3>Still out there</h3><ul>${far.map(i=>`<li><b>${DEF[i].name}.</b> ${MEET[i][0]}</li>`).join('')}</ul>`:'')
 +(arms.length?`<h3>Weapons to earn</h3><ul>${arms.map(i=>`<li><b>${DEF[i].W[1].n}</b>, for ${DEF[i].name}. ${DEED[i][0]}</li>`).join('')}</ul>`:'')}
function openKeep(){if(needSlot())return;drawKeep();$('kdlg').showModal();$('kdlg').scrollTop=0}
$('kdlg').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.id==='kx')return $('kdlg').close();if(b.dataset.keep&&buyKeep(b.dataset.keep)){audio();SFX.gold();keep($('kdlg'),drawKeep)}};
$('kdlg').addEventListener('close',()=>{if(!$('start').hidden)paintStart()});
