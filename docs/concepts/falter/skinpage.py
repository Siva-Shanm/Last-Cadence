"""Builds the page with the second round of skins. usage: skinpage.py DIR (with skins.json and the four mp4s from skins.py)"""
import sys,json,base64
from pathlib import Path
O=Path(sys.argv[1]);D=json.loads((O/'skins.json').read_text())
A=[('parry',2,'Ocellus: pick one','',[('Hundred-Eyed Oracle','A',7,'skin-parry-ultimate-echo','The first one: white robe, gold ring of eyes.'),
  ('Viridian Regent','B',9,'skin2-parry-ultimate-echo',"His own shape, hair and blindfold stay. An ocellus is the eye on a peacock's feather, so he gets a train of ten. One lights up for each stored parry, and it opens into a fan when his weapon opens.")]),
 ('jelly',1,'Velella: redone','',[('Nacre Empress','New',9,'skin-jelly-ultimate','A pearl shell stands open behind her, with a white gown, strings of pearls and night black hair. Fewer, bigger shapes, and her face is always clear.')])]
im=lambda s,l,c:f'<figure><i class="sp" role="img" aria-label="{l}" style="background-image:url({s})"></i><figcaption>{c}</figcaption></figure>'
v=lambda n:'data:video/mp4;base64,'+base64.b64encode((O/f'{n}.mp4').read_bytes()).decode()
h='''<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Last Cadence: skins, round 2</title><style>
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#1f1020;color:#f6e9df;font:16px/1.5 system-ui,sans-serif}main{max-width:1240px;margin:auto;padding:28px 16px 64px}h1{margin:0 0 4px;font-size:28px}h2{margin:0;font-size:24px;color:#ffd98a}h3{margin:26px 0 0;font-size:20px}h3 b{font-weight:500;font-size:16px;color:#d3b9c4;margin-left:8px}p{margin:4px 0 14px;max-width:70ch}.s{color:#d3b9c4}
section{margin-top:44px}.r{display:grid;grid-template-columns:repeat(var(--c),minmax(0,1fr));gap:14px}figure{margin:0;min-width:0;background:#7a4a78;border-radius:8px;overflow:hidden;display:grid;justify-items:center}figcaption{padding:0 0 10px;font-size:15px}
.sp{display:block;width:calc(170px*var(--z));height:calc(160px*var(--z));background-size:3600% 100%;image-rendering:pixelated;animation:a 3s steps(36,jump-none) infinite}:root{--z:2}@keyframes a{from{background-position:0 0}to{background-position:100% 0}}video{width:100%;aspect-ratio:960/540;background:#000;display:block;border-radius:8px;margin-top:14px}
.r{margin-top:12px}@media(max-width:1080px){:root{--z:1}}@media(max-width:560px){.r{gap:6px}:root{--z:.6}figcaption{font-size:13px;text-align:center}}</style><main><h1>Skins, round 2</h1><p class="s">Looks only: same moves, same weapons. The video is each skin in its hero's ultimate, without sound.</p>'''
for w,k,t,_,V in A:
    h+=f'<section><h2>{t}</h2><div class="r" style="--c:{len(V)+1}">{im(D[w][0],t,"Normal look")}'+''.join(im(D[w+('2' if i else '')][0 if i else 1],a,f'{b}: {a}') for i,(a,b,*_) in enumerate(V))+'</div>'+''.join(f'<h3>{b}: {a} <b>{sc}/10</b></h3><p>{l}</p><video controls loop muted playsinline preload="metadata" src="{v(m)}#t=0.1" aria-label="{a}, ultimate"></video>' for a,b,sc,m,l in V)+'</section>'
(O/'skins-round-2.html').write_text(h+'</main></html>');print((O/'skins-round-2.html').stat().st_size/1e6)
