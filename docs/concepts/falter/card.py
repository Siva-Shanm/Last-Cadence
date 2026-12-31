"""The still picture: all versions up close, and everyone next to today's heroes. usage, from the repo root: card.py OUT.png"""
import sys, base64; sys.path.insert(0, 'tests')
from playwright.sync_api import sync_playwright
from harness import setup
JS = """async()=>{await document.fonts.ready;const N=NH,Z=5,c=document.createElement('canvas');c.width=2240;c.height=1880;const g=c.getContext('2d');const l=g.createLinearGradient(0,0,0,1880);l.addColorStop(0,'#241638');l.addColorStop(1,'#5a3350');g.fillStyle=l;g.fillRect(0,0,2240,1880);g.imageSmoothingEnabled=false;
 const font=getComputedStyle(document.body).fontFamily,T=(s,x,y,z,col)=>{g.font=`${z}px ${font}`;g.textAlign='center';g.fillStyle=col;g.fillText(s,x,y)};
 const put=(s,x,y,z,ox,oy)=>{g.imageSmoothingEnabled=false;g.drawImage(s.c,Math.round(x-ox*z),Math.round(y-oy*z),s.w*z,s.h*z);g.globalCompositeOperation='lighter';g.filter=`blur(${z*2}px)`;g.globalAlpha=.5;g.drawImage(s.e,Math.round(x-ox*z),Math.round(y-oy*z),s.w*z,s.h*z);g.filter='none';g.globalAlpha=1;g.globalCompositeOperation='source-over'};
 [['parry',1,'Parry DPS, 1','eye'],['parry',1,'Parry DPS, 2','halves'],['archer',0,'Falter DPS, A'],['archer',1,'Falter DPS, B'],['warden',0,'Falter support, A'],['warden',1,'Falter support, B'],['jelly',0,'Half healer, A'],['noble',0,'Half healer, B']].forEach(([h,v,n,sig],i)=>{const x=300+i%4*550,y=(i/4|0)*690+590,s=new Spr(N.SW,N.SH),[f,P]=N.heroes[h];g.fillStyle='rgba(12,6,20,.35)';g.fillRect(x-262,y-552,524,646);g.fillStyle='rgba(12,6,20,.5)';g.fillRect(x-262,y,524,94);f(s,P.idle,1.3,{v,n:4,fill:.6,sig});s.done();put(s,x-(h==='warden'?40:h==='parry'?-5:10),y,h==='warden'?5.4:6,N.X0,N.GY);T(n,x,y+62,40,'#ffe9c4')});
 const y=1760,B=3;g.fillStyle='rgba(12,6,20,.5)';g.fillRect(38,y,2164,86);ALL.forEach((id,i)=>{const s=new Spr(130,100);gear[id]=0;HERO[id](s,POSE[id].idle,.7);s.done();put(s,150+i*165,y,B,60,90);T(DEF[id].name,150+i*165,y+52,26,'#cdb8cf')});
 [['parry',1,'eye'],['archer',0,'New'],['warden',0,'New'],['jelly',0,'New']].forEach(([h,v,sig],i)=>{const s=new Spr(N.SW,N.SH),[f,P]=N.heroes[h];f(s,P.idle,1.3,{v,n:4,sig:h==='parry'?sig:0});s.done();const x=1490+i*200;put(s,x,y,B,N.X0,N.GY);T(['Parry DPS','Falter DPS','Support','Half healer'][i],x,y+52,26,'#ffe9c4')});return c.toDataURL()}"""
with sync_playwright() as p:
    b, pg = setup(p); pg.evaluate('auto=false'); [pg.add_script_tag(path=f'docs/concepts/falter/{n}.js') for n in ('heroes', 'signature')]
    open(sys.argv[1], 'wb').write(base64.b64decode(pg.evaluate(JS).split(',')[1])); print(pg.errs); b.close()
