"""Draws the title drafts. usage: draw.py OUT_DIR [WxH] [SCALE] [design ...], from the repo root after build.sh"""
import sys; sys.path.insert(0, 'tests')
from playwright.sync_api import sync_playwright
import harness
OUT = sys.argv[1]; vw, vh = map(int, (sys.argv[2] if len(sys.argv) > 2 else '1280x720').split('x')); sc = float(sys.argv[3]) if len(sys.argv) > 3 else 1; which = [int(a) for a in sys.argv[4:]] or [1, 2, 3, 4]
with sync_playwright() as p:
    b, pg = harness.setup(p, vw, vh); pg.evaluate("auto=false;mute=true;$('any').hidden=true;$('opts').hidden=false;titleMenu()")
    if sc != 1:
        c = pg.context.new_cdp_session(pg); c.send('Emulation.setDeviceMetricsOverride', dict(width=vw, height=vh, deviceScaleFactor=sc, mobile=False))
    pg.add_script_tag(path='docs/concepts/title/titles.js')
    for n in which:
        pg.evaluate("n=>{showTitle(n);document.body.classList.add('title');drawTitle(3.4)}", n); pg.screenshot(path=f'{OUT}/title{n}_{vw}x{vh}.png')
    print(pg.errs); b.close()
