"""The three shopkeepers to choose from. usage: keepers3.py OUTDIR [clip]"""
import sys,subprocess
from draw import *
out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True);clip=len(sys.argv)>2
with sync_playwright() as p:
    b,pg=page(p,800,450);pg.evaluate("()=>{mute=true;stage('station',[],['vesper'])}");pg.evaluate('run(1.6)');pg.evaluate("()=>{const c=mk(W,H);globalThis.BGP=c}")
    k=(D.parent/'conservatory/keepers.js').read_text();pg.evaluate('k=>{const e=document.createElement("script");e.textContent="(()=>{"+k+";globalThis.KEEP2=KEEP2})()";document.body.append(e)}',k);pg.add_script_tag(path=str(D/'keepers3.js'))
    pg.evaluate("()=>{IDS.forEach(i=>G.h[i].x=-500);for(let i=0;i<3;i++)render(.03)}");pg.screenshot(path=out/'_bg.png')
    bg='data:image/png;base64,'+base64.b64encode((out/'_bg.png').read_bytes()).decode()
    pg.set_viewport_size(dict(width=1680,height=600))
    pg.evaluate("""async bg=>{await document.fonts.ready;const im=new Image;im.src=bg;await im.decode();const c=document.createElement('canvas');c.width=1680;c.height=600;c.id='kk';c.style='visibility:visible!important;position:fixed;left:0;top:0;z-index:99999';document.body.append(c);const g=c.getContext('2d');g.imageSmoothingEnabled=false;
    const z=4,wd=130*z,hh=120*z,L=[['porter','1. The pile of luggage','Something in the hatbox is awake'],['cage','2. The birdcage','Keeps the last warm thing in the station'],['steeper','3. The Steeper','The one you liked, now with a tea trolley']],spr=L.map(()=>new Spr(130,120)),sam=new Spr(130,120);
    globalThis.drawK=t=>{g.fillStyle='#140c26';g.fillRect(0,0,1680,600);L.forEach(([k,n,d],i)=>{const X=30+i*550,Y=20,s=spr[i];g.save();g.beginPath();g.rect(X,Y,wd,hh);g.clip();g.drawImage(im,[250,470,330][i],60,260,240,X,Y,wd,hh);g.fillStyle='rgba(20,8,40,.62)';g.fillRect(X,Y,wd,hh);
      g.globalCompositeOperation='lighter';const r=g.createRadialGradient(X+60*z,Y+40*z,0,X+60*z,Y+40*z,90*z);r.addColorStop(0,'rgba(255,120,70,.34)');r.addColorStop(1,'rgba(255,80,90,0)');g.fillStyle=r;g.fillRect(X,Y,wd,hh);g.globalCompositeOperation='source-over';
      s.clear();(k==='steeper'?KEEP2.steeper:KEEP3[k])(s,t);s.done();const put=s=>{g.drawImage(s.c,X,Y,wd,hh);g.globalCompositeOperation='lighter';g.globalAlpha=.55;g.filter='blur(9px)';g.drawImage(s.e,X,Y,wd,hh);g.filter='none';g.globalAlpha=1;g.globalCompositeOperation='source-over'};
      if(k==='steeper'){const q=s.c.getContext('2d');q.clearRect(99,90,31,20);sam.clear();samovar(sam,t);sam.done()}put(s);if(k==='steeper')put(sam);
      for(const[a,h,q]of[[104,1,'#1c0d1b'],[105,2,'#e0a060'],[107,4,'#96502e'],[111,9,'#3a1830']]){g.fillStyle=q;g.fillRect(X,Y+a*z,wd,h*z)}g.restore();g.textAlign='center';g.fillStyle='#ffd27c';g.font='400 34px "Jersey 20"';g.fillText(n,X+wd/2,Y+hh+42);g.fillStyle='#e6d4f0';g.font='400 24px "Jersey 20"';g.fillText(d,X+wd/2,Y+hh+72)})};drawK(.6)}""",bg)
    pg.screenshot(path=out/'keepers.png')
    if clip:
        (out/'_k').mkdir(exist_ok=True)
        for i in range(120):pg.evaluate(f'drawK({i/20})');pg.screenshot(path=out/f'_k/{i:03}.png')
        subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate','20','-i',out/'_k/%03d.png','-pix_fmt','yuv420p','-crf','18',out/'keepers.mp4'],check=True)
    print(pg.errs);b.close()
