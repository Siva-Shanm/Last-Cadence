"""Can any team beat both bosses? Ordinary builds: no Keepsakes, first weapons, what a bot picks up on the way, full HP at the door (the pot before a boss heals to full).
usage: bosses.py [RUNS] [PARRY] [DODGE] [hard] [JSON for TUNE]. Without arguments it is a test: a player who parries 30% and dodges 40% has to win with every starter team."""
import os, sys, json
from concurrent.futures import ProcessPoolExecutor
from playwright.sync_api import sync_playwright
from harness import setup, BOT4
JS = """async([pa,dg,N,opt,tune])=>{if(tune.no)for(const i of tune.no)ALL.splice(ALL.indexOf(i),1);if(tune.EMBER)Object.assign(EMBER,tune.EMBER);for(const[k,o]of[["OCE",OCE],["SAG",SAG],["HAR",HAR],["VEL",VEL]])if(tune[k])Object.assign(o,tune[k]);if(tune.st)for(const i in tune.st)Object.assign(DEF[i].st,tune.st[i]);if(tune.edge)RULE.edge=tune.edge;if(tune.MEND)Object.assign(MEND,tune.MEND);if(tune.shield)RULE.shield=tune.shield;Object.assign(TUNE,tune);auto=false;render=()=>{};ui=()=>{};buildFoes=()=>{};build=()=>{};showCamp=()=>{};showTale=()=>{};endScreen=()=>{};
 const grab=()=>{if(RUN.loot)takeLoot(Math.max(0,RUN.loot.findIndex(x=>x[2]&&RUN.gear[x[0]]===x[1])))},arm1=()=>{if(tune.w)for(const i of roster())if(tune.w[i]!==undefined&&RUN.gear[i]!==tune.w[i]){RUN.own[i][tune.w[i]]=1;equip(i,tune.w[i])}};
 const res=[],ways=[],hpAt={},turnsAt={},T0=[];let stuck=0,secs=0;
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
 const out=[];for(const[boss,team]of tune.jobs){let w=0,down=0,tot=0;for(let n=0;n<N;n++){
  META={...freshMeta(),runs:3,wins:1,gold:1,mile:LEVELS+1,known:Object.fromEntries(ALL.map(i=>[i,[1,0]]))};store.set=()=>{};toast=()=>{};let end=null;endRun=x=>{end=x};
  newRun(team.slice(0,2).map(i=>[i,GEN[i]]),opt==='hard');RUN.teach=null;RUN.tries=0;gain(team[2]);enlist(team[2]);const LAST=boss==='bell'?PER:boss==='perennial'?NOON:boss==='duskwyrm'?LEVELS:+(boss.split('@')[1]||21);/* 'ringer,clapper@10' is a group, met on that level */
  const frac=()=>RUN.team.reduce((a,i)=>a+RUN.hp[i]/maxHp(i),0)/3,idx=k=>RUN.stock.findIndex(s=>s.k===k&&!s.sold);
  for(let l=1;l<LAST;l++){useRun();RUN.lvl=l;reset({foes:['clapper']});for(const c of alive())c.hp=stat(c,'hp')*(.45+Math.random()*.4);afterFight(true);
   if(RUN.phase==='prize'){if(!RUN.prize.step)takeRelic(any(RUN.prize.relics));if(RUN.prize.step==='swap')swapRelic(false);endPrize()}
   RUN.join=null;if(RUN.picks)takePick(Math.random()*RUN.picks.length|0);if(frac()<.7)buy(idx('heal'));buy(idx('chest'));grab();if(kindOf(l+1)!=='normal'||frac()>.6)for(const x of[idx('up'),idx('boost')])buy(x);buy(idx('chest'));grab();if(l<LAST-1)RUN.boosts=[];if(l===PER){RUN.chosen=1;RUN.path=n%2}RUN.tale=null}
  RUN.lvl=LAST;RUN.next=null;RUN.enc=boss.split('@')[0].split(',');RUN.phase='fight';arm1();for(const i of RUN.team)RUN.hp[i]=maxHp(i);now=0;runFight();let k=0;while(end===null&&RUN.phase==='fight'&&k++<40000){step(1/20);for(let i=0;i<12;i++)await 0}tot+=tune.foeTurns?G.foes.reduce((a,f)=>a+f.turns,0):G.log.turns;
  if(end!==false)w++;else down+=G.foes[0].hp/G.foes[0].max}
  out.push([boss,team.join('+'),w/N,w<N?Math.round(down/(N-w)*100):0,Math.round(tot/N)])}
 return out}""".replace('@@B4', ' ' + BOT4)
T = 'vesper+bastion+hex vesper+hex+tallow vesper+hex+ode vesper+bastion+tallow maul+hex+vigil fathom+vigil+tallow vesper+ode+fathom hex+ode+maul fathom+ode+bastion maul+bastion+vigil ocellus+bastion+hex ocellus+velella+hex sagitta+harrow+velella sagitta+bastion+hex sagitta+harrow+tallow ocellus+sagitta+bastion vesper+harrow+velella maul+harrow+velella'.split()
if os.environ.get('TEAMS'): T = os.environ['TEAMS'].split()
FLOOR = {('perennial', 'vesper+bastion+hex'): .6, ('perennial', 'vesper+hex+tallow'): .6, ('perennial', 'vesper+hex+ode'): .45, ('perennial', 'vesper+bastion+tallow'): .7}


def part(a):
    jobs, n, pa, dg, opt, tune = a
    with sync_playwright() as p:
        b, pg = setup(p, 320, 200); r = pg.evaluate(JS, [pa, dg, n, opt, {**tune, 'jobs': jobs}]); assert not pg.errs, pg.errs; b.close()
    return r


if __name__ == '__main__':
    a = sys.argv[1:]; n = int(a[0]) if a else 60; pa = float(a[1]) if len(a) > 1 else .3; dg = float(a[2]) if len(a) > 2 else .4; opt = a[3] if len(a) > 3 else ''; tune = json.loads(a[4]) if len(a) > 4 else {}
    jobs = [[b, t.split('+')] for b in os.environ.get('BOSSES', 'bell perennial duskwyrm').split() for t in T]
    with ProcessPoolExecutor(4) as ex: r = [x for l in ex.map(part, [(jobs[i::4], n, pa, dg, opt, tune) for i in range(4)]) for x in l]
    got = {(b, t): w for b, t, w, _, _ in r}
    print('wins out of 100, HP the boss had left when it won, turns')
    for t in T: print(f'{t:26}' + ''.join(f'  {b} {w * 100:3.0f} ({d:2}% left, {k:3} turns)' for b, t2, w, d, k in sorted(r) if t2 == t))
    if not a:
        for (b, t), f in FLOOR.items(): assert got[b, t] >= f, f'{t} against {b}: {got[b, t]:.2f}, wanted {f}'
        assert all(w >= (.12 if t == 'ocellus+velella+hex' else .25) for (b, t), w in got.items()), 'some team has no real chance'
        print('bosses ok')
