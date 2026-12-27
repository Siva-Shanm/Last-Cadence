"""Ultimates and a fast fight, mixed the way the game should play them.
Speed rule: the moment of impact follows the game, the pitch never changes, tails of your own moves get shorter. Nothing changes while defending."""
import json,subprocess,numpy as np,soundfile as sf,mixf
from eng import SR,db,limit
from mixf import wav,fin
from make3 import LEAD
def tail(x,lead,s):
    """shorter tail when attacks are sped up; the first 80 ms after the impact are never touched"""
    if s<=1: return x
    t=np.arange(len(x))/SR-lead-.08; y=x*np.exp(-np.maximum(0,t)*(s-1)/.4)[:,None]; n=min(len(y),int((lead+.08+1.6/(s-1))*SR)); y=y[:n].copy(); q=int(.05*SR); y[-q:]*=np.linspace(1,0,q)[:,None]; return y
def place(P,N,s):
    """P: (piece, moment of impact, dB). A start that comes too late loses its first part, never the hit"""
    y=np.zeros((N,2)); P=sorted(P,key=lambda p:p[1])
    for i,(n,t,g) in enumerate(P):
        base=n if n in LEAD else n[2:].rsplit('-',1)[0] if n[-1].isdigit() else n[2:]; l=LEAD.get(base,0); x=tail(wav(n),l,s); a=t-l; lo=P[i-1][1]+.02 if i else 0
        if a<lo: c=int((min(lo,t)-a)*SR); x=x[c:].copy(); q=int(.004*SR); x[:q]*=np.linspace(0,1,q)[:,None]; a=min(lo,t)
        if i+1<len(P):
            k=int((P[i+1][1]-a)*SR)
            if k<len(x): x=x.copy(); x[k:]*=db(-7); m=max(1,min(k,int(.03*SR))); x[k-m:k]*=np.linspace(1,db(-7),m)[:,None]
        j=int(a*SR); x=x[:max(0,N-j)]; y[j:j+len(x)]+=x*db(g)
    return y
def score(h,d):
    L=d['log']; T=lambda *n:[e['t'] for e in L if e['n'] in n]; F=lambda k:[e['t']-1/60 for e in L if e.get('k')==k]; D=sorted({round(e['t'],3) for e in L if e['n']=='deal'}); p='u-'+h+'-'; o=[(p+'open',0,0)]
    if h=='vesper': o+=[(f'{p}cut-{i%3+1}',t+.02,-3+i*.4) for i,t in enumerate(T('old:whoosh'))]+[(p+'end',D[-1],0)]
    if h=='bastion': o+=[(p+'end',D[-1],0)]
    if h=='hex': o+=[(p+'end',T('old:bell')[-1],0)]
    if h=='tallow': o+=[(p+'hit',D[-1],0),(p+'heal',max(F('pillar')),0)]
    if h=='fathom': o+=[(f'{p}dive-{i+1}',t,-1) for i,t in enumerate(F('spray'))]+[(p+'end',D[-1],0)]
    if h=='ode': o+=[(f'{p}wave-{i+1}',t,-1) for i,t in enumerate(T('old:sing')[:3])]+[(p+'end',D[-1],0)]
    if h=='vigil': q=T('old:pick'); o+=[(p+'dial',T('old:heavy')[0],-3.5)]+[(f'{p}lamp-{i+5-len(q)+1}',t,-1) for i,t in enumerate(q)]+[(p+'end',max(F('ring')),1.5)]
    if h=='maul':
        b=[t for t in D if t<D[-1]-.4]; hv=T('old:heavy'); o=[(p+'open',0,0)]+[(f'{p}blow-{min(7,i//2+1)}',t,-3.5+i*.15) for i,t in enumerate(b)]+[(p+'eyes',hv[0],0),(p+'bite',D[-1],1)]+[(f'{p}fire-{i+1}',t,-1) for i,t in enumerate(T('old:cast')[1:])]
    return o
if __name__=='__main__':
    for h in 'vesper bastion hex tallow fathom ode vigil maul'.split():
        for u,s in(('u',1),('u2',2)):
            d=json.load(open(f'{u}/{h}/log.json')); nf=len(list(__import__('pathlib').Path(f'{u}/{h}').glob('*.jpg'))); P=score(h,d); N=int((nf/30+1.1)*SR); y=limit(place(P,N,s)*db(-1.5),-1); q=int(.35*SR); y[-q:]*=np.linspace(1,0,q)[:,None]**1.5; sf.write(f'{u}/{h}.wav',y,SR,subtype='PCM_24')
            subprocess.run(f'ffmpeg -v error -y -framerate 30 -i {u}/{h}/%04d.jpg -i {u}/{h}.wav -vf scale=854:-2,tpad=stop_mode=clone:stop_duration=1.1 -c:v libx264 -crf 30 -preset veryfast -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart {u}/{h}.mp4',shell=True,check=True)
            w=int(.01*SR); e=np.sqrt(np.convolve((y**2).mean(1),np.ones(w)/w,'same')); print(h,s,len(P),'pieces, hit at',round(P[[i for i,p in enumerate(P) if p[0].split('-')[2] in('end','bite','hit')][-1]][1],2),'loudest',round(int(e.argmax())/SR,2),'last 0.4s dB',round(20*np.log10(e[-int(.4*SR)]/e.max()+1e-6)))
    # the same fight, attacks at 2x: only sounds of your own moves change
    MOVE=('blade','crit','heavy','counter','cast','lunge'); LE=dict(blade=.1,crit=.2,heavy=.06,counter=.34); s=2
    log=json.load(open('f3b/log8.json')); old=mixf.wav; mixf.wav=lambda n:tail(old(n),LE.get(n.split('-')[0],.05),s) if n.split('-')[0] in MOVE else old(n)
    a,b=2.2,15; y=fin(mixf.track(log,a,b,'razor'))[:int((b-a)*SR)].copy(); q=int(.4*SR); y[-q:]*=np.linspace(1,0,q)[:,None]; sf.write('f3.wav',y,SR,subtype='PCM_24')
    subprocess.run('ffmpeg -v error -y -framerate 30 -start_number 66 -i f3/%04d.jpg -i f3.wav -vf scale=854:-2 -c:v libx264 -crf 31 -preset veryfast -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest f3.mp4',shell=True,check=True)
