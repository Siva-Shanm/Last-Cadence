"""Renders every sprite to PNG sheets for eyeballing. usage: sheet.py OUTDIR"""
import sys, base64
from playwright.sync_api import sync_playwright
from harness import setup
O = sys.argv[1]
JS = """(kind)=>{const Z=kind==='items'?3:2,c=document.createElement('canvas'),g=c.getContext('2d');const cell=(list,w,h,cols,draw)=>{c.width=cols*w*Z;c.height=Math.ceil(list.length/cols)*h*Z;g.imageSmoothingEnabled=false;g.fillStyle='#8d3557';g.fillRect(0,0,c.width,c.height);list.forEach((it,i)=>{const s=draw(it);g.drawImage(s,(i%cols)*w*Z,(i/cols|0)*h*Z,w*Z,h*Z);if(s.lab){g.fillStyle='#fff';g.font='14px sans-serif';g.fillText(s.lab,(i%cols)*w*Z+4,(i/cols|0)*h*Z+14)}})};
 if(kind.startsWith('foes')){const ids=kind==='foes1'?['clapper','ringer','cantor']:['treble','tenor','precentor'],L=[];for(const id of ids)for(const v of FOE[id].vname?[0,1]:[0])for(const p of['idle','wind','hang','strike','hit','falter','dead'])L.push([id,v,p]);
  cell(L,FW,FH,7,([id,v,p])=>{const s=new Spr(FW,FH);if(FP[id][p])FDRAW[id](s,FP[id][p],.7,{seed:0,v,solo:kind==='foes2'&&(p==='strike'||p==='hit')});s.done();s.c.lab=id+(v?'*':'')+' '+p;return s.c})}
 if(kind==='heroes'){const L=[];for(const id of ALL)for(const k of[0,1,2,3,4])for(const p of['idle','wind','strike','slash','guard','cast','down'])L.push([id,k,p]);cell(L,130,100,7,([id,k,p])=>{gear[id]=k;const s=new Spr(130,100);HERO[id](s,POSE[id][p],.7);s.done();return s.c})}
 if(kind==='items'){const L=Object.keys(ITEM).filter(k=>k!=='chest').map(k=>[ITEM[k],k]);for(const o of[0,.45,1])L.push([s=>ITEM.chest(s,o),'chest '+o]);for(const m in MARK)L.push([MARK[m],m]);for(const h of ALL)for(const k of[0,1,2,3,4])L.push(['w:'+h+':'+k,h+k]);
  const im=[];cell(L,44,44,10,([f,n])=>{const s=new Spr(44,44);if(typeof f==='string'){const[,h,k]=f.split(':');if(h==='bastion')WEAP.bastion[k](s,[11,34],[23,21],137,.6);else if(h==='tallow')WEAP.tallow[k](s,[22,6],0,.6);else WEAP[h][k](s,h==='vesper'?[10,34]:[14,31],135,1.1)}else f(s);s.done();s.c.lab=n;return s.c})}
 return c.toDataURL()}"""
with sync_playwright() as p:
    b, pg = setup(p); pg.evaluate('auto=false')
    for k in ('foes1', 'foes2', 'heroes', 'items'):
        open(f'{O}/{k}.png', 'wb').write(base64.b64decode(pg.evaluate(JS, k).split(',')[1]))
    print(pg.errs); b.close()
