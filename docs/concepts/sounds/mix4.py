"""Puts the pieces of make4.py on the exact moments of the concept animations (docs/concepts/falter). usage: mix4.py DIR_WITH_MP4 OUTDIR"""
import sys,subprocess,numpy as np,soundfile as sf
from eng import SR,db,limit,loud,share
from make4 import LEAD4
I,O=sys.argv[1:3]
def score():
    S={}; tm=lambda i:2.35+2.3*(1-(1-i/10)**1.35)
    S['ocellus']=('parry-ultimate-echo',11.1,[('open',1.25,0)]+[(f'cut-{i+1}',tm(i)+.05,-1.5) for i in range(10)]+[('hold',4.78,0),('shut',5.62,0),('flick',7.72,0)]+[(f'shard-{i%5+1}',7.94+.055*i,-4+i*.25) for i in range(10)]+[('end',8.5,1)])
    RN=130; g=np.random.default_rng(5); fall=[(f'fall-{int(g.integers(6))+1}',4.47+1.5*(i/RN)+float(g.uniform(-.03,.045)),-5-(i%3)*2.5+3*np.sin(np.pi*i/RN)) for i in range(0,RN,2)]
    S['sagitta']=('archer-ultimate',8.2,[('open',1.05,0),('jump',1.55,0),('draw',2.25,0),('loose',3.,0),('split',3.62,-.5)]+fall+[('end',6.19,1)])
    F0,end,go,stop=[204,248,298],[272,300,332],3.35,4.12; eo=lambda u:1-(1-u)**3   # when the arrow reaches each of them
    tip=lambda t:190+14*(t-go)/.06 if t<go+.06 else 204+112*eo(min(1,(t-go-.06)/(stop-go-.06))); hit=[next((t for t in np.arange(go+.05,stop,.01) if tip(t)+i*15-8-(4 if i else 0)>=F0[i]),stop) for i in range(3)]; print('harrow hits',np.round(hit,2))
    S['harrow']=('warden-ultimate',7,[('open',.95,0)]+[(f'link-{i+1}',1.62+.83*(i/6)**.8,-2) for i in range(7)]+[('draw',1.85,0),('loose',3.35,0)]+[(f'hit-{i+1}',t,-1) for i,t in enumerate(hit)]+[('carry',3.5,-2),('end',4.12,1)])
    S['velella']=('jelly-ultimate',9.4,[('open',.95,0),('descend',1.95,0)]+[(f'grab-{i+1}',3.48+.07*i,-1) for i in range(3)]+[(f'drink-{i+1}',b,0) for i,b in enumerate((3.95,4.35,4.75,5.15))]+[('clench',5.53,0),('burst',5.95,1)]+[(f'heal-{i+1}',7.0+.2*i,0) for i in range(3)])
    return S
BIGS={'shut','end','loose','burst','split'}
for h,(clip,D,P) in score().items():
    N=int(D*SR); y=np.zeros((N,2)); big=sorted(t for n,t,_ in P if n in BIGS)
    for n,t,g in P:
        base=n.rsplit('-',1)[0] if n[-1].isdigit() else n; l=LEAD4.get(f'{h}-{base}',0); x=sf.read(f'out/u-{h}-{n}.wav',always_2d=True)[0].copy(); a=t-l
        nx=next((b for b in big if b>t+.03),None)   # everything steps back for the next big hit
        if nx is not None and nx-a<len(x)/SR: j=int((nx-a)*SR); m=min(j,int(.03*SR)); x[j:]*=db(-9); x[j-m:j]*=np.linspace(1,db(-9),m)[:,None]
        j=int(a*SR); x=x[:N-j]; y[j:j+len(x)]+=x*db(g)
    y=limit(y*db(-1.5),-1); q=int(.4*SR); y[-q:]*=np.linspace(1,0,q)[:,None]**1.5; sf.write(f'{O}/{h}.wav',y,SR,subtype='PCM_24')
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'{I}/{clip}.mp4','-i',f'{O}/{h}.wav','-map','0:v','-map','1:a','-vf','scale=960:-2','-c:v','libx264','-crf','25','-preset','fast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',f'{O}/{h}.mp4'],check=True)
    e=np.sqrt(np.convolve((y**2).mean(1),np.ones(480)/480,'same')); s=e[::4800]; print(h,'loudest at',round(e.argmax()/SR,2),'peak',round(20*np.log10(abs(y).max()),1),'share',np.round(share(y)*100).astype(int)); print('  dB per 0.1 s:',' '.join(f'{20*np.log10(v+1e-5):.0f}' for v in s))
