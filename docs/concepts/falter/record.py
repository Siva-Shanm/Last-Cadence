"""Records a loop. usage, from the repo root: record.py OUT.mp4 HERO VERSION [eye|halves]. Needs ffmpeg"""
import sys, base64, subprocess; sys.path.insert(0, 'tests')
from playwright.sync_api import sync_playwright
from harness import setup
out, h, v = sys.argv[1], sys.argv[2], int(sys.argv[3]); F = 30
f = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-framerate', str(F), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
with sync_playwright() as p:
    b, pg = setup(p); pg.evaluate('auto=false')
    for n in ('heroes', 'signature', 'loops'): pg.add_script_tag(path=f'docs/concepts/falter/{n}.js')
    pg.evaluate('s=>{LP.sig=s}', sys.argv[4] if len(sys.argv) > 4 else None)
    n = round(pg.evaluate('h=>LP.LEN[h]', h) * F)
    for i in range(0, n, 10):
        for d in pg.evaluate("([h,v,i,n,F])=>Array.from({length:Math.min(10,n-i)},(_,k)=>LP.frame(h,(i+k)/F,v,4).toDataURL('image/jpeg',.96))", [h, v, i, n, F]): f.stdin.write(base64.b64decode(d.split(',')[1]))
    print(h, v, n, pg.errs); b.close()
f.stdin.close(); f.wait()
