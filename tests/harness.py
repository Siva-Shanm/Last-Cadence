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
    pg.evaluate('grand=false')  # bosses just stand there, unless a test wants their entrance
    return b, pg
# Stops the live loop so a test can step the game clock by hand
HELP = """()=>{auto=false;window.run=async(s)=>{for(let i=0;i<s*60;i++){step(1/60);for(let k=0;k<12;k++)await 0}};window.shot=()=>{render();live();ui()}}"""


# how the bots play the four newest heroes. u4: is it worth firing the ultimate, b4: the move for this turn
BOT4 = """const u4=c=>{const t=G.target;return c.id==='ocellus'?c.eyes>=(window.EY||(pa>.5?5:pa>0?4:3))||pa===0:c.id==='sagitta'?!(c.dusk>0)&&(t.falter||foes().length>1||t.cad<40):c.id==='harrow'?!t.falter:true};
 const b4=u=>{const t=G.target;if(u.id==='ocellus')return u.stance?{k:'basic'}:{k:G.sp>0?'skill':'basic'};
  if(u.id==='sagitta')return{k:G.sp>0&&(t.falter||u.dusk>0||G.sp>2)?'skill':'basic'};if(u.id==='harrow')return{k:G.sp>0&&!t.falter&&!(t.pin>0)?'skill':'basic'};
  if(u.id==='velella'){const v=a=>stat(a,'hp')-a.hp,a=alive().sort((x,y)=>v(y)-v(x))[0];return{k:v(a)>Math.min(200,cupHeal(u))&&G.sp>0&&(u.fill>.35||a.hp<stat(a,'hp')*.45||G.sp>2)?'skill':'basic',t:a}}return null};
"""
