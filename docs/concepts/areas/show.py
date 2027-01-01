"""The pictures and clips to choose from. usage: show.py OUTDIR [clip]"""
import sys,subprocess,base64
from pathlib import Path
from concurrent.futures import ProcessPoolExecutor
from draw import *
from harness import FONT
SC={'station':[('enemies','hare:214:176,owl:272:170,ox:338:196','Hare, signal owl, pack ox','Small and fast, medium, heavy'),('elite1','courser:296:190','Elite: the iron courser','Wheels for shoulders, fire for a mane'),('elite2','master:300:190','Elite: the stationmaster','The cape is a departure board'),('boss','train:290:192','Boss: the last train','It finally left')],
 'town':[('enemies','spider:226:184,koi:276:150:f,quill:334:196','Yarn spider, cloth koi, needleback','Small and fast, medium, heavy'),('elite1','peacock:292:190','Elite: the woven peacock','Changes the colour of its fan, and its element'),('elite2','pair:286:190','Elite: the two dancers','Two fighters on one cloth'),('boss','weaver:292:192','Boss: the one who weaves the evening','The gown is the sky')]}
def one(a):
    pl,(n,c,_,_),out,clip=a
    with sync_playwright() as p:
        b,pg=page(p,800 if clip else 1200,450 if clip else 675);pg.evaluate("([p,l])=>{mute=true;stage(p,l,['vesper','bastion','hex'])}",[pl if pl!='bosses' else 'town' if 'weaver' in c else 'station',cast(c)]);pg.evaluate('run(1.6)')
        if clip:
            d=Path(out)/f'_{pl}_{n}';d.mkdir(exist_ok=True)
            for i in range(80): pg.evaluate('run(.05)');pg.evaluate('render(.05)');pg.screenshot(path=d/f'{i:03}.png')
        else: pg.evaluate('for(let i=0;i<3;i++)render()');pg.screenshot(path=f'{out}/{pl}-{n}.png')
        e=pg.errs;b.close();return e
TITLE={'station':'The last station','town':'The weaving town'}
def main():
    out=sys.argv[1];clip=len(sys.argv)>2
    with ProcessPoolExecutor(4) as x: print(list(x.map(one,[(pl,s,out,clip) for pl in SC for s in SC[pl]])))
    if clip:
        for pl in SC:
            l=Path(out)/f'_{pl}.txt';l.write_text(''.join(f"file '{Path(out).resolve()}/_{pl}_{s[0]}/{i:03}.png'\nduration 0.05\n" for s in SC[pl] for i in range(80)))
            subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',l,'-r','20','-vf','scale=1200:-2:flags=neighbor','-pix_fmt','yuv420p','-crf','18',f'{out}/{pl}.mp4'],check=True)
    else:
        u=lambda f,m:f'data:{m};base64,'+base64.b64encode(Path(f).read_bytes()).decode()
        with sync_playwright() as p:
            b=p.chromium.launch();pg=b.new_page(viewport={'width':1640,'height':900})
            for pl,t in TITLE.items():
                pg.set_content(f"<style>@font-face{{font-family:J;src:url({u(FONT['jersey-20'],'font/woff2')})}}body{{margin:0;background:#140c26;color:#f6e6ff;font:26px J;padding:20px}}h1{{font:54px J;color:#ffd27c;margin:0 0 12px}}.g{{display:grid;grid-template-columns:1fr 1fr;gap:20px}}img{{width:100%;display:block}}b{{font-weight:400;font-size:32px;color:#ffd27c}}p{{margin:8px 0 6px}}</style><h1>{t}</h1><div class=g>"+''.join(f"<div><img src='{u(f'{out}/{pl}-{s[0]}.png','image/png')}'><p><b>{s[2]}</b><br>{s[3]}</div>" for s in SC[pl])+'</div>')
                pg.wait_for_timeout(300);pg.screenshot(path=f'{out}/{pl}.png',full_page=True)
            b.close()
if __name__=='__main__': main()
