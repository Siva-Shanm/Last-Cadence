"""Builds the animated page from strips.json. usage: page.py OUTDIR"""
import sys, json
from pathlib import Path
O = Path(sys.argv[1]); D = json.loads((O / 'strips.json').read_text())
T = [('Blades', 'Vesper, Fathom', [('loose', 'Loose Ends', 'A blade in pieces, held together by one burning thread.', '+16 ATK. Basic attacks also hit one other enemy for 30%.'),
  ('broken', 'Clean Break', 'It snapped years ago. The front half never noticed.', '+20 CRIT DMG. +30% damage to enemies in Falter.')]),
 ('Gauntlets', 'Bastion, Maul', [('stove', 'Pilot Light', 'An iron stove you wear. The chimney still works.', '+150 HP. Each parry makes your next attack 12% stronger, up to 60%.'),
  ('knock', 'Knock First', 'A battering ram with a door knocker in its teeth.', '+20 DEF. Your counters drain twice the Cadence.')]),
 ('Staves', 'Hex, Ode', [('parasol', 'Fair Weather', 'It only rains underneath.', '+100 HP. The team starts every fight with a shield of 8% of their max HP.'),
  ('quill', 'Dear Nobody', 'A quill still writing a letter that has no address.', '+8 speed. After your skill, the next ally to act deals 15% more damage.')]),
 ('Lanterns', 'Tallow, Vigil', [('harbour', 'Safe Harbour', 'The lens of a lighthouse, without the lighthouse.', '+150 HP. Allies below 40% HP take 15% less damage.'),
  ('wishes', 'Three Wishes', 'One stays lit. The other two keep changing their mind.', '+8 speed. The first three full parried combos each heal the team for 6%.')]),
 ('Polearms', 'Nobody yet, so a stand-in holds them', [('overdue', 'Overdue', 'A scythe with the late notice still tied on.', '+16 ATK. +30% damage to enemies below 40% HP.'),
  ('rounds', 'Last Rounds', "A lamplighter's crook. Someone still has to do the street.", '+100 HP. Every third turn you take gives the team 1 skill point.'),
  ('quarter', 'Quarter To', 'The hand of a very large clock, taken off so it would stop.', '+12 CRIT Rate. Every fourth attack always crits, with +40% CRIT DMG.'),
  ('flag', 'White Flag', 'Nobody has ever seen it lowered.', '+18 ATK. The lower your own HP, the more damage you deal, up to +30%.')])]
def img(s, z, l): u, w, h = s; return f'<i class="sp" role="img" aria-label="{l}" style="--w:{w};--h:{h};--z:{z};background-image:url({u})"></i>'
b = ''
for t, who, ws in T:
    b += f'<section><h2>{t}</h2><p class="who">{who}</p>'
    for k, n, line, eff in ws:
        d = D[k]; big = d['a'][1] > 60
        b += f'<article><div class="big">{img(d["a"], 3 if big else 4, n)}</div><div class="tx"><h3>{n}</h3><p>{line}</p><p class="eff">{eff}</p></div><div class="held">'
        b += ''.join(f'<figure>{img(s, 2, (h or "Stand-in") + " with " + n)}<figcaption>{(h.title() if h else "Stand-in")}, {"at rest" if p == "idle" else "casting" if p == "cast" else "swinging"}</figcaption></figure>' for h, p, s in d['h']) + '</div></article>'
    b += '</section>'
(O / 'new-weapons.html').write_text('''<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Last Cadence: new weapons</title><style>
*{box-sizing:border-box}body{margin:0;background:#241322;color:#f4e6dc;font:16px/1.5 system-ui,sans-serif}main{max-width:1270px;margin:auto;padding:28px 16px 60px}h1{margin:0 0 6px;font-size:28px}h2{margin:44px 0 0;color:#ffd98a;font-size:24px}h3{margin:0 0 4px;font-size:20px}p{margin:0 0 8px}.who{color:#cfb3bd}
article{display:grid;grid-template-columns:270px 1fr;gap:6px 22px;align-items:center;background:#3a1c33;border-radius:10px;padding:16px;margin-top:14px}.big{display:grid;place-items:center;min-height:216px;background:#8d3557;border-radius:6px;overflow:hidden}.eff{color:#ffe2b0}.held{grid-column:1/-1;display:grid;grid-template-columns:repeat(auto-fit,minmax(282px,1fr));gap:8px;margin-top:8px}figure{margin:0;min-width:0;background:#8d3557;border-radius:6px;overflow:hidden;display:grid;justify-items:center}figure .sp{justify-self:center}figcaption{font-size:13px;padding:2px 0 7px}
.sp{display:block;width:calc(var(--w)*var(--z)*1px);height:calc(var(--h)*var(--z)*1px);background-size:3600% 100%;image-rendering:pixelated;animation:a 3s steps(36,jump-none) infinite}@keyframes a{from{background-position:0 0}to{background-position:100% 0}}
@media(max-width:1260px){.held{grid-template-columns:1fr 1fr}}@media(max-width:640px){.held{grid-template-columns:1fr}article{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.sp{animation:none}}</style><main><h1>Twelve new weapons</h1><p>All of them are general: anyone who uses the type can equip them. The numbers are first guesses.</p>''' + b + '</main></html>')
