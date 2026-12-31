"""Test view: every pose on one sheet. usage, from the repo root: python3 docs/concepts/falter/draw.py OUT.png [scale] [hero]"""
import sys, base64; sys.path.insert(0, 'tests')
from playwright.sync_api import sync_playwright
from harness import setup
JS = """([Z,only])=>{const N=NH,L=[['parry','idle',{}],['parry','guard',{}],['parry','release',{hot:1}],['parry','cut',{}],['parry','idle',{v:1}],['parry','release',{v:1,hot:1}],
 ['archer','idle',{}],['archer','draw',{}],['archer','air',{hot:1,mask:2}],['archer','idle',{v:1}],['archer','draw',{v:1}],['warden','idle',{}],['warden','draw',{}],['warden','idle',{v:1}],['warden','draw',{v:1}],
 ['jelly','idle',{}],['jelly','stab',{fill:.95}],['noble','idle',{}],['noble','stab',{fill:.95}]].filter(l=>!only||l[0]===only);
 const c=document.createElement('canvas'),g=c.getContext('2d'),C=Math.min(3,L.length);c.width=C*N.SW*Z;c.height=Math.ceil(L.length/C)*N.SH*Z;g.fillStyle='#5a4a6e';g.fillRect(0,0,c.width,c.height);g.imageSmoothingEnabled=false;
 L.forEach(([h,p,o],i)=>{const s=new Spr(N.SW,N.SH),[f,P]=N.heroes[h];f(s,P[p],1.3,o);s.done();const x=i%C*N.SW*Z,y=(i/C|0)*N.SH*Z;g.drawImage(s.c,x,y,N.SW*Z,N.SH*Z)});return c.toDataURL()}"""
with sync_playwright() as p:
    b, pg = setup(p); pg.evaluate('auto=false'); pg.add_script_tag(path='docs/concepts/falter/heroes.js')
    a = sys.argv
    open(a[1], 'wb').write(base64.b64decode(pg.evaluate(JS, [int(a[2]) if len(a) > 2 else 2, a[3] if len(a) > 3 else '']).split(',')[1])); print(pg.errs); b.close()
