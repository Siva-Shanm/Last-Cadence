"""Builds the page with the new weapons and the four ultimate sounds. usage: bowpage.py STRIPS_DIR DIR_WITH_ULTIMATE_MP4"""
import sys,json,base64
from pathlib import Path
O=Path(sys.argv[1]);V=Path(sys.argv[2]);D=json.loads((O/'strips.json').read_text())
U=[('ocellus','Ocellus',"The eye opens and the room is sucked empty. Ten cuts, each one higher and with its own echoes, then it snaps shut. Silence, a flick, and every shard goes off."),
 ('sagitta','Sagitta',"The mask snaps shut in violet fire. String and wood tighten, one arrow goes up and bursts, then the rain comes down before the big one lands."),
 ('harrow','Harrow',"Iron hits the floor, the arrow is put together piece by piece, and the huge bow creaks until he lets go. Three hits, then the wall of iron."),
 ('velella',"Velella","The sea rises and something huge calls from above. It drinks in four heartbeats, bursts, and what is left reaches your team as soft notes.")]
B=[('shrike','Shrikewing',9,'Two white wings on a red knot. They spread when the string is drawn.','+8 speed. +35% damage to enemies that are still at full HP.'),
 ('lode','Lodestar',9,'A strip of night sky with a gold rim. One star leads the arrow.','+12 CRIT Rate. Your crits drain 6 more Cadence.'),
 ('widow','Widowsilk',8,'A black spider that lends you its thread.','+16 ATK. Enemies you hit take 10% more damage from your teammates until your next turn.'),
 ('winter','Winterbourne',7,'Ice that never melts, strung with northern light.','+100 HP. After an enemy recovers from Falter, its next attack deals 25% less damage.'),
 ('briar','Briarwake',6,'A rose stem that never stopped growing. It flowers when drawn.','+150 HP. An enemy that hits you takes 40% of your ATK back.')]
P=[('swallow','Swallowtail',9,'A butterfly of stained glass around a spear point.','+8 speed. +8% damage for each enemy still standing.'),
 ('lotus','Bloodlotus',7,'Red steel petals, shut to a point. They open and there is light inside.','+16 ATK. Each parry opens a petal: +6% damage each, up to 5. Getting hit closes one.')]
E=[('overdue','Gravewind'),('rounds','Cinderhook'),('quarter','Meridian')]
G=[('parry','Ocellus','Second Sight',8,'Sleepless',6,'+20 ATK. Start each fight with 3 parries stored.'),
 ('archer','Sagitta','Duskthorn',8,'Hindmoon',6,'+16 ATK. Drain on enemies in Falter turns into 25% more damage.'),
 ('warden','Harrow','Ironbough',8,'Worldsend',6,'+20 ATK. Your mark lasts one turn longer.'),
 ('jelly','Velella','Ebbglass',8,'Deepthirst',7,'+150 HP. Healing from hits on enemies in Falter also gives half to the ally with the least HP.')]
NM=dict(parry='Ocellus',archer='Sagitta',warden='Harrow',jelly='Velella')
img=lambda s,z,l:f'<i class="sp" role="img" aria-label="{l}" style="--w:{s[1]};--h:{s[2]};--z:{z};background-image:url({s[0]})"></i>'
def held(k,n): return '<div class="held">'+''.join(f'<figure>{img(s,1.6,NM[w]+" with "+n)}<figcaption>{NM[w]}</figcaption></figure>' for w,p,s in D[k]['h'])+'</div>'
def card(k,n,sc,line,eff): return f'<article><div class="big">{img(D[k]["a"],2,n)}</div><div class="tx"><h3>{n} <b>{sc}/10</b></h3><p>{line}</p><p class="eff">{eff}</p></div>{held(k,n)}</article>'
b64=lambda p:'data:video/mp4;base64,'+base64.b64encode(p.read_bytes()).decode()
h='''<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Last Cadence: weapons and ultimate sounds</title><style>
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#1f1020;color:#f6e9df;font:16px/1.5 system-ui,sans-serif}main{max-width:1240px;margin:auto;padding:28px 16px 64px}h1{margin:0 0 4px;font-size:28px}h2{margin:48px 0 2px;font-size:24px;color:#ffd98a}h3{margin:0 0 4px;font-size:20px}h3 b{font-weight:500;font-size:15px;color:#ffd98a;margin-left:6px}p{margin:0 0 8px}.s{color:#d3b9c4}.eff{color:#ffe2b0}
.v{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px 22px;margin-top:16px}video{width:100%;aspect-ratio:960/540;background:#000;display:block;border-radius:6px}.v h3{margin-top:10px}
article{display:grid;grid-template-columns:200px minmax(0,1fr);gap:8px 22px;align-items:center;background:#341a30;border-radius:10px;padding:16px;margin-top:14px}.big{display:grid;place-items:center;background:#8d3557;border-radius:6px;overflow:hidden}.held{grid-column:1/-1;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}figure{margin:0;min-width:0;background:#8d3557;border-radius:6px;overflow:hidden;display:grid;justify-items:center}figcaption{font-size:14px;padding:0 0 7px}
.g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-top:14px}.g>div{background:#341a30;border-radius:10px;padding:12px}.g figure{margin-bottom:10px}
.sp{display:block;width:calc(var(--w)*var(--z)*1px);height:calc(var(--h)*var(--z)*1px);background-size:3600% 100%;image-rendering:pixelated;animation:a 3s steps(36,jump-none) infinite}@keyframes a{from{background-position:0 0}to{background-position:100% 0}}
@media(max-width:1180px){.held,.g{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:700px){.v,article{grid-template-columns:minmax(0,1fr)}.held .sp,.g .sp{--z:.86!important}}@media(prefers-reduced-motion:reduce){.sp{animation:none}}</style><main><h1>Weapons and ultimate sounds</h1><p class="s">For Ocellus, Sagitta, Harrow and Velella. All numbers are first guesses.</p>
<h2>Ultimate sounds</h2><p class="s">Best with headphones.</p><div class="v">'''
h+=''.join(f'<section><video controls playsinline preload="metadata" aria-label="{n}, ultimate" src="{b64(V/(k+".mp4"))}"></video><h3>{n}</h3><p>{t}</p></section>' for k,n,t in U)+'</div>'
h+='<h2>Bows: keep four of five</h2><p class="s">Sagitta and Harrow share them. He gets the same bow, only bigger.</p>'+''.join(card(*x) for x in B)
h+='<h2>Polearms: keep one of two</h2><p class="s">Ocellus and Velella share them.</p>'+''.join(card(*x) for x in P)
h+='<h2>The three you already picked</h2><p class="s">In the hands of the real heroes now.</p>'+''.join(f'<article style="grid-template-columns:minmax(0,1fr)"><h3>{n}</h3>{held(k,n)}</article>' for k,n in E)
h+='<h2>Names for their own weapons</h2><p class="s">You already approved how these look. My pick first, a second option below it.</p><div class="g">'+''.join(f'<div><figure>{img(D["sig-"+w],1.5,who)}</figure><p class="s">{who}</p><h3>{a}<b>{x}/10</b></h3><p>or {b} <span style="color:#ffd98a">{y}/10</span></p><p class="eff">{e}</p></div>' for w,who,a,x,b,y,e in G)+'</div>'
h+='<script>const v=[...document.querySelectorAll("video")];v.forEach(o=>o.onplay=()=>v.forEach(p=>p!==o&&p.pause()))</script></main></html>'
(O/'weapons-and-sounds.html').write_text(h);print(round(len(h)/1e6,1),'MB')
