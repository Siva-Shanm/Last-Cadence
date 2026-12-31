"""Draws the bows and polearms held by the new heroes. usage, from the repo root: bows.py OUTDIR [sheet|page]"""
import sys,base64,json; sys.path.insert(0,'tests')
from pathlib import Path
from playwright.sync_api import sync_playwright
from harness import setup
O=Path(sys.argv[1]); mode=sys.argv[2] if len(sys.argv)>2 else 'sheet'
HOLD="k=>BO.BOWS[k]?[['archer','idle'],['archer','draw'],['warden','idle'],['warden','draw']]:[['parry','idle'],['parry','cut'],['jelly','idle'],['jelly','stab']]"
SHEET="""()=>{const H=%s,out=[];for(const L of[Object.keys(BO.BOWS),Object.keys(BO.POLES)]){const c=document.createElement('canvas');c.width=1960;c.height=L.length*360;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#8d3557';g.fillRect(0,0,c.width,c.height);L.forEach((k,y)=>{g.drawImage(BO.alone(k,.75),0,y*360,300,360);g.drawImage(BO.alone(k,2.6),300,y*360,300,360);H(k).forEach(([w,p],i)=>g.drawImage(BO.held(w,k,p,1.5),30,0,170,176,600+i*340,y*360,340,352))});out.push(c.toDataURL())}return out}"""%HOLD
STRIPS="""()=>{const H=%s,F=36,D={},strip=(f,x,w)=>{const c=document.createElement('canvas');c.width=w*F;const g=c.getContext('2d');for(let i=0;i<F;i++){const s=f(i/12);const y=x?32:0,h=s.height-y;if(!i)c.height=h;g.drawImage(s,x,y,w,h,i*w,0,w,h)}return[c.toDataURL('image/webp',1),w,c.height]};
 for(const k of[...Object.keys(BO.BOWS),...Object.keys(BO.POLES)])D[k]={a:strip(t=>BO.alone(k,t),0,100),h:H(k).map(([w,p])=>[w,p,strip(t=>BO.held(w,k,p,t),30,170)])};for(const w of['parry','archer','warden','jelly'])D['sig-'+w]=strip(t=>BO.sig(w,t),30,170);return D}"""%HOLD
with sync_playwright() as p:
    b,pg=setup(p); pg.evaluate('auto=false')
    for f in('falter/heroes','falter/signature','weapons/weapons','weapons/bows'): pg.add_script_tag(path=f'docs/concepts/{f}.js')
    if mode=='sheet':
        for i,d in enumerate(pg.evaluate(SHEET)): (O/f'bows{i+1}.png').write_bytes(base64.b64decode(d.split(',')[1]))
    else: (O/'strips.json').write_text(json.dumps(pg.evaluate(STRIPS)))
    print('errors:',pg.errs); b.close()
