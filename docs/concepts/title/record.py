"""Records one title draft. usage: record.py OUT.mp4 DESIGN [SECONDS], from the repo root after build.sh. Needs ffmpeg"""
import sys, subprocess; sys.path.insert(0, 'tests')
from playwright.sync_api import sync_playwright
import harness
out, n = sys.argv[1], int(sys.argv[2]); sec = float(sys.argv[3]) if len(sys.argv) > 3 else 4; fps = 15
f = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-framerate', str(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-crf', '19', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
with sync_playwright() as p:
    b, pg = harness.setup(p, 960, 540); pg.evaluate("auto=false;mute=true;$('any').hidden=true;$('opts').hidden=false;titleMenu()"); pg.add_script_tag(path='docs/concepts/title/titles.js')
    pg.evaluate("n=>{showTitle(n);document.body.classList.add('title')}", n)
    for i in range(int(sec * fps)): pg.evaluate("t=>{drawTitle(t)}", 3 + i / fps); f.stdin.write(pg.screenshot(type='jpeg', quality=95))
    print(n, pg.errs); b.close()
f.stdin.close(); f.wait()
