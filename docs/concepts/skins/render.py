"""Draws the concept skins with the built game's own rasteriser. usage: python3 render.py OUTDIR [sheet|page]"""
import sys, base64, json
from pathlib import Path
H = Path(__file__).resolve().parent; sys.path.insert(0, str(H.parents[2] / 'tests'))
from playwright.sync_api import sync_playwright
from harness import setup
O = Path(sys.argv[1]); mode = sys.argv[2] if len(sys.argv) > 2 else 'sheet'
SHEET = """()=>{const out=[],P=['idle','wind','slash','strike','cast','hit','down'];for(let a=0;a<8;a+=2){const c=document.createElement('canvas'),g=c.getContext('2d');c.width=1680;c.height=1080;g.imageSmoothingEnabled=false;g.fillStyle='#8d3557';g.fillRect(0,0,1680,1080);g.fillStyle='#fff';g.font='15px sans-serif';
 SKINS.slice(a,a+2).forEach(([id,n],r)=>{const y=r*540;g.drawImage(skinShot(id,'idle',.8,0),0,y+20,350,280);g.drawImage(skinShot(id,'idle',.8),330,y-20,490,392);g.drawImage(skinShot(id,'slash',.8),750,y-20,490,392);g.drawImage(skinShot(id,'cast',1.4),1190,y-20,490,392);P.slice(1).forEach((p,i)=>g.drawImage(skinShot(id,p,.3+i*.4),i*280,y+330,263,210));g.fillText(id+': '+n,8,y+16)});out.push(c.toDataURL())}return out}"""
STRIPS = """()=>{const N=36,D={},strip=f=>{const a=[...Array(N)].map((_,i)=>f(i/12)),c=document.createElement('canvas');c.width=a[0].width*N;c.height=a[0].height;const g=c.getContext('2d');a.forEach((s,i)=>g.drawImage(s,i*s.width,0));return c.toDataURL()};
 for(const[id]of SKINS)D[id]={old:strip(t=>skinShot(id,'idle',t,0)),...Object.fromEntries(['idle','slash','cast'].map(p=>[p,strip(t=>skinShot(id,p,t))]))};return D}"""
with sync_playwright() as p:
    b, pg = setup(p); pg.evaluate('auto=false'); pg.add_script_tag(path=str(H / 'skins.js'))
    if mode == 'sheet':
        for i, d in enumerate(pg.evaluate(SHEET)): (O / f'skin{i+1}.png').write_bytes(base64.b64decode(d.split(',')[1]))
    else: (O / 'skins.json').write_text(json.dumps(pg.evaluate(STRIPS)))
    print('errors:', pg.errs); b.close()
