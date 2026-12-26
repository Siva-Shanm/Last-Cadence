import sys; sys.path.insert(0,'tests')
from playwright.sync_api import sync_playwright
from harness import setup
D='docs/concepts/conservatory/'
with sync_playwright() as p:
    b,pg=setup(p,2220,600); pg.evaluate('auto=false')
    pg.add_script_tag(path=D+'noon.js'); pg.add_script_tag(path=D+'keepers.js')
    pg.evaluate("""async()=>{await document.fonts.ready;const c=document.createElement('canvas');c.width=2220;c.height=600;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#0a1c1c';g.fillRect(0,0,2220,600);
    const H1=house(0),far=H1.c||H1,T=(s,x,y,z,col)=>{g.font=`${z}px ${getComputedStyle(document.body).fontFamily}`;g.textAlign='center';g.fillStyle=col;g.fillText(s,x,y)};if(H1.im)H1.g.putImageData(H1.im,0,0);
    const panel=(k,X,Y,z,name,sub,i)=>{const w=130*z,h=120*z;g.save();g.beginPath();g.rect(X,Y,w,h);g.clip();const old=k==='verger',gr=g.createLinearGradient(0,Y,0,Y+h);for(const[a,q]of(old?[[0,'#22101f'],[1,'#7a3a4b']]:[[0,'#0f3834'],[.6,'#2c6e54'],[1,'#69a868']]))gr.addColorStop(a,q);g.fillStyle=gr;g.fillRect(X,Y,w,h);
     if(!old){g.globalAlpha=.35;g.drawImage(far,150+i*60,30,130,120,X,Y,w,h);g.globalAlpha=1}
     g.globalCompositeOperation='lighter';g.fillStyle=old?'#ff9a45':'#ffe98a';for(const[a,d]of[[.10,0],[.07,30]]){g.globalAlpha=a;g.beginPath();g.moveTo(X+(70+d)*z,Y);g.lineTo(X+(100+d)*z,Y);g.lineTo(X+(50+d)*z,Y+h);g.lineTo(X+(-10+d)*z,Y+h);g.fill()}g.globalAlpha=1;g.globalCompositeOperation='source-over';
     let s;if(old){s=drawVerger(.4);g.drawImage(s.c,X+10*z,Y+7*z,110*z,100*z)}else{s=new Spr(130,120);KEEP2[k](s,.4);s.done();g.drawImage(s.c,X,Y,w,h);g.globalCompositeOperation='lighter';g.globalAlpha=.6;g.filter=`blur(${2.5*z}px)`;g.drawImage(s.e,X,Y,w,h);g.filter='none';g.globalAlpha=1;g.globalCompositeOperation='source-over'}
     for(const[a,n,q]of[[104,1,'#1c0d1b'],[105,2,'#c98a5a'],[107,4,'#8a4d36'],[111,9,'#3a1d22']]){g.fillStyle=q;g.fillRect(X,Y+a*z,w,n*z)}g.restore();T(name,X+w/2,Y+h+34,28,'#ffe9a6');T(sub,X+w/2,Y+h+62,20,'#bfe0cc')};
    panel('potter',20,20,4,'1. The Potter','Flowerpot hat, moss beard, snail',0);panel('seeds',560,20,4,'2. The Seedkeeper','Leaf hood, glasses, a wall of seed drawers',1);panel('steeper',1100,20,4,'3. The Steeper','Mushroom hat, sleepy eyes, always pouring tea',2);panel('verger',1680,20,4,'The Belfry shopkeeper','Already in the game, for comparison',0);
    c.style='position:fixed;left:0;top:0;z-index:99999';document.body.append(c)}""")
    pg.screenshot(path=D+'shopkeepers.png'); print(pg.errs)
