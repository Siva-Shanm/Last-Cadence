"""Pictures of the four skins. usage, from the repo root: skins.py OUTDIR [sheet|strips|NAME.mp4 of a move in kits.js or kits2.js, then 2 for a second version]"""
import sys,base64,json,subprocess; sys.path.insert(0,'tests')
from pathlib import Path
from playwright.sync_api import sync_playwright
from harness import setup
O=Path(sys.argv[1]); mode=sys.argv[2] if len(sys.argv)>2 else 'sheet'
A="""window.VER={parry:1,archer:0,warden:0,jelly:0};window.dr=(who,pose,t,skin,o={})=>{const s=new Spr(NH.SW,NH.SH),[f,P]=NH.heroes[who];(skin?NH.skins[typeof skin==='string'?skin:who]:f)(s,{...P[pose]},t,{v:VER[who],...(who==='parry'?{sig:'eye',n:4}:{}),...o});s.done();return s.c};0"""
with sync_playwright() as p:
    b,pg=setup(p); pg.evaluate('auto=false')
    for n in('heroes','signature','skins','loops','kits','kits2'): pg.add_script_tag(path=f'docs/concepts/falter/{n}.js')
    pg.evaluate(A)
    if mode=='sheet':
        for who,l in(('parry',"['parry','idle',0],['parry','idle',1],['parry','guard',1,{n:9,open:1}],['parry','cut',1,{n:10,hot:1}]"),('archer',"['archer','idle',0],['archer','idle',1],['archer','draw',1],['archer','air',1,{hot:1,mask:2}]"),('warden',"['warden','idle',0],['warden','idle',1],['warden','draw',1]"),('jelly',"['jelly','idle',0],['jelly','idle',1],['jelly','stab',1]"),('parry2',"['parry','idle',0],['parry','idle','parry2'],['parry','idle','parry2',{n:10}],['parry','guard','parry2',{n:9,open:1}],['parry','cut','parry2',{n:10,hot:1}]")):
            d=pg.evaluate("()=>{const L=[%s],c=document.createElement('canvas');c.width=L.length*600;c.height=616;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#7a4a78';g.fillRect(0,0,c.width,c.height);L.forEach(([w,p,k,o],i)=>g.drawImage(dr(w,p,1.3,k,o),40,20,150,154,i*600,0,600,616));return c.toDataURL()}"%l); (O/f'sk_{who}.png').write_bytes(base64.b64decode(d.split(',')[1]))
    elif mode=='strips':
        D=pg.evaluate("""()=>{const F=36,D={},strip=f=>{const c=document.createElement('canvas'),g=c.getContext('2d');c.width=170*F;c.height=160;for(let i=0;i<F;i++)g.drawImage(f(i/12),30,16,170,160,i*170,0,170,160);return c.toDataURL('image/webp',1)};for(const w of['parry','archer','warden','jelly']){D[w]=[strip(t=>dr(w,'idle',t,0))];for(const k in NH.skins)if(k.startsWith(w))D[k]=[...(D[k]||[]),strip(t=>dr(w,'idle',t,k,w==='parry'?{n:Math.floor(t*3.5)}:{}))]};return D}"""); (O/'skins.json').write_text(json.dumps(D))
    else:
        name=mode[:-4]; V=sys.argv[3] if len(sys.argv)>3 else ''; pg.evaluate("v=>{for(const w in NH.heroes)if(NH.skins[w])NH.heroes[w]=[NH.skins[w+v]||NH.skins[w],NH.heroes[w][1]]}",V); F=30
        f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate',str(F),'-c:v','mjpeg','-i','-','-vf','crop=1200:674:0:0,scale=960:-2','-c:v','libx264','-preset','veryfast','-crf','23','-pix_fmt','yuv420p','-movflags','+faststart',str(O/f'skin{V}-{name}.mp4')],stdin=subprocess.PIPE); n=round(pg.evaluate('n=>KIT.LEN[n]',name)*F)
        for i in range(0,n,8):
            for d in pg.evaluate("([m,i,n,F])=>Array.from({length:Math.min(8,n-i)},(_,k)=>KIT.frame(m,(i+k)/F,3).toDataURL('image/jpeg',.95))",[name,i,n,F]): f.stdin.write(base64.b64decode(d.split(',')[1]))
        f.stdin.close(); f.wait()
    print(mode,'errors:',pg.errs); b.close()
