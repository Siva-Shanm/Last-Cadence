"""Draws Vesper as she is, A and B, in five poses, next to each other. render.py OUT.png, after bash build.sh"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[3] / 'tests'))
from playwright.sync_api import sync_playwright
from harness import setup
with sync_playwright() as p:
    b, pg = setup(p, 1810, 1160); pg.add_script_tag(path=str(Path(__file__).with_name('touchup.js')))
    pg.evaluate("""()=>{auto=false;const old=HERO.vesper,c=document.createElement('canvas'),Z=5,cw=335,rh=350;c.width=1810;c.height=3*rh+60;c.id='sheet';const q=c.getContext('2d');q.imageSmoothingEnabled=false;q.fillStyle='#2b1830';q.fillRect(0,0,c.width,c.height);
     q.font='26px "Jersey 20"';q.textAlign='center';const P5=['idle','wind','strike','guard','cast'];P5.forEach((n,i)=>{q.fillStyle='#ffd98a';q.fillText({idle:'Waiting',wind:'Winding up',strike:'Strike',guard:'Guard',cast:'Cast'}[n],150+130+i*cw-20,34)});
     [['Now',old],['A',VESPER('A')],['B',VESPER('B')]].forEach(([n,f],r)=>{q.fillStyle=r%2?'#ffeedd0c':'#0000';q.fillRect(0,50+r*rh,c.width,rh);q.fillStyle='#ffeedd';q.font='44px "Jacquard 24"';q.fillText(n,62,50+r*rh+rh/2);P5.forEach((k,i)=>{const s=new Spr(144,112);f(s,POSE.vesper[k],.6);s.done();q.drawImage(s.c,20,16,76,76,120+i*cw,50+r*rh+6,76*4.4,76*4.4)})});
     document.body.innerHTML='';document.body.style.cssText='margin:0;background:#2b1830;overflow:auto';document.body.append(c)}""")
    pg.locator('#sheet').screenshot(path=sys.argv[1]); b.close()
