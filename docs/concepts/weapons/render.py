"""Draws the concept weapons with the built game's own rasteriser. usage: python3 render.py OUTDIR [sheet|page]"""
import sys, base64, json
from pathlib import Path
H = Path(__file__).resolve().parent; sys.path.insert(0, str(H.parents[2] / 'tests'))
from playwright.sync_api import sync_playwright
from harness import setup
O = Path(sys.argv[1]); mode = sys.argv[2] if len(sys.argv) > 2 else 'sheet'
SHEET = """()=>{const Z=4,rows=[];for(const[k,hs,ws]of SET12)for(const[w,n]of ws){const r=[[soloNew(k,w,1.1),n]];for(const h of hs)for(const p of h?['idle','slash']:['side','back','slash'])r.push([holdNew(h,w,p==='slash'&&h==='vigil'?'cast':p,.9),(h||'stand-in')+' '+p]);rows.push(r)}
 const c=document.createElement('canvas'),g=c.getContext('2d');const out=[];for(let a=0;a<rows.length;a+=4){c.width=1500;c.height=4*330;g.imageSmoothingEnabled=false;g.fillStyle='#8d3557';g.fillRect(0,0,c.width,c.height);rows.slice(a,a+4).forEach((r,y)=>{let x=0;for(const[s,l]of r){const z=s.width<100?(s.width>60?3.5:5):2.2;g.drawImage(s,x,y*330+18,s.width*z,s.height*z);g.fillStyle='#fff';g.font='15px sans-serif';g.fillText(l,x+6,y*330+15);x+=s.width<100?s.width*z:302}});out.push(c.toDataURL())}return out}"""
STRIPS = """()=>{const N=36,D={};const strip=f=>{const a=[...Array(N)].map((_,i)=>f(i/12)),c=document.createElement('canvas');c.width=a[0].width*N;c.height=a[0].height;const g=c.getContext('2d');a.forEach((s,i)=>g.drawImage(s,i*s.width,0));return[c.toDataURL(),a[0].width,a[0].height]};
 for(const[k,hs,ws]of SET12)for(const[w]of ws){D[w]={a:strip(t=>soloNew(k,w,t)),h:hs.flatMap(h=>(h?['idle',h==='vigil'?'cast':'slash']:['side','back','slash']).map(p=>[h,p,strip(t=>holdNew(h,w,p,t))]))}}return D}"""
with sync_playwright() as p:
    b, pg = setup(p); pg.evaluate('auto=false'); pg.add_script_tag(path=str(H / 'weapons.js'))
    if mode == 'sheet':
        for i, d in enumerate(pg.evaluate(SHEET)): (O / f'new{i+1}.png').write_bytes(base64.b64decode(d.split(',')[1]))
    else:
        (O / 'strips.json').write_text(json.dumps(pg.evaluate(STRIPS)))
    print('errors:', pg.errs); b.close()
