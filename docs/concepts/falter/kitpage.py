"""The moves on one page. usage: kitpage.py FOLDER_WITH_MP4S OUT.html, after kits.py for each"""
import sys, base64
D, out = sys.argv[1:3]; b = lambda p: base64.b64encode(open(p, 'rb').read()).decode()
H = [('Parry DPS', [('parry-ultimate', 'Ultimate, with a cold finish', 'After the picture falls apart he has his back to them, two fingers on the blindfold, blade down. They only drop when it moves.'),
  ('parry-counter', 'Three parries, then the counter', 'He beats the anchor up into the air, turns in a jump and knocks it into the floor, then the eye bites down on it and he tears it away.'),
  ('parry-skill', 'Skill: new stance, new release', 'He lets go. The weapon stands behind him with its eye open and parries by itself, and every parry leaves an echo. Then they step into him, he cuts two lids around the enemies, and the eye shuts on them.'),
  ('parry-basic', 'Basic', 'Unchanged.')]),
 ('Falter DPS', [('archer-skill', 'Skill', 'One flat, one over the top, one out of a turn. Those three stay stuck in it. The last two fly wound round each other and set everything off.'),
  ('archer-after-skill', 'Skill after the ultimate', 'She flies over it and twelve arrows stop in the air around it. When she draws the last one, they all go in.'),
  ('archer-after', 'Basic after the ultimate', 'Only the braid is new.'),
  ('archer-free', 'Free shot when an enemy Falters', 'Only the braid is new.'),
  ('archer-ultimate', 'Ultimate', 'Only the braid is new.'),
  ('archer-basic', 'Basic', 'Only the braid is new.')])]
h = ''.join(f'<section><h2>{n}</h2><div class="g">' + ''.join(f'<figure{" class=big" if i == 0 and len(v) > 1 else ""}><video loop muted playsinline controls preload="auto" aria-label="{n}: {t}" src="data:video/mp4;base64,{b(f"{D}/{f}.mp4")}"></video><figcaption><b>{t}</b>{c}</figcaption></figure>' for i, (f, t, c) in enumerate(v)) + '</div></section>' for n, v in H)
open(out, 'w').write('''<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Last Cadence: moves of the two new DPS</title><style>*{box-sizing:border-box}body{margin:0;background:#171022;color:#f4e6dc;font:17px/1.5 system-ui,sans-serif}main{max-width:1400px;margin:auto;padding:24px 16px 60px}h1{margin:0;font-size:28px}h2{margin:36px 0 12px;color:#ffd98a;font-size:24px}.g{display:grid;grid-template-columns:1fr 1fr;gap:16px}.big{grid-column:1/-1}figure{margin:0;background:#291b39;border-radius:8px;overflow:hidden}video{display:block;width:100%;height:auto}figcaption{padding:10px 14px 14px}figcaption b{display:block;color:#ffd98a}@media(max-width:760px){.g{grid-template-columns:1fr}}</style><main><h1>Moves of the two new DPS</h1>''' + h + '''</main><script>
/* only what is on screen plays, so slower machines keep up */
const o=new IntersectionObserver(a=>a.forEach(e=>e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()),{threshold:.35});document.querySelectorAll('video').forEach(v=>o.observe(v))</script></html>''')
