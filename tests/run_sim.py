"""Plays whole runs with a bot. usage: run_sim.py PARRY DODGE RUNS [first|hard|second|late (every upgrade unlocked)|tales (takes events)|pair:tallow1,bastion0] [TUNE overrides as JSON]
The JSON also takes "path" 0 or 1 (the way through the Conservatory, else random), "w":{"vesper":3} (which weapon somebody carries), "road" 0 or 1 (always the easy or the harder road, else harder when healthy), "keep":1 (every Keepsake), "all":1 (everyone met) and "from":1 (start after the Bellwarden, with a build from 13 levels of shops).
Prints how many get past the Bellwarden, how many win, and where runs end. The bot shops sensibly but does not plan builds."""
import sys, json
from playwright.sync_api import sync_playwright
from harness import setup, BOT4
JS = """async([pa,dg,N,opt,tune])=>{if(tune.no)for(const i of tune.no)ALL.splice(ALL.indexOf(i),1);if(tune.EMBER)Object.assign(EMBER,tune.EMBER);for(const[k,o]of[["OCE",OCE],["SAG",SAG],["HAR",HAR],["VEL",VEL]])if(tune[k])Object.assign(o,tune[k]);if(tune.st)for(const i in tune.st)Object.assign(DEF[i].st,tune.st[i]);if(tune.edge)RULE.edge=tune.edge;if(tune.MEND)Object.assign(MEND,tune.MEND);if(tune.shield)RULE.shield=tune.shield;Object.assign(TUNE,tune);auto=false;render=()=>{};ui=()=>{};buildFoes=()=>{};build=()=>{};showCamp=()=>{};showTale=()=>{};endScreen=()=>{};
 const grab=()=>{if(RUN.loot)takeLoot(Math.max(0,RUN.loot.findIndex(x=>x[2]&&RUN.gear[x[0]]===x[1])))},arm1=()=>{if(tune.w)for(const i of roster())if(tune.w[i]!==undefined&&RUN.gear[i]!==tune.w[i]){RUN.own[i][tune.w[i]]=1;equip(i,tune.w[i])}};
 const res=[],ways=[],hpAt={},turnsAt={},EL1={};let stuck=0,secs=0;
@@B4 askFn=async u=>{const L=foes(),b=G.target;
  const kill=L.slice().sort((x,y)=>(y.id==='cantor')-(x.id==='cantor')||(y.id==='headgardener')-(x.id==='headgardener')||(y.id==='douser')-(x.id==='douser')||(y.id==='precentor')-(x.id==='precentor')||(x.hp-y.hp));G.target=kill[0];const t=G.target;
  for(const i of IDS){const c=G.h[i];if(c.alive&&c.e>=DEF[i].maxE&&(i==='tallow'?alive().reduce((a,h)=>a+stat(h,'hp')-h.hp,0)>500||L.length>1:i==='ode'||i==='fathom'?true:i==='vigil'?G.sp<=spMax()-3:i==='maul'?c.ch<2:isFour(i)?u4(c):!t.d.boss||t.falter||i!=='vesper'||t.charge))return{k:'ult',c:i}}
  {const m=b4(u);if(m)return m}
  if(u.id==='vesper')return{k:G.sp>0?'skill':'basic'};if(u.id==='bastion')return{k:G.sp>1&&u.shield<60?'skill':'basic'};
  if(u.id==='tallow'){const v=x=>healing(x,EMBER.skill,mend(u,'skill')),a=alive().sort((x,y)=>v(y)-v(x))[0];return v(a)>150&&G.sp>0?{k:'skill',t:a}:{k:'basic'}}
  if(u.id==='fathom')return{k:G.sp>2?'skill':'basic'};if(u.id==='ode')return{k:G.sp>1&&!u.buffs.some(b=>b.n==='Twicetold')?'skill':'basic'};
  if(u.id==='maul')return{k:G.sp>0&&u.ch<3?'skill':'basic'};if(u.id==='vigil'){const v=['maul','vesper','sagitta','ocellus','fathom'].map(i=>G.h[i]).find(a=>a&&a.alive&&!a.buffs.some(b=>b.n==='Burning Late'));return v&&G.sp>1?{k:'skill',t:v}:{k:'basic'}}
  const o=alive().filter(a=>a!==u);const v=['vesper','sagitta','ocellus','maul','harrow'].map(i=>o.find(a=>a.id===i)).find(a=>a&&!a.pulled)||o[0];return{k:G.sp>2&&v?'skill':'basic',t:v}};
 judge=(ti,type)=>{const r=Math.random();if(type===1)return r<Math.min(.95,Math.max(dg,pa,dg+pa*.6))?'dodge':'hit';return r<pa?'parry':r<pa+dg?'dodge':(pa&&r<pa+dg+.12)?'miss':'hit'};
 for(let n=0;n<N;n++){META={runs:opt===''||opt==='first'?0:1,wins:/ode/.test(opt)||tune.all?1:0,best:0,known:tune.all||opt==='second'||opt==='late'||opt==='tales'?Object.fromEntries(ALL.map(i=>[i,[1,1]])):{},gold:1,mile:LEVELS+1,sparks:0,ach:{},tot:{},mir:{},skins:{},keep:tune.keep?Object.fromEntries(Object.keys(KEEPS).filter(k=>k!=='wind').map(k=>[k,KEEPS[k][2].length])):{},unl:opt==='late'?Object.keys(BOON).filter(u=>BOON[u][2]):[]};store.set=()=>{};
  newRun(opt.startsWith('pair:')?opt.slice(5).split(',').map(x=>[x.slice(0,-1),+x.slice(-1)]):['second','late','tales'].includes(opt)?any([[['vesper',1],['bastion',0]],[['tallow',0],['bastion',1]],[['vesper',0],['tallow',0]],[['hex',0],['bastion',0]]]):[['vesper',0],['bastion',0]],opt==='hard'||!!tune.hard);RUN.first=!['second','late','tales'].includes(opt)&&!opt.startsWith('pair');let end=null;RUN.tries=0;toast=()=>{};
  endRun=win=>{end=win};
  while(end===null){const l=RUN.lvl;now=0;arm1();runFight();if(tune.from&&l<=PER)for(const f of G.foes)f.hp=n0(f.hp*.04);let k=0;while(end===null&&RUN.phase==='fight'&&k++<40000){step(1/20);for(let i=0;i<12;i++)await 0}if(k>=40000){stuck++;break}secs+=now;{const e=kindOf(l)==='elite'&&leader(RUN.enc);if(e){const x=EL1[e]=EL1[e]||[0,0,0,0];x[0]++;x[1]+=end!==null;x[2]+=100*G.log.hurt/IDS.reduce((a,i)=>a+stat(G.h[i],'hp'),0);x[3]+=G.log.turns}}(turnsAt[l]=turnsAt[l]||[]).push(G.log.turns);
   if(end!==null)break;
   if(RUN.phase==='prize'){if(l===LEVELS){end=true;break}if(!RUN.prize.step)takeRelic(any(RUN.prize.relics));if(RUN.prize.step==='swap')swapRelic(false);endPrize()}
   if(RUN.join)joinUp(any(RUN.join));if(RUN.team.length<3)buy(RUN.stock.findIndex(s=>s.k==='recruit'));if(RUN.picks){const u=RUN.picks[Math.random()*RUN.picks.length|0];takePick(RUN.picks.indexOf(u))}
   const frac=()=>RUN.team.reduce((a,i)=>a+RUN.hp[i]/maxHp(i),0)/RUN.team.length;(hpAt[l]=hpAt[l]||[]).push(frac());
   const idx=k=>RUN.stock.findIndex(s=>s.k===k&&!s.sold);if(frac()<.7)buy(idx('heal'));buy(idx('chest'));grab();if(kindOf(RUN.lvl+1)!=='normal'||frac()>.6)for(const s of[idx('up'),idx('boost')])buy(s);
   buy(idx('chest'));grab();if(RUN.omen)takeDusk(Math.random()*RUN.omen.length|0);climb();if(RUN.phase==='path')takeWay(tune.path===undefined?n%2:tune.path);if(RUN.phase==='cross'){const r=tune.road===undefined?frac()>.6?1:0:tune.road;takeRoad(r)}ways[n]=RUN.path;if(RUN.phase==='tale'){const o=EVENT[RUN.tale.id].o(RUN.tale.a);/* the bot walks away from events unless told otherwise */if(opt==='tales'&&frac()>.5)o[0].go();RUN.tale=null;RUN.phase='fight'}}
  res.push(end?99:RUN.lvl)}
 const w=res.filter(x=>x===99).length,past=res.filter(x=>x>PER).length,noon=res.filter(x=>x>NOON).length,by=[0,1].map(p=>res.filter((x,i)=>x>PER&&ways[i]===p)).map(l=>l.filter(x=>x===99).length+'/'+l.length),h={};for(const r of res)if(r<99)h[r]=(h[r]||0)+1;const av=o=>Object.entries(o).map(([k,v])=>k+':'+(v.reduce((a,b)=>a+b,0)/v.length).toFixed(k&&v[0]<1.01?2:0)).join(' ');
 return `parry ${pa} dodge ${dg} ${opt||'first'}: past the Bellwarden ${past}/${N}, past the Perennial ${noon}/${N}, win ${w}/${N}, by way ${by} | ended at ${JSON.stringify(h)} | min/run ${(secs/N/60).toFixed(0)} | hp ${av(hpAt)} | turns ${av(turnsAt)} | elites (met, lost, HP lost %, turns) ${Object.entries(EL1).map(([n,x])=>`${n} ${x[0]} ${x[1]} ${(x[2]/x[0]).toFixed(0)} ${(x[3]/x[0]).toFixed(0)}`).join('; ')} | stuck ${stuck}`}""".replace('@@B4', ' ' + BOT4)
with sync_playwright() as p:
    a = sys.argv[1:]; b, pg = setup(p, 320, 200)
    print(pg.evaluate(JS, [float(a[0]), float(a[1]), int(a[2]), a[3] if len(a) > 3 else '', json.loads(a[4]) if len(a) > 4 else {}]), pg.errs, flush=True); b.close()
