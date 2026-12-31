"""The moves of the support and the healer on one page. usage: kitpage2.py FOLDER_WITH_MP4S OUT.html, after kits.py for each"""
import sys, base64
D, out = sys.argv[1:3]; b = lambda p: base64.b64encode(open(p, 'rb').read()).decode()
H = [('Falter support', [('warden-ultimate', 'Ultimate', 'He plants the bow and it grows. It takes both arms and his whole weight to pull it. One arrow, and it drags the whole row along with it.'),
  ('warden-skill', 'Skill', 'The arrow stays in the enemy. Every hit from the team drives it deeper. The orange part of the bar is the extra Cadence it costs them.'),
  ('warden-basic', 'Basic', 'One slow, heavy shot.')]),
 ('Half healer', [('jelly-ultimate', 'Ultimate', 'The sea comes in, and something old comes down with it. It drinks from every enemy until she bursts it, and the small ones swim back to heal the team.'),
  ('jelly-skill', 'Skill', 'A small jellyfish swims from her blade to an ally, heals them, and melts into their weapon. Their next hits take more Cadence.'),
  ('jelly-falter', 'Passive', 'When an enemy is in Falter, whoever hits it gets healed.'),
  ('jelly-basic', 'Basic', 'She stabs, drinks, and the glass fills up.')])]
h = ''.join(f'<section><h2>{n}</h2><div class="g">' + ''.join(f'<figure{" class=big" if i == 0 and len(v) > 1 else ""}><video loop muted playsinline controls preload="auto" aria-label="{n}: {t}" src="data:video/mp4;base64,{b(f"{D}/{f}.mp4")}"></video><figcaption><b>{t}</b>{c}</figcaption></figure>' for i, (f, t, c) in enumerate(v)) + '</div></section>' for n, v in H)
open(out, 'w').write('''<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Last Cadence: moves of the support and the healer</title><style>*{box-sizing:border-box}body{margin:0;background:#171022;color:#f4e6dc;font:17px/1.5 system-ui,sans-serif}main{max-width:1400px;margin:auto;padding:24px 16px 60px}h1{margin:0;font-size:28px}h2{margin:36px 0 12px;color:#ffd98a;font-size:24px}.g{display:grid;grid-template-columns:1fr 1fr;gap:16px}.big{grid-column:1/-1}figure{margin:0;background:#291b39;border-radius:8px;overflow:hidden}video{display:block;width:100%;height:auto}figcaption{padding:10px 14px 14px}figcaption b{display:block;color:#ffd98a}@media(max-width:760px){.g{grid-template-columns:1fr}}</style><main><h1>Moves of the support and the healer</h1>''' + h + '''</main><script>
/* only what is on screen plays, so slower machines keep up */
const o=new IntersectionObserver(a=>a.forEach(e=>e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()),{threshold:.35});document.querySelectorAll('video').forEach(v=>o.observe(v))</script></html>''')
