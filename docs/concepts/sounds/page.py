import base64,subprocess,json,numpy as np,soundfile as sf
from eng import SR,db,limit
from mixf import wav
def b64(p,m): return f'data:{m};base64,'+base64.b64encode(open(p,'rb').read()).decode()
def mp3(n):
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'out/{n}.wav','-b:a','192k',f'out/{n}.mp3'],check=True); return b64(f'out/{n}.mp3','audio/mpeg')
for st in('steel','heavy','crystal'):
    y=np.zeros((int(5.2*SR),2))
    for i in range(5):
        t=.1+i*.62
        for n,g in((f'flash-white',-2),(f'parry-{st}-{i%4+1}',-1),(f'streak-{i+1}',2 if i else -99)):
            x=wav(n)*db(g); k=int((t+(0 if n[0]=='f' else .304))*SR); 
            if n[0]=='p' and i<4: x=x.copy(); q=int(.62*SR); x[q:]*=db(-7)
            y[k:k+len(x)]+=x[:len(y)-k]
        k=int(t*SR); c=wav('cue-white')*db(1.5); y[k:k+len(c)]+=c
    sf.write(f'out/five-{st}.wav',limit(y*db(-2),-1),SR,subtype='PCM_24')
R=[('Parry: Steel','Hard, bright clang. Closest to Sekiro.','old-parry',[f'parry-steel-{i}' for i in range(1,5)],'five-steel'),
('Parry: Heavy','Weight first, then a deep ring. Closest to Expedition 33.','old-parry',[f'parry-heavy-{i}' for i in range(1,5)],'five-heavy'),
('Parry: Crystal','Glass edge with a sung note.','old-parry',[f'parry-crystal-{i}' for i in range(1,5)],'five-crystal'),
('Attack cue','Climbs and stops exactly when the hit lands. White, red, gold.','old-glint',['cue-white','cue-red','cue-gold'],None),
('Perfect combo counter','The room breathes in, then one big cut.','old-hit',['counter'],None),
('Dodge','Air and cloth moving past you.','old-whoosh',[f'dodge-{i}' for i in(1,2,3)],None),
('Getting hurt','Low, dull and dry, so it never sounds like a parry.','old-hit',[f'hurt-{i}' for i in(1,2,3)],None),
('Blade hit','Vesper.','old-hit',[f'slash-{i}' for i in(1,2,3)],None),
('Critical hit','The blade hit with a bright finish and more bass.','old-hit',['crit'],None),
('Heavy hit','Bastion and Maul.','old-heavy',[f'heavy-{i}' for i in(1,2,3)],None),
('Falter','The enemy breaks and everything sinks.','old-falter',['falter'],None),
('Petal breaking','The Perennial loses a pane of glass.','old-parry',['glass-1','glass-2'],None),
('Support move','Hex, Vigil, Tallow.','old-cast',['cast'],None)]
names=sorted({n for r in R for n in[r[2],*r[3],*([r[4]]if r[4]else[])]}); D={n:mp3(n) for n in names}; V={s:b64(f'f2-{s}.mp4','video/mp4') for s in('old','steel','heavy','crystal')}
lab=lambda n:{'cue-white':'White','cue-red':'Red','cue-gold':'Gold'}.get(n)
rows=''.join(f'<li><div><h3>{t}</h3><p>{d}</p></div><div class="b"><button class="o" data-n="{o}">Old</button>'+''.join(f'<button data-n="{n}">{lab(n) or ("New" if len(N)==1 else "New "+str(i+1))}</button>' for i,n in enumerate(N))+(f'<button class="w" data-n="{five}">Five in a row</button>' if five else '')+'</div></li>' for t,d,o,N,five in R)
html='''<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Last Cadence: sound samples</title><style>
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#170d1a;color:#fff6ea;font:16px/1.45 system-ui,sans-serif}main{max-width:900px;margin:auto;padding:24px 16px 60px}h1{font-size:26px;margin:0 0 4px}h2{font-size:19px;margin:36px 0 4px}h3{font-size:16px;margin:0}p{margin:2px 0 12px;color:#cdb9c6}video{width:100%;aspect-ratio:16/9;background:#000;display:block}
.sw{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px}button{font:inherit;font-size:15px;min-height:44px;padding:8px 14px;border:0;border-radius:4px;background:#4a2f4d;color:#fff6ea;cursor:pointer}button:hover{background:#5f3e62}button:focus-visible{outline:2px solid #ffd15c;outline-offset:2px}button.o{background:#2c1f30;color:#cdb9c6}button.w{background:#6d5320}.on,button.on:hover{background:#ffd15c;color:#170d1a}
ul{list-style:none;padding:0;margin:12px 0 0}li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.35fr);gap:8px 20px;padding:14px 0;border-top:1px solid #3a2740}li p{margin:2px 0 0;font-size:14px}.b{display:flex;flex-wrap:wrap;gap:6px;align-content:center}@media(max-width:640px){li{grid-template-columns:minmax(0,1fr)}.sw button{padding:8px 4px;font-size:14px}}</style><main>
<h1>Sound samples</h1><p>Best with headphones.</p>
<video id="v" controls playsinline preload="auto"></video><div class="sw" role="group" aria-label="Sound version"><button data-v="old">Old</button><button data-v="steel">Steel</button><button data-v="heavy">Heavy</button><button data-v="crystal">Crystal</button></div><p style="margin-top:8px">Real gameplay against the Perennial. Switch versions while it plays, it keeps its place. Only the parry differs between the three new ones.</p>
<h2>Every sound on its own</h2><p>The numbers are versions of the same sound. The game would rotate them so repeats do not sound copied.</p><ul>'''+rows+'''</ul></main><script>
const D='''+json.dumps(D)+''',V='''+json.dumps(V)+''';const v=document.getElementById('v');let a=null,on=null;
function pick(k,go){const t=v.currentTime||0,p=go||!v.paused;document.querySelectorAll('[data-v]').forEach(b=>{const s=b.dataset.v===k;b.classList.toggle('on',s);b.setAttribute('aria-pressed',s)});v.src=V[k];v.addEventListener('loadedmetadata',()=>{v.currentTime=t<v.duration-.3?t:0;if(p)v.play()},{once:true})}
const stop=()=>{if(a)a.pause();a=null;if(on)on.classList.remove('on');on=null};
document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{stop();pick(b.dataset.v,true)});v.onplay=stop;
document.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{stop();v.pause();a=new Audio(D[b.dataset.n]);on=b;b.classList.add('on');a.onended=stop;a.play()});pick('heavy');</script></html>'''
open('sound-samples.html','w').write(html); print(len(html)/1e6,'MB',len(D),'sounds', 'new sounds as mp3:',round(sum(len(D[n]) for n in D if not n.startswith(('old','five')))*.75/1e3),'KB')
