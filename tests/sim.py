"""Plays 30 fights per setting with a bot and prints win rates. Rerun after any number changes."""
from playwright.sync_api import sync_playwright
from harness import setup
JS="""async([g,pa,dg,N])=>{auto=false;render=()=>{};ui=()=>{};mode='battle';paused=false;gear={vesper:g,bastion:g,hex:g};let w=0,t=0,st=0,sec=0,hp=0,fal=0,ph=[0,0,0,0];
 const f0=falter;falter=()=>{fal++;f0()};
 askFn=async u=>{const b=G.boss;for(const i of IDS){const c=G.h[i];if(c.alive&&c.e>=DEF[i].maxE&&(b.falter||i!=='vesper'||b.charge))return{k:'ult',c:i}}
  if(u.id==='vesper')return{k:G.sp>0?'skill':'basic'};if(u.id==='bastion')return{k:G.sp>1&&u.shield<60?'skill':'basic'};return{k:G.sp>2&&G.h.vesper.alive?'skill':'basic',t:G.h.vesper}};
 judge=(ti,red)=>{const r=Math.random();if(red)return r<Math.max(dg,pa)?'dodge':'hit';return r<pa?'parry':r<pa+dg?'dodge':(pa&&r<pa+dg+.15)?'miss':'hit'};
 for(let i=0;i<N;i++){fight();let k0=0;while(G.on&&k0++<60000){step(1/20);for(let k=0;k<10;k++)await 0}if(k0>=60000){st++;break}sec+=now;now=0;if(G.boss.hp<=0){w++;hp+=alive().length}else ph[G.boss.phase]++;t+=G.log.turns;for(let q=0;q<60;q++){step(1/20);for(let k=0;k<10;k++)await 0}}
 return `gear${g} parry ${pa} dodge ${dg}: win ${w}/${N} turns ${(t/N).toFixed(0)} min ${(sec/N/60).toFixed(1)} falters ${(fal/N).toFixed(1)} alive ${(hp/(w||1)).toFixed(1)} lossPhase ${ph.slice(1)} stuck ${st}`}"""
with sync_playwright() as p:
    for g in (0,1):
        for pa,dg in ((0,0),(0,.35),(.3,.4),(.9,.1)):
            b,pg=setup(p,320,200);
            print(pg.evaluate(JS,[g,pa,dg,30]),pg.errs,flush=True); b.close()
