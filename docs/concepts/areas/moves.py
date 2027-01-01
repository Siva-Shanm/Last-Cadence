"""Every move of the last station's foes and of the train. usage: moves.py OUTDIR [id,id,..] [sheet]   sheet: a contact sheet, no clip   only=a+b: those moves"""
import sys,subprocess
from pathlib import Path
from concurrent.futures import ProcessPoolExecutor
from draw import *
FOE=['a','b','hit','falter','end']
WHO={'hare':(280,184,0),'hound':(302,188,70),'parasol':(292,188,84),'rhino':(308,192,66),'warden':(300,192,92),'courser':(300,190,88),'master':(300,190,96),
 'train':(291,194,110),'fly':(296,190,110)}
def one(a):
    """one move, from rest to rest"""
    k,m,out,sheet=a;x,y,tall=WHO[k];fps=10 if sheet else 25
    with sync_playwright() as p:
        b,pg=page(p,*((400,225) if sheet else (800,450)))
        st=dict(id='train2' if k in('train','fly') else k,x=x,y=y,s=0,set=k,tall=tall or 48,**(dict(form=3,fly=True) if k=='fly' else {}))
        pg.evaluate("([pl,o])=>{mute=true;stage(pl,[o],['vesper','bastion','hex']);label()}",['night' if k=='fly' else 'station',st]);pg.evaluate('run(1.6)')
        d=Path(out)/f'_{k}_{m}';d.mkdir(parents=True,exist_ok=True);n=0
        def go(t):
            nonlocal n
            for _ in range(round(t*fps)):pg.evaluate(f'(()=>{{run({1/fps});render({1/fps})}})()');pg.screenshot(path=d/f'{n:04}.png');n+=1
        if m not in('in','end'):go(.4)
        go(pg.evaluate('m=>playC(onStage[0],m)',m))
        if (m!='falter' or k=='fly') and m not in('turn','end'):pg.evaluate("()=>{onStage[0].clip=null;LBL.textContent=''}");go(.3)
        e=pg.errs;b.close()
    return k,m,n,e
def build(a):
    k,out,sheet=a;l=Path(out)/f'_{k}.txt'
    l.write_text(''.join(f"file '{f.resolve()}'\nduration {1/(10 if sheet else 25):.5f}\n" for w,m in PLAY[k] for f in sorted((Path(out)/f'_{w}_{m}').glob('*.png'))))
    q=['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',l]
    subprocess.run(q+(['-vf','tile=5x36' if k=='train' else 'tile=5x24','-frames:v','1',f'{out}/{k}-sheet.png'] if sheet else ['-r','25','-vf','scale=1200:-2:flags=neighbor','-pix_fmt','yuv420p','-crf','18',f'{out}/{k}.mp4']),check=True)
PLAY={k:[(k,m) for m in FOE] for k in WHO if k not in('train','fly')}
PLAY['train']=[('train',m) for m in('a','b','c','hit','turn')]+[('fly',m) for m in('in','a','ult','b','falter','end')]
if __name__=='__main__':
    out=sys.argv[1];sh='sheet' in sys.argv;ids=sys.argv[2].split(',') if len(sys.argv)>2 and sys.argv[2]!='sheet' else list(PLAY)
    only=next((a[5:].split('+') for a in sys.argv if a.startswith('only=')),None)
    Path(out).mkdir(parents=True,exist_ok=True)
    with ProcessPoolExecutor(4) as x:
        r=list(x.map(one,[(*c,out,sh) for k in ids for c in PLAY[k] if not only or c[1] in only]));print(len(r),'moves',sum(c[2] for c in r),'pictures, errors:',[c for c in r if c[3]])
        list(x.map(build,[(k,out,sh) for k in ids]))
