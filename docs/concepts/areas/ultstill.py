"""Stills of the ultimate. usage: ultstill.py OUT.png t,t,t,.."""
import sys,subprocess
from draw import *
T=[float(x) for x in sys.argv[2].split(',')]
with sync_playwright() as p:
    b,pg=page(p,800,450);pg.evaluate("()=>{mute=true;stage('night',[{id:'train2',x:296,y:190,s:0,set:'fly',tall:110,form:3,fly:true}],['vesper','bastion','hex']);label()}");pg.evaluate("run(1);playC(onStage[0],'ult')");u=0;f=[]
    for i,t in enumerate(T):
        while u<t-.001:pg.evaluate("run(.04)");u=pg.evaluate("now-onStage[0].t0")
        pg.evaluate("render(.03)");n=f'{sys.argv[1]}.{i:02}.png';pg.screenshot(path=n)
    print(pg.errs);b.close()
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',sys.argv[1]+'.%02d.png','-vf',f'tile=2x{(len(T)+1)//2}','-frames:v','1',sys.argv[1]])
