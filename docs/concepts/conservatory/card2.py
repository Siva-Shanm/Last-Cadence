import sys; sys.path.insert(0,'tests')
from playwright.sync_api import sync_playwright
from harness import setup
S='/tmp/concepts/'
with sync_playwright() as p:
    b,pg=setup(p,1600,1080); pg.evaluate('auto=false')
    for f in('heroes','lion','moves','noon','foes2','boss'): pg.add_script_tag(path=S+f+'.js')
    pg.evaluate("""async()=>{await document.fonts.ready;reset({foes:['perennial'],intro:'',mood:0});const c=document.createElement('canvas');c.width=1600;c.height=1080;const g=c.getContext('2d');const bg=g.createLinearGradient(0,0,0,1080);bg.addColorStop(0,'#0d3a34');bg.addColorStop(1,'#2c6e4c');g.fillStyle=bg;g.fillRect(0,0,1600,1080);g.imageSmoothingEnabled=false;
    const T=(s,x,y,z,col,al='center')=>{g.font=`${z}px ${getComputedStyle(document.body).fontFamily}`;g.textAlign=al;g.fillStyle=col;g.fillText(s,x,y)};
    const put=(h,n,x,y,z)=>{const s=new Spr(FW,FH);FDRAW[h](s,FP[h][n],1.3,{seed:0});s.done();g.drawImage(s.c,Math.round(x-OX*z),Math.round(y-OY*z),FW*z,FH*z)};
    g.fillStyle='rgba(0,0,0,.2)';g.fillRect(0,610,1600,470);
    const s=new Spr(W,H);drawBoss(s,2);s.done();const B1=new Spr(W,H);N.pet.forEach(p=>p.o=0);N.lamp=0;N.slump=.5;N.A.forEach((a,i)=>Object.assign(a,{x:N.x+(i?8:-8),y:N.y-70}));drawBoss(B1,2);B1.done();g.drawImage(s.c,205,0,195,205,790,25,585,615);g.drawImage(B1.c,215,60,170,145,1300,335,280,239);
    T('The Perennial',70,80,56,'#f4fff0','left');T('Boss, level 30. She wears the glasshouse as a gown.',70,115,21,'#ffb0c0','left');T('Asleep',1440,596,19,'#cfe8d0');
    put('topiary','idle',190,560,3);put('topiary','bidle',560,560,3);T('The Topiary',190,596,22,'#ffe98a');T('Cut back to the frame',560,596,19,'#cfe8d0');T('Elite, level 20',70,180,22,'#ffe98a','left');
    [['shearbill','Shearbill','strike'],['douser','Douser','cast'],['glazier','Glazier','cast'],['headgardener','The Head Gardener','wind']].forEach(([h,n,q],i)=>{const x=i?150+i*400:195;put(h,'idle',x,1010,h==='douser'?3:h==='shearbill'?3:2.7);if(i&&i<3)put(h,q,x+(h==='headgardener'?165:180),1010,1.7);T(n,x+(i===3?40:20),1055,22,'#f4fff0')});T('Elite, level 25',1560,650,20,'#ffe98a','right');
    c.style='position:fixed;left:0;top:0;z-index:99999';document.body.append(c)}""")
    pg.screenshot(path=S+'conservatory-cast.png'); print(pg.errs)
