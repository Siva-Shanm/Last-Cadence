"""Contact sheet of the new elites. usage: draw.py OUT.png [id ...], from anywhere, after build.sh"""
import sys,base64
from pathlib import Path
D=Path(__file__).resolve().parent; sys.path.insert(0,str(D.parents[2]/'tests'))
from playwright.sync_api import sync_playwright
from harness import setup
ids=sys.argv[2:] or ['founder','winder','vivarium','orchid']
with sync_playwright() as p:
    b,pg=setup(p); pg.evaluate('auto=false'); pg.add_script_tag(path=str(D/'elites.js'))
    d=pg.evaluate("""ids=>{const Z=3,n=Math.max(...ids.map(i=>Object.keys(FP[i]).length)),c=document.createElement('canvas'),g=c.getContext('2d');c.width=170*Z*n;c.height=130*Z*ids.length;g.imageSmoothingEnabled=false;ids.forEach((id,r)=>{g.fillStyle=r%4<2?'#8d4a5c':'#3d7a66';g.fillRect(0,r*130*Z,c.width,130*Z);Object.keys(FP[id]).forEach((q,i)=>{const s=new Spr(FW,FH);FDRAW[id](s,FP[id][q],.7,{seed:0,v:0});s.done();g.drawImage(s.c,i*170*Z,r*130*Z,170*Z,130*Z);g.fillStyle='#fff';g.font='16px sans-serif';g.fillText(id+' '+q,i*170*Z+8,r*130*Z+20)})});return c.toDataURL()}""",ids)
    Path(sys.argv[1]).write_bytes(base64.b64decode(d.split(',')[1])); print(pg.errs); b.close()
