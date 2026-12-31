"""Records a move. usage, from the repo root: kits.py OUT.mp4 NAME, or kits.py OUT.png NAME T1,T2,.. for a strip of stills. Names are in KIT.LEN"""
import sys, base64, subprocess; sys.path.insert(0, 'tests')
from playwright.sync_api import sync_playwright
from harness import setup
out, name = sys.argv[1:3]; F = 30
with sync_playwright() as p:
    b, pg = setup(p); pg.evaluate('auto=false')
    for n in ('heroes', 'signature', 'loops', 'kits', 'kits2'): pg.add_script_tag(path=f'docs/concepts/falter/{n}.js')
    if out.endswith('.png'):
        ts = [float(t) for t in sys.argv[3].split(',')]
        d = pg.evaluate("""([n,ts])=>{const C=4,c=document.createElement('canvas');c.width=C*600;c.height=Math.ceil(ts.length/C)*338;const g=c.getContext('2d');ts.forEach((t,i)=>g.drawImage(KIT.frame(n,t,3),i%C*600,(i/C|0)*338,598,336));return c.toDataURL('image/png')}""", [name, ts])
        open(out, 'wb').write(base64.b64decode(d.split(',')[1]))
    else:
        f = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-framerate', str(F), '-c:v', 'mjpeg', '-i', '-', '-vf', 'crop=1200:674:0:0', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '21', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
        n = round(pg.evaluate('n=>KIT.LEN[n]', name) * F)
        for i in range(0, n, 8):
            for d in pg.evaluate("([m,i,n,F])=>Array.from({length:Math.min(8,n-i)},(_,k)=>KIT.frame(m,(i+k)/F,3).toDataURL('image/jpeg',.95))", [name, i, n, F]): f.stdin.write(base64.b64decode(d.split(',')[1]))
        f.stdin.close(); f.wait()
    print(name, pg.errs); b.close()
