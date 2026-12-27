import base64,subprocess,json,numpy as np,soundfile as sf
from eng import SR,db,limit
from mixf import wav
def b64(p,m): return f'data:{m};base64,'+base64.b64encode(open(p,'rb').read()).decode()
def mp3(n):
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'out/{n}.wav','-b:a','192k',f'out/{n}.mp3'],check=True); return b64(f'out/{n}.mp3','audio/mpeg')
for st in('steel','s'):
    y=np.zeros((int(5.2*SR),2))
    for i in range(5):
        t=.1+i*.62
        for n,g in((f'flash-white',-2),(f'parry-{st}-{i%4+1}',-1),(f'streak-{i+1}',2 if i else -99)):
            x=wav(n)*db(g); k=int((t+(0 if n[0]=='f' else .304))*SR); 
            if n[0]=='p' and i<4: x=x.copy(); q=int(.62*SR); x[q:]*=db(-7)
            y[k:k+len(x)]+=x[:len(y)-k]
        k=int(t*SR); c=wav('cue-white')*db(1.5); y[k:k+len(c)]+=c
    sf.write(f'out/five-{st}.wav',limit(y*db(-2),-1),SR,subtype='PCM_24')
A=lambda n,k:[(f'{n}-{i}',str(i)) for i in range(1,k+1)]
one=lambda n,l='Play':[(n,l)]
S=[('Redone','Round 1 is the last batch, so you can compare.',[
('Parry','Steel, closer to Sekiro: higher, drier, more sparks, a shorter ring.',A('parry-steel',1),A('parry-s',4)+[('five-s','Five in a row')]),
('Blade hit: Razor','Clean and dry, almost no thud.',A('slash',1),A('blade-razor',3)),
('Blade hit: Deep cut','Same edge, then flesh and weight behind it.',A('slash',1),A('blade-deep',3)),
('Critical hit: Snap','The air sucks in, a blink of silence, then two cracks almost on top of each other. Short.',one('crit'),one('crit-snap')),
('Critical hit: Execution','The same crack with a deep drop and a longer tail.',one('crit'),one('crit-exec')),
('Getting hurt','Two half steps lower.',A('hurt',1),A('hurtlow',3))]),
('New: in a fight','Old is what the game plays there now. No Old button means it is silent today, or borrows a sound made for something else.',[
('Mistimed parry','The same steel, but dead.',[],A('clunk',2)),
('Shield up','',[],one('shieldup')),('Shield takes a hit','',[],A('shieldhit',2)),('Heal','Tallow.',one('old-cast'),one('heal')),
('Skill point gained','',[],one('point')),('Ultimate ready','',[],one('ultready')),('Ultimate begins','Time stops for a moment.',one('old-bell'),one('ultstart')),
('Enemy defeated','',[],one('kill')),('Boss changes phase','',one('old-bell'),one('phase'))]),
('New: heroes','',[
('Vesper, Last Word','Draw, one line, silence, and then it breaks.',[],one('lastword')),('Bastion, Faultline','The floor answers.',one('old-heavy'),one('faultline')),
('Maul charging','Each step hotter and higher.',[],[(f'charge-{i}',str(i)) for i in(1,2,3)]),('Maul, full charge','The lion roars, then bites.',[],one('lion')),
('Fathom, the crow dives','',one('old-caw'),one('crow')),('Ode, notes','Climbs as the song fills up.',[],A('note',5))]),
('New: elements','A short layer on top of a hit that the target is weak to.',[('Strong hit','',[],[(f'el-{e}',e.capitalize()) for e in('flame','iron','storm','tide','echo','shade')])]),
('New: menus and the run','',[
('Menus','',[],[('ui-move','Move'),('ui-confirm','Confirm'),('ui-back','Back'),('ui-no','Not possible')]),('Buying','',one('old-coin'),one('buy')),('Free pick','',one('old-pick'),one('pick')),('Chest opens','',one('old-chest'),one('chest')),
('Restart a fight','The clock runs backwards.',[],one('restart')),('Achievement','',one('old-gold'),one('medal')),('Victory','',[],one('victory')),('Defeat','The clock slows down and stops.',[],one('defeat'))])]
def row(t,d,o,N,ref):
    bt=lambda n,l,c='':f'<button {c}data-n="{n}" aria-label="{t}, {l}">{l}</button>'
    return f'<li><div><h3>{t}</h3>'+(f'<p>{d}</p>' if d else '')+'</div><div class="b">'+''.join(bt(n,ref,'class="o" ') for n,l in o)+''.join(bt(n,l,'class="w" ' if n[:4]=='five' else '') for n,l in N)+'</div></li>'
names=sorted({n for s in S for r in s[2] for n,l in r[2]+r[3]}); D={n:mp3(n) for n in names}; V={s:b64(f'f2-{s}.mp4','video/mp4') for s in('steel','razor','deep')}
rows=''.join(f'<h2>{h}</h2>'+(f'<p>{d}</p>' if d else '')+'<ul>'+''.join(row(*r,'Round 1' if h=='Redone' else 'Old') for r in L)+'</ul>' for h,d,L in S)
html='''<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Last Cadence: sound samples, round 2</title><style>
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#170d1a;color:#fff6ea;font:16px/1.45 system-ui,sans-serif}main{max-width:900px;margin:auto;padding:24px 16px 60px}h1{font-size:26px;margin:0 0 4px}h2{font-size:19px;margin:36px 0 4px}h3{font-size:16px;margin:0}p{margin:2px 0 12px;color:#cdb9c6}video{width:100%;aspect-ratio:16/9;background:#000;display:block}
.sw{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px}button{font:inherit;font-size:15px;min-height:44px;padding:8px 14px;border:0;border-radius:4px;background:#4a2f4d;color:#fff6ea;cursor:pointer}button:hover{background:#5f3e62}button:focus-visible{outline:2px solid #ffd15c;outline-offset:2px}button.o{background:#2c1f30;color:#cdb9c6}button.w{background:#6d5320}.on,button.on:hover{background:#ffd15c;color:#170d1a}
ul{list-style:none;padding:0;margin:12px 0 0}li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.35fr);gap:8px 20px;padding:14px 0;border-top:1px solid #3a2740}li p{margin:2px 0 0;font-size:14px}.b{display:flex;flex-wrap:wrap;gap:6px;align-content:center}@media(max-width:640px){li{grid-template-columns:minmax(0,1fr)}.sw button{padding:8px 4px;font-size:14px}}</style><main>
<h1>Sound samples, round 2</h1><p>Best with headphones.</p>
<video id="v" controls playsinline preload="auto"></video><div class="sw" role="group" aria-label="Sound version"><button data-v="steel">Round 1</button><button data-v="razor">Razor + Snap</button><button data-v="deep">Deep cut + Execution</button></div><p style="margin-top:8px">Real gameplay against the Perennial. Switch versions while it plays, it keeps its place. Both new versions have the new parry and the lower hurt sound, only the blade and the crit differ.</p>'''+rows+'''</main><script>
const D='''+json.dumps(D)+''',V='''+json.dumps(V)+''';const v=document.getElementById('v');let a=null,on=null;
function pick(k,go){const t=v.currentTime||0,p=go||!v.paused;document.querySelectorAll('[data-v]').forEach(b=>{const s=b.dataset.v===k;b.classList.toggle('on',s);b.setAttribute('aria-pressed',s)});v.src=V[k];v.addEventListener('loadedmetadata',()=>{v.currentTime=t<v.duration-.3?t:0;if(p)v.play()},{once:true})}
const stop=()=>{if(a)a.pause();a=null;if(on)on.classList.remove('on');on=null};
document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{stop();pick(b.dataset.v,true)});v.onplay=stop;
document.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{stop();v.pause();a=new Audio(D[b.dataset.n]);on=b;b.classList.add('on');a.onended=stop;a.play()});pick('razor');</script></html>'''
open('sound-samples-2.html','w').write(html); print(len(html)/1e6,'MB',len(D),'sounds', 'new sounds as mp3:',round(sum(len(D[n]) for n in D if not n.startswith(('old','five')))*.75/1e3),'KB')
