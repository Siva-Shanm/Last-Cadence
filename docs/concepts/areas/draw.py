"""Concept pictures of the new areas. usage: draw.py OUT.png PLACE id:x:y[:flag],.. [time] [heroes] [scale]   or: draw.py OUT.png sheet id,id,.. [zoom] [ink]"""
import sys,base64,io
from pathlib import Path
D=Path(__file__).resolve().parent; sys.path.insert(0,str(D.parents[2]/'tests'))
from playwright.sync_api import sync_playwright
from harness import setup, HELP
def page(p,w=1200,h=675):
    b,pg=setup(p,w,h);pg.evaluate(HELP)
    pg.add_style_tag(content='body *{visibility:hidden!important} canvas{visibility:visible!important}')
    for f in ('kit.js','scene.js','station.js','town.js','station2.js','town2.js','anim.js','ult.js'):
        if (D/f).exists(): pg.add_script_tag(path=str(D/f))
    if pg.errs: print('ERR',pg.errs); sys.exit(1)
    return b,pg
def cast(a): return [dict(id=(q:=x.split(':'))[0],x=int(q[1]),y=int(q[2]),s=i*1.7,fly=len(q)>3 and q[3] in ('f','fly3'),rage=1 if 'rage' in q else 0,form=3 if 'fly3' in q else 0) for i,x in enumerate(a.split(','))] if a!='-' else []
if __name__=='__main__':
    a=sys.argv[1:]
    with sync_playwright() as p:
        if a[1]=='sheet':
            b,pg=page(p);z=int(a[3]) if len(a)>3 else 4
            d=pg.evaluate("""([ids,Z,ink])=>{const n=ids.length,bw=ink==='boss'?400:170,bh=ink==='boss'?225:140,c=document.createElement('canvas'),g=c.getContext('2d'),per=Math.min(n,3);c.width=bw*Z*per;c.height=bh*Z*Math.ceil(n/per);g.imageSmoothingEnabled=false;ids.forEach((id,i)=>{const X=i%per*bw*Z,Y=(i/per|0)*bh*Z;g.fillStyle=ink==='ink'?'#d8c8e8':'#6a4a80';g.fillRect(X,Y,bw*Z,bh*Z);const s=new Spr(W,H);CAST[id].draw(s,ink==='boss'?300:200,190,.6,{});s.done();if(ink==='ink')for(let k=0;k<1;k++){s.g.globalCompositeOperation='source-atop';s.g.fillStyle='#100818';s.g.fillRect(0,0,W,H)}g.drawImage(s.c,ink==='boss'?0:112,ink==='boss'?0:62,bw,bh,X,Y,bw*Z,bh*Z)});return c.toDataURL()}""",[a[2].split(','),z,a[4] if len(a)>4 else ''])
            Path(a[0]).write_bytes(base64.b64decode(d.split(',')[1]))
        else:
            b,pg=page(p);pg.evaluate("([p,l,h])=>{mute=true;stage(p,l,h)}",[a[1],cast(a[2]),(a[4].split(',') if len(a)>4 else ['vesper','bastion','hex'])]);pg.evaluate(f"run({float(a[3]) if len(a)>3 else 1.6})");pg.evaluate("for(let i=0;i<3;i++)render();live()");pg.screenshot(path=a[0])
        print(pg.errs);b.close()
