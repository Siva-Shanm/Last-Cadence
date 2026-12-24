"""Seeded Bellwarden fights must match golden.json, recorded from the original one-boss code.
Run with --record only to accept a deliberate change to the old rules."""
import json, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from harness import setup
F = Path(__file__).with_name('golden.json')
JS = """async([seed,g,pa,dg])=>{auto=false;render=()=>{};ui=()=>{};mode='battle';paused=false;
 if(typeof RULE!=='undefined')Object.assign(RULE,RULE_OLD);
 for(const i of ['vesper','bastion','hex'])gear[i]=g;
 let s=seed;Math.random=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const T=[],snap=u=>{const b=G.boss;T.push([u,Math.round(b.hp),+b.cad.toFixed(2),b.phase,G.sp,...['vesper','bastion','hex'].flatMap(i=>[Math.round(G.h[i].hp),+G.h[i].e.toFixed(1)])].join(' '))};
 askFn=async u=>{snap(u.id);const b=G.boss;for(const i of IDS){const c=G.h[i];if(c.alive&&c.e>=DEF[i].maxE&&(b.falter||i!=='vesper'||b.charge))return{k:'ult',c:i}}
  if(u.id==='vesper')return{k:G.sp>0?'skill':'basic'};if(u.id==='bastion')return{k:G.sp>1&&u.shield<60?'skill':'basic'};return{k:G.sp>2&&G.h.vesper.alive?'skill':'basic',t:G.h.vesper}};
 judge=(ti,red)=>{const r=Math.random();if(red)return r<Math.max(dg,pa)?'dodge':'hit';return r<pa?'parry':r<pa+dg?'dodge':(pa&&r<pa+dg+.15)?'miss':'hit'};
 fight();let k=0;while(G.on&&k++<60000){step(1/20);for(let i=0;i<12;i++)await 0}snap('end');return T}"""
CASES = [[1,0,0,0],[2,0,.3,.4],[3,0,.9,.1],[4,1,0,.35],[5,1,.3,.4],[6,1,.6,.2]]
with sync_playwright() as p:
    out = []
    for c in CASES:
        b, pg = setup(p, 320, 200); out.append(pg.evaluate(JS, c)); assert not pg.errs, pg.errs; b.close()
if '--record' in sys.argv:
    F.write_text(json.dumps(out, indent=0)); print('recorded', [len(o) for o in out])
else:
    old = json.loads(F.read_text())
    for c, a, b in zip(CASES, old, out):
        for i, (x, y) in enumerate(zip(a, b)): assert x == y, f'case {c} turn {i}: was {x} | now {y}'
        assert len(a) == len(b), f'case {c}: length {len(a)} vs {len(b)}'
    print('golden: all', len(CASES), 'fights identical', [len(o) for o in out])
