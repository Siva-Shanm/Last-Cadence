"""Builds the page with the four skins. usage: skinpage.py DIR (with skins.json and the four mp4s from skins.py)"""
import sys,json,base64
from pathlib import Path
O=Path(sys.argv[1]);D=json.loads((O/'skins.json').read_text())
A=[('parry','Ocellus','Hundred-Eyed Oracle',9,'parry-ultimate-echo','A gold ring of ten eyes stands behind him. One opens for every parry he has stored, and they all shut once he has spent them.'),
 ('archer','Sagitta','Foxfire Huntress',9,'archer-ultimate','White fur, red silk and a fox mask. Three tails that end in violet fire, and nine while her bow burns.'),
 ('warden','Harrow','Wyrmslayer',9,'warden-ultimate','He wears what he killed: its skull as a helm, a wing as his cape, and a coal that still burns in his chest.'),
 ('jelly','Velella','Abyssal Empress',8,'jelly-ultimate','Deep-sea dark, so she brings her own light: a glowing heart in the hood, a crown of spines and a lure behind her.')]
im=lambda s,l,c:f'<figure><i class="sp" role="img" aria-label="{l}" style="background-image:url({s})"></i><figcaption>{c}</figcaption></figure>'
v=lambda n:'data:video/mp4;base64,'+base64.b64encode((O/f'skin-{n}.mp4').read_bytes()).decode()
h='''<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Last Cadence: four skins</title><style>
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#1f1020;color:#f6e9df;font:16px/1.5 system-ui,sans-serif}main{max-width:1240px;margin:auto;padding:28px 16px 64px}h1{margin:0 0 4px;font-size:28px}h2{margin:0;font-size:24px;color:#ffd98a}h2 b{font-weight:500;font-size:16px;color:#d3b9c4;margin-left:8px}p{margin:4px 0 14px;max-width:70ch}.s{color:#d3b9c4}
section{margin-top:44px}.r{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}figure{margin:0;min-width:0;background:#7a4a78;border-radius:8px;overflow:hidden;display:grid;justify-items:center}figcaption{padding:0 0 10px;font-size:15px}
.sp{display:block;width:calc(170px*var(--z));height:calc(160px*var(--z));background-size:3600% 100%;image-rendering:pixelated;animation:a 3s steps(36,jump-none) infinite}:root{--z:3}@keyframes a{from{background-position:0 0}to{background-position:100% 0}}video{width:100%;aspect-ratio:960/540;background:#000;display:block;border-radius:8px;margin-top:14px}
@media(max-width:1100px){:root{--z:2}}@media(max-width:740px){:root{--z:1}}</style><main><h1>Four skins</h1><p class="s">Looks only: same moves, same weapons. The video is each skin in its hero's ultimate, without sound.</p>'''
for w,n,t,sc,m,l in A: h+=f'<section><h2>{t} <b>{n}, {sc}/10</b></h2><p>{l}</p><div class="r">{im(D[w][0],n,"Normal look")}{im(D[w][1],t,"Skin")}</div><video controls loop muted playsinline preload="metadata" src="{v(m)}#t=0.1" aria-label="{t}, ultimate"></video></section>'
(O/'four-skins.html').write_text(h+'</main></html>');print((O/'four-skins.html').stat().st_size/1e6)
