"""The moves on one page. usage: kitpage.py FOLDER_WITH_MP4S OUT.html, after kits.py for each and record.py for warden0"""
import sys, base64
D, out = sys.argv[1:3]; b = lambda p: base64.b64encode(open(p, 'rb').read()).decode()
H = [('Parry DPS', [('parry-ultimate', 'Ultimate', 'The great eye opens. His echoes cut once for every stored parry, and every cut stays in the picture. The eye shuts, and the picture falls apart.'),
  ('parry-counter', 'Last parry of a combo, and the counter', 'The parry freezes, he throws the anchor off, and he is already behind them. The hit lands when his eye shuts.'),
  ('parry-skill', 'Skill, then the release', 'Everyone aims at him. Each parry leaves an echo behind. On his next turn he lets it all out.'),
  ('parry-basic', 'Basic', 'One thrust. His echo lands the same one a moment later.')]),
 ('Falter DPS', [('archer-ultimate', 'Ultimate', 'The mask shuts, one arrow goes up, and a whole sky of them comes down.'),
  ('archer-after', 'The two turns after it', 'She floats, the mask stays shut, the bow burns. One shot is three, and two of them curve in.'),
  ('archer-free', 'Free shot when an enemy Falters', 'Someone else empties its Cadence, and she answers in mid-air.'),
  ('archer-skill', 'Skill', 'Five arrows. The third empties the Cadence bar, so the last two hit harder.'),
  ('archer-basic', 'Basic', 'Two quick arrows.')]),
 ('Falter support', [('warden0', 'His eye, fixed', 'Brow, lid, white and iris, each on its own pixels.')])]
h = ''.join(f'<section><h2>{n}</h2><div class="g">' + ''.join(f'<figure{" class=big" if i == 0 and len(v) > 1 else ""}><video loop muted playsinline controls preload="auto" aria-label="{n}: {t}" src="data:video/mp4;base64,{b(f"{D}/{f}.mp4")}"></video><figcaption><b>{t}</b>{c}</figcaption></figure>' for i, (f, t, c) in enumerate(v)) + '</div></section>' for n, v in H)
open(out, 'w').write('''<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Last Cadence: moves of the two new DPS</title><style>*{box-sizing:border-box}body{margin:0;background:#171022;color:#f4e6dc;font:17px/1.5 system-ui,sans-serif}main{max-width:1400px;margin:auto;padding:24px 16px 60px}h1{margin:0;font-size:28px}h2{margin:36px 0 12px;color:#ffd98a;font-size:24px}.g{display:grid;grid-template-columns:1fr 1fr;gap:16px}.big{grid-column:1/-1}figure{margin:0;background:#291b39;border-radius:8px;overflow:hidden}video{display:block;width:100%;height:auto}figcaption{padding:10px 14px 14px}figcaption b{display:block;color:#ffd98a}@media(max-width:760px){.g{grid-template-columns:1fr}}</style><main><h1>Moves of the two new DPS</h1>''' + h + '''</main><script>
/* only what is on screen plays, so slower machines keep up */
const o=new IntersectionObserver(a=>a.forEach(e=>e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()),{threshold:.35});document.querySelectorAll('video').forEach(v=>o.observe(v))</script></html>''')
