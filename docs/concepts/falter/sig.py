"""The two signature weapons, big, and in his hands. usage, from the repo root: sig.py OUT.png"""
import sys, base64; sys.path.insert(0, 'tests')
from playwright.sync_api import sync_playwright
from harness import setup
JS = """()=>{const N=NH,Z=5,c=document.createElement('canvas'),g=c.getContext('2d');c.width=2100;c.height=2*620;g.fillStyle='#2a1a3e';g.fillRect(0,0,c.width,c.height);
 const put=(s,x,y,z)=>{g.imageSmoothingEnabled=false;g.drawImage(s.c,x,y,s.w*z,s.h*z);g.globalCompositeOperation='lighter';g.globalAlpha=.45;g.filter=`blur(${z*2}px)`;g.drawImage(s.e,x,y,s.w*z,s.h*z);g.filter='none';g.globalAlpha=1;g.globalCompositeOperation='source-over'};
 ['eye','halves'].forEach((k,r)=>{const y=r*620;[[4,0,0],[10,1,1]].forEach(([n,hot,open],i)=>{const s=new Spr(130,76);N.sig[k](s,[k==='halves'?64:46,50],90,1.3,n,hot,open);s.done();put(s,10,y-130+i*(k==='halves'?330:290),5.2)});
  [['idle',0,0,4],['release',1,1,6]].forEach(([p,hot,open,n],i)=>{const s=new Spr(N.SW,N.SH),[f,P]=N.heroes.parry;f(s,P[p],1.3,{v:1,sig:k,hot,open,n});s.done();g.save();g.beginPath();g.rect(730+i*640,y,i?730:640,615);g.clip();put(s,730+i*640-(i?330:200),y-230,4.8);g.restore()})});return c.toDataURL()}"""
with sync_playwright() as p:
    b, pg = setup(p); pg.evaluate('auto=false')
    for n in ('heroes', 'signature'): pg.add_script_tag(path=f'docs/concepts/falter/{n}.js')
    open(sys.argv[1], 'wb').write(base64.b64decode(pg.evaluate(JS).split(',')[1])); print(pg.errs); b.close()
