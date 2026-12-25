import sys; sys.path.insert(0,'tests')
from playwright.sync_api import sync_playwright
from harness import setup
D='docs/concepts/conservatory/'
with sync_playwright() as p:
    b,pg=setup(p,1620,1080); pg.evaluate('auto=false')
    pg.add_script_tag(path=D+'noon.js'); pg.add_script_tag(path=D+'keepers.js')
    pg.evaluate("""async()=>{await document.fonts.ready;const c=document.createElement('canvas');c.width=1620;c.height=1080;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#0d2e2a';g.fillRect(0,0,1620,1080);
    const H0=house(0),far=H0.c||H0,T=(s,x,y,z,col)=>{g.font=`${z}px ${getComputedStyle(document.body).fontFamily}`;g.textAlign='center';g.fillStyle=col;g.fillText(s,x,y)};if(H0.im)H0.g.putImageData(H0.im,0,0);
    [['Beekeeper','bee'],['Flower seller','flo'],['Botanist','bot']].forEach(([n,k],i)=>{const X=i*540;T(n,X+270,42,34,'#fff0b0');for(const v of[1,2]){const Y=60+(v-1)*510,s=new Spr(130,112);KEEP[k+v](s,.4);s.done();
      g.save();g.beginPath();g.rect(X+10,Y,520,448);g.clip();const gr=g.createLinearGradient(0,Y,0,Y+448);gr.addColorStop(0,'#fdf6c4');gr.addColorStop(1,'#8ccf9a');g.fillStyle=gr;g.fillRect(X+10,Y,520,448);g.globalAlpha=.55;g.drawImage(far,150+i*60,20,130,112,X+10,Y,520,448);g.globalAlpha=1;
      /* counter behind goods, in front of the body */
      const ct=document.createElement('canvas');ct.width=130;ct.height=112;const q=ct.getContext('2d');q.drawImage(s.c,0,0);g.drawImage(ct,X+10,Y,520,448);
      g.fillStyle='#1c0d1b';g.fillRect(X+10,Y+99*4,520,4);g.fillStyle='#e8bc84';g.fillRect(X+10,Y+100*4,520,8);g.fillStyle='#b87c4c';g.fillRect(X+10,Y+102*4,520,16);g.fillStyle='#6a3c28';g.fillRect(X+10,Y+106*4,520,24);g.restore();T(n+' '+v,X+270,Y+480,26,'#f4fff0')}});
    c.style='position:fixed;left:0;top:0;z-index:99999';document.body.append(c)}""")
    pg.screenshot(path=D+'shopkeepers.png'); print(pg.errs)
