"""Builds the animated page from skins.json. usage: page.py OUTDIR"""
import sys, json
from pathlib import Path
O = Path(sys.argv[1]); D = json.loads((O / 'skins.json').read_text())
L = [('vesper', 'Winter Ronin', 'Straw hat, white coat, a long tail of hair and snow that follows them.', 'Sekiro'),
 ('bastion', 'Silver Oath', 'Full plate, gold horns, fur collar and a cape.', 'Expedition 33'),
 ('hex', 'Astral Court', 'The hat is gone. A starry gown, a crescent halo, and the crystals are now three small planets.', 'Honkai: Star Rail'),
 ('tallow', 'Candle King', 'A gold crown with lit candles for points, a velvet mantle and a beard like melted wax.', 'Hades'),
 ('fathom', 'Blacktide Captain', 'Tricorne with a red plume, a heavy captain\'s coat and tall boots.', 'Wuthering Waves'),
 ('ode', 'Nocturne', 'Black swan wings that glow at the edges, a thorn crown and a feathered gown.', 'Expedition 33, Star Rail'),
 ('vigil', 'Grand Finale', 'Top hat, tailcoat and white gloves. The dial turns into a gear of stage lights.', 'Expedition 33'),
 ('maul', 'Lionheart', 'A bigger mane, a crown of gold leaves, a gold lion on the shoulder and a king\'s cape.', 'Hades, Honkai: Star Rail')]
sp = lambda u, z, l: f'<i class="sp" role="img" aria-label="{l}" style="--z:{z};background-image:url({u})"></i>'
b = ''.join(f'<article><div class="tx"><h2>{n}</h2><p class="who">{i.title()}</p><p>{d}</p><p class="insp">Inspired by {g}</p><figure class="old">{sp(D[i]["old"], 1.5, i.title() + " now")}<figcaption>Now</figcaption></figure></div><figure class="main">{sp(D[i]["idle"], 4, n)}</figure><div class="two">' + ''.join(f'<figure>{sp(D[i][k], 2, n + ", " + c)}<figcaption>{c}</figcaption></figure>' for k, c in (('slash', 'Attacking'), ('cast', 'Casting'))) + '</div></article>' for i, n, d, g in L)
(O / 'skins.html').write_text('''<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Last Cadence: skins</title><style>
*{box-sizing:border-box}body{margin:0;background:#241322;color:#f4e6dc;font:16px/1.5 system-ui,sans-serif}main{max-width:1240px;margin:auto;padding:28px 16px 60px}h1{margin:0 0 18px;font-size:28px}h2{margin:0;color:#ffd98a;font-size:23px}p{margin:0 0 8px}.who{color:#cfb3bd}.insp{font-size:14px;color:#cfb3bd}
article{display:grid;grid-template-columns:1fr 570px 290px;gap:14px;background:#3a1c33;border-radius:10px;padding:14px;margin-bottom:16px}figure{margin:0;min-width:0;background:#8d3557;border-radius:6px;overflow:hidden;display:grid;place-items:center}.two{display:grid;gap:10px;align-content:stretch}.old{width:max-content;margin-top:10px}figcaption{font-size:13px;padding:0 0 6px}
.sp{display:block;width:calc(140px*var(--z));height:calc(112px*var(--z));background-size:3600% 100%;image-rendering:pixelated;animation:a 3s steps(36,jump-none) infinite}@keyframes a{from{background-position:0 0}to{background-position:100% 0}}
@media(max-width:1160px){article{grid-template-columns:1fr}.two{grid-template-columns:1fr 1fr}}@media(max-width:640px){.main .sp{--z:2.2!important}.two .sp{--z:1.1!important}}@media(prefers-reduced-motion:reduce){.sp{animation:none}}</style><main><h1>Eight skins</h1>''' + b + '</main></html>')
