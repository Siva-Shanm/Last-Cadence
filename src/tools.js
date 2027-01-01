/* ---------- testing: adds anything to the save or the run. A closed section of the settings, only for an account with the `skip` flag, which only the server can write ----------
   Every new currency, unlock or thing to own gets a line here in the same update. on: when it is shown. now: what it stands at. add: amounts to choose from. do: the change, saving is done for you */
const every=()=>[1,1,1,1,1],inRun=()=>!!RUN,inFight=()=>mode==='battle'&&G.on;
const TOOLS={
 sparks:{n:'Sparks',now:()=>META.sparks,add:[10,100],do:v=>META.sparks+=v,zero:()=>META.sparks=0},
 mirrors:{n:'Mirrors',now:()=>mirrors(),add:[1,5],do:v=>META.mir.n=mirrors()+v,zero:()=>META.mir.n=0},
 shards:{n:'Mirror Shards',now:()=>shards()+' of '+SHARDS,add:[1],do:v=>{const m=META.mir;m.sh=shards()+v;while(m.sh>=SHARDS){m.sh-=SHARDS;m.n=mirrors()+1}},zero:()=>META.mir.sh=0},
 heroes:{n:'Heroes',now:()=>ALL.filter(i=>META.known[i]).length+' of '+ALL.length,all:()=>{for(const i of ALL)if(!META.known[i]){META.known[i]=[0,0];META.known[i][GEN[i]]=1}}},
 arms:{n:'Weapons',t:'For every hero you have.',now:()=>{const k=ALL.filter(i=>META.known[i]);return k.reduce((a,i)=>a+DEF[i].W.filter((w,j)=>owns(META.known,i,j)).length,0)+' of '+k.length*5},all:()=>{for(const i of ALL)if(META.known[i])META.known[i]=every()}},
 skins:{n:'Skins',now:()=>ALL.filter(hasSkin).length+' of '+ALL.length,all:()=>{for(const i of ALL)if(!hasSkin(i))META.skins[i]=1},zero:()=>META.skins={}},
 relics:{n:'Relics',now:()=>new Set(META.relics||[]).size+' of '+Object.keys(RELIC).length,all:()=>META.relics=[...new Set([...(META.relics||[]),...Object.keys(RELIC)])],zero:()=>META.relics=[]},
 book:{n:'The book',t:'Enemies, upgrades, pairs and relics found.',now:()=>Object.keys(META.seen.f).length+Object.keys(META.seen.u).length+' of '+(FOELIST.length+Object.keys(BOON).length+Object.keys(UPS).length+Object.keys(PAIR).length+Object.keys(RELIC).length),all:()=>{for(const e of FOELIST)META.seen.f[e]=1;for(const u of[...Object.keys(BOON),...Object.keys(UPS),...Object.keys(PAIR).map(k=>'p:'+k),...Object.keys(RELIC)])META.seen.u[u]=1},zero:()=>META.seen={f:{},u:{}}},
 keeps:{n:'Keepsakes',now:()=>Object.keys(KEEPS).filter(kept).length+' of '+Object.keys(KEEPS).length,all:()=>{META.keep=META.keep||{};for(const k in KEEPS)META.keep[k]=KEEPS[k][2].length},zero:()=>META.keep={}},
 reach:{n:'Furthest level',t:'Opens heroes, trials and the book up to there. Pays no sparks.',now:()=>(META.mile||0)+' of '+LEVELS,add:[1,5],do:v=>META.mile=Math.min(LEVELS,(META.mile||0)+v),all:()=>META.mile=LEVELS},
 late:{n:'Free upgrades in the pool',t:'The ones that finished runs unlock.',now:()=>(META.unl||[]).length+' of '+Object.keys(BOON).filter(u=>BOON[u][2]).length,all:()=>META.unl=Object.keys(BOON).filter(u=>BOON[u][2])},
 coins:{run:1,on:inRun,n:'Coins',now:()=>n0(RUN.coins),add:[100,1000],do:v=>RUN.coins+=v,zero:()=>RUN.coins=0},
 mine:{run:1,on:inRun,n:'Weapons in this run',t:'For everyone on the team and waiting.',now:()=>roster().reduce((a,i)=>a+DEF[i].W.filter((w,j)=>owns(RUN.own,i,j)).length,0)+' of '+roster().length*5,all:()=>{for(const i of roster())RUN.own[i]=every()}},
 dusk:{run:1,on:()=>inRun()&&!practice,n:'Duskmarks',t:'For everyone on the team and waiting. A random one, or all.',now:()=>{const l=Object.keys(DUSK).filter(k=>roster().includes(DUSK[k][0]));return l.filter(dusk).length+' of '+l.length},add:[1],do:()=>{const l=Object.keys(DUSK).filter(k=>roster().includes(DUSK[k][0])&&!dusk(k));if(l.length)(RUN.dusk=RUN.dusk||{})[any(l)]=1},all:()=>{RUN.dusk=RUN.dusk||{};for(const k in DUSK)if(roster().includes(DUSK[k][0]))RUN.dusk[k]=1},zero:()=>RUN.dusk={}},
 free:{run:1,on:()=>inRun()&&!practice,n:'Free upgrades',t:'Random ones, for the Refrains.',now:()=>Object.keys(BOON).reduce((a,u)=>a+(RUN.ups[u]||0),0)+' of '+Object.keys(BOON).length*2,add:[1,5],do:v=>{for(let i=0;i<v;i++){const l=Object.keys(BOON).filter(u=>(RUN.ups[u]||0)<2);if(l.length)addUp(any(l))}},zero:()=>{for(const u in BOON)delete RUN.ups[u]}},
 heal:{run:1,on:()=>inRun()||inFight(),n:'Team HP',go:'Heal everyone',do:()=>{if(inFight())for(const c of IDS.map(i=>G.h[i]))if(c.alive){c.hp=stat(c,'hp');c.ember=0}if(RUN&&!practice)for(const i of roster())RUN.hp[i]=maxHp(i)}},
 power:{run:1,on:inFight,n:'Energy and skill points',go:'Fill up',do:()=>{for(const c of alive())c.e=DEF[c.id].maxE;G.sp=Math.max(G.sp,spMax())}},
 weak:{run:1,on:inFight,n:'Enemies',go:'Down to 1 HP',do:()=>{for(const f of foes())f.hp=1}}};
let toolsOpen=false,sureU=false;
const mayTool=()=>maySkip()&&!!slotNow(),before=()=>LS.get(at(slotNow(),'before')),setBefore=v=>LS.set(at(slotNow(),'before'),v);
/* one step: remembers the save from before the first one, then changes and saves */
function useTool(k,v){const t=TOOLS[k];if(!mayTool()||!t||t.on&&!t.on())return false;
 if(!before())setBefore({meta:META,run:RUN,at:Date.now()});
 if(v==='0')t.zero();else if(v==='all')t.all();else t.do(+v);
 if(t.run&&RUN&&!practice){RUN.test=1;saveRun()}else store.set('meta',META);
 if(k==='skins')faces();if(inFight())ui();return true}
/* the save from before the first step. Only from the title, so nothing is running */
function undoTools(){const b=before();if(!mayTool()||!b||mode!=='title')return false;store.set('meta',b.meta);store.set('run',b.run);setBefore(null);RUN=null;seat();faces();return true}
function drawTools(){if(!mayTool())return'';const b=before(),row=([k,t])=>`<div class="opt"><span><b>${t.n}</b>${t.t?`<small>${t.t}</small>`:''}</span><div class="seg">${t.now?`<em>${t.now()}</em>`:''}${t.go?`<button data-tool="${k}" data-v="1">${t.go}</button>`:''}${(t.add||[]).map(v=>`<button data-tool="${k}" data-v="${v}" aria-label="${t.n}, ${v} more">+${v}</button>`).join('')}${t.all?`<button data-tool="${k}" data-v="all" aria-label="${t.n}, all">All</button>`:''}${t.zero?`<button data-tool="${k}" data-v="0" aria-label="${t.n}, none">None</button>`:''}</div></div>`,L=Object.entries(TOOLS).filter(([,t])=>!t.on||t.on()),run=L.filter(([,t])=>t.run);
 return`<h3>Testing</h3><div class="opt"><span><b>Add things to this save</b><small>Only your account has this. Slot ${slotNow()}.</small></span><div class="seg"><button data-tools aria-expanded="${toolsOpen}">${toolsOpen?'Hide':'Show'}</button></div></div>`
 +(toolsOpen?`${L.filter(([,t])=>!t.run).map(row).join('')}${run.length?`<h3>${RUN&&!practice?'This run':'This fight'}</h3>${run.map(row).join('')}`:''}${RUN&&RUN.test?'<p><small>You changed this run, so it will not be in your run history.</small></p>':''}${b?`<div class="opt"><span><b>Undo all of it</b><small>Puts this slot back to ${new Date(b.at).toLocaleString([],{dateStyle:'medium',timeStyle:'short'})}. Anything you played since is lost too.${mode==='title'?'':' Only from the title.'}</small></span><div class="seg"><button data-untool ${mode==='title'?'':'disabled'}>${sureU?'Sure? Undo':'Undo'}</button></div></div>`:''}`:'')}
/* a click in the settings. True if it was one of ours */
function toolClick(d){if('tools'in d){toolsOpen=!toolsOpen;sureU=false;return true}if(d.tool){sureU=false;if(useTool(d.tool,d.v)&&ac)SFX.coin();return true}if('untool'in d){if(!sureU)sureU=true;else{sureU=false;undoTools()}return true}return false}
