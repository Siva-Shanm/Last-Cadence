"""Opens the built game in headless Chromium, serving three.js and the fonts from node_modules."""
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
NM = ROOT / 'node_modules'
FONT = {n: NM / f'@fontsource/{n}/files/{n}-latin-400-normal.woff2' for n in ('jacquard-24', 'jersey-20')}
CSS = ''.join(f'@font-face{{font-family:"{f}";src:url(https://f.test/{n})}}' for f, n in (('Jacquard 24', 'jacquard-24'), ('Jersey 20', 'jersey-20')))
def setup(p, vw=1280, vh=720):
    b = p.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    pg = b.new_context(viewport={'width': vw, 'height': vh}).new_page()
    pg.errs = []
    pg.on('pageerror', lambda e: pg.errs.append(str(e.stack or e)[:700]))
    pg.on('console', lambda m: pg.errs.append(m.text[:900]) if m.type == 'error' else None)
    pg.route('**/three.min.js', lambda r: r.fulfill(path=NM / 'three/build/three.min.js', content_type='text/javascript'))
    pg.route('**/fonts.googleapis.com/**', lambda r: r.fulfill(content_type='text/css', body=CSS))
    pg.route('https://f.test/*', lambda r: r.fulfill(path=FONT[r.request.url.rsplit('/', 1)[1]], headers={'Access-Control-Allow-Origin': '*'}))
    pg.goto((ROOT / 'index.html').as_uri())
    try: pg.wait_for_function('!loading', timeout=20000)
    except Exception: raise SystemExit(f'the page did not start: {pg.errs}')
    return b, pg
# Stops the live loop so a test can step the game clock by hand
HELP = """()=>{auto=false;window.run=async(s)=>{for(let i=0;i<s*60;i++){step(1/60);for(let k=0;k<12;k++)await 0}};window.shot=()=>{render();live();ui()}}"""
