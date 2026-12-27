import json,sys,numpy as np,soundfile as sf,pyloudnorm as pn,subprocess
from eng import SR,db,limit
A={}
def wav(n):
    if n not in A: A[n]=sf.read(f'out/{n}.wav',always_2d=True)[0]
    return A[n]
def track(log,a,b,style):
    N=int((b-a+3)*SR); y=np.zeros((N,2)); near=lambda t,n,d=.02:any(e['n']==n and abs(e['t']-t)<d for e in log)
    def put(x,t,g=0,sink=None):
        t-=a; i=int(t*SR)
        if i<0: x=x[-i:]; i=0
        if sink is not None and sink-a>t:   # the next hit is coming: this tail steps back
            x=x.copy(); k=int((sink-a-t)*SR); 
            if k<len(x): x[k:]*=db(-7); m=min(k,int(.03*SR)); x[k-m:k]*=np.linspace(1,db(-7),m)[:,None]
        x=x[:max(0,N-i)]; y[i:i+len(x)]+=x*db(g)
    if style=='old':
        for e in log:
            if e['n'].startswith('old:'): put(wav('old-'+e['n'][4:]),e['t'])
        return y
    two=style in('razor','deep'); J=[e['t'] for e in log if e['n']=='judge']; hits=J+[e['t'] for e in log if e['n']=='deal']; cnt={}; done=set(); perfect=False; seen=set()
    var=lambda n,k:(cnt.__setitem__(n,cnt.get(n,-1)+1),cnt[n]%k+1)[1]
    who=None; sink=lambda t:min([h for h in hits if h>t+.15],default=None)
    for i,e in enumerate(log):
        t,n=e['t'],e['n']
        if n=='ask': who=e['c']
        if n=='say' and e['s'].startswith('Perfect'): perfect=True
        if n in('old:glint','old:gold','old:red'):
            c={'glint':'white','gold':'gold','red':'red'}[n[4:]]; j=min([x for x in J if x>t],default=None); put(wav('flash-'+c),t,-2)
            if j: put(wav('cue-'+c),j-.304,1.5)
        elif n=='judge':
            if e['r']=='parry':
                put(wav(f'parry-{"s" if two else style}-{var("p",4)}'),t,-1 if e['type']!=2 else .5,sink(t))
                if e['streak']>0: put(wav(f'streak-{min(5,e["streak"]+1)}'),t+.012,2)
            elif e['r']=='dodge': put(wav(f'dodge-{var("d",3)}'),t-.09,2)
            else: put(wav(f'hurt{"low" if two else ""}-{var("h",3)}'),t,0)
        elif n=='old:parry':
            if not (near(t,'judge') and ('j',t) not in seen): put(wav(f'glass-{var("g",2)}'),t+.02,-1)
            seen.add(('j',t))
        elif n=='deal':
            again=('d',round(t,2)) in done; done.add(('d',round(t,2)))
            if perfect: put(wav('counter'),t-.34,0,sink(t)); perfect=False
            elif again: put(wav(f'heavy-{var("b",3)}'),t-.06+.03,-9)
            elif e['c']=='bastion': put(wav(f'heavy-{var("b",3)}'),t-.06,-1,sink(t))
            elif two and e['crit']: put(wav('crit-'+{'razor':'snap','deep':'exec'}[style]),t-.2,-.5,sink(t))
            elif two: put(wav(f'blade-{style}-{var("s",3)}'),t-.1,-1)
            elif e['crit']: put(wav('crit'),t-.07,-1,sink(t))
            else: put(wav(f'slash-{var("s",3)}'),t-.07,-1)
            if e['broke']: put(wav('falter'),t+.05,-1.5)
        elif n=='old:cast': put(wav('cast'),t,0)
        elif n=='old:bell' : put(wav('turn'),t,1)
        elif n=='old:whoosh' and not any(near(t,q,.03) for q in('old:glint','old:gold','old:red','judge')): put(wav(f'lunge-{var("l",2)}'),t,1)
    return y
M=pn.Meter(SR)
def fin(y,L=-17):
    y=y*db(L-M.integrated_loudness(y)); return limit(y,-1)
if __name__=='__main__':
    for f,a,b,l in(('f2',3.2,22,'log12'),):
        log=json.load(open(f'{f}/{l}.json'))
        for st in('steel','razor','deep'):
            y=fin(track(log,a,b,st))[:int((b-a)*SR)]; k=int(.4*SR); y[-k:]*=np.linspace(1,0,k)[:,None]; sf.write(f'{f}-{st}.wav',y,SR,subtype='PCM_24'); print(f,st,'LUFS',round(M.integrated_loudness(y),1),'peak',round(20*np.log10(abs(y).max()),1))
        s=96 if f else 0
        subprocess.run(f'ffmpeg -v error -y -framerate 30 -start_number 96 -i {f}/%04d.jpg -vf scale=854:-2 -c:v libx264 -crf 31 -preset veryfast -pix_fmt yuv420p {f}.mp4',shell=True,check=True)
        for st in('steel','razor','deep'): subprocess.run(f'ffmpeg -v error -y -i {f}.mp4 -i {f}-{st}.wav -c:v copy -c:a aac -b:a 224k -movflags +faststart -shortest {f}-{st}.mp4',shell=True,check=True)
