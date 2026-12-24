"""Practice Bellwarden only: plays N fights per setting with a bot. Whole runs: run_sim.py.
usage: sim.py [N]"""
import subprocess, sys
from playwright.sync_api import sync_playwright
from harness import setup
JS = """async([g,pa,dg,N])=>{auto=false;render=()=>{};ui=()=>{};buildFoes=()=>{};build=()=>{};mode='battle';practice=true;IDS=['vesper','bastion','hex'];for(const i of ALL)gear[i]=g;let w=0,t=0,st=0,sec=0;const ph=[0,0,0,0];
 askFn=async u=>{const b=G.boss;for(const i of IDS){const c=G.h[i];if(c.alive&&c.e>=DEF[i].maxE&&(b.falter||i!=='vesper'||b.charge))return{k:'ult',c:i}}
  if(u.id==='vesper')return{k:G.sp>0?'skill':'basic'};if(u.id==='bastion')return{k:G.sp>1&&u.shield<60?'skill':'basic'};const v=alive().find(a=>a.id==='vesper')||alive().find(a=>a!==u);return{k:G.sp>2&&v?'skill':'basic',t:v}};
 judge=(ti,type)=>{const r=Math.random();if(type===1)return r<Math.max(dg,pa)?'dodge':'hit';return r<pa?'parry':r<pa+dg?'dodge':(pa&&r<pa+dg+.12)?'miss':'hit'};
 for(let i=0;i<N;i++){now=0;fight(BELL);let k=0;while(G.on&&k++<60000){step(1/20);for(let j=0;j<12;j++)await 0}if(k>=60000){st++;continue}sec+=now;if(G.boss.hp<=0)w++;else ph[G.boss.phase]++;t+=G.log.turns}
 return `weapons ${g} parry ${pa} dodge ${dg}: win ${w}/${N} turns ${(t/N).toFixed(0)} loss by phase ${ph.slice(1)} stuck ${st}`}"""
if len(sys.argv) > 2:
    with sync_playwright() as p:
        b, pg = setup(p, 320, 200); print(pg.evaluate(JS, [float(a) if '.' in a else int(a) for a in sys.argv[1:]]), pg.errs, flush=True); b.close()
else:
    n = sys.argv[1] if len(sys.argv) > 1 else '100'
    jobs = [[g, a, d, n] for g in '01' for a, d in (('0', '0'), ('0', '.35'), ('.3', '.4'), ('.6', '.3'))]
    for i in range(0, 8, 4):  # four browsers at a time
        ps = [subprocess.Popen([sys.executable, __file__, *j]) for j in jobs[i:i + 4]]
        if any([q.wait() for q in ps]): sys.exit(1)
