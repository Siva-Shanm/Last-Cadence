"""Offline sound engine: real recordings + modelled metal/glass + shaped air + sub, one shared room, mastered."""
import numpy as np, soundfile as sf
from scipy import signal as sg
from pathlib import Path
SR=48000; SRC=Path(__file__).parent/'src'; W=SRC/'fantasy-weapons-and-apparel-sfx-library/sfx'; B=SRC/'75-cc0-breaking-falling-hit-sfx'; H=SRC/'37-hitspunches/hits'; M=SRC/'100-cc0-metal-and-wood-sfx'; R5=SRC/'50-rpg-sound-effects/OGG'
rng=np.random.default_rng(7)
db=lambda x:10**(x/20)
def filt(x,lo=None,hi=None,o=2):
    if lo: x=sg.sosfilt(sg.butter(o,lo,'hp',fs=SR,output='sos'),x,axis=0)
    if hi: x=sg.sosfilt(sg.butter(o,min(hi,23000),'lp',fs=SR,output='sos'),x,axis=0)
    return x
def eq(x,f,g,q=1.):
    A=10**(g/40);w=2*np.pi*f/SR;a=np.sin(w)/2/q;c=np.cos(w)
    return sg.lfilter(np.array([1+a*A,-2*c,1-a*A])/(1+a/A),np.array([1,-2*c/(1+a/A),(1-a/A)/(1+a/A)])if 0 else np.array([1+a/A,-2*c,1-a/A])/(1+a/A),x,axis=0)
def smp(p,semi=0,lo=None,hi=None,start=None,dur=None,fade=.02,pre=.001,w=1.,tame=True):
    """a recording: trimmed to its hit, repitched, filtered, peak 1"""
    f=next(iter(sorted(Path(p).parent.glob(Path(p).name+'*')))); x,sr=sf.read(f,always_2d=True); x=x[:,:2] if x.shape[1]>1 else np.repeat(x,2,1)
    x=sg.resample_poly(x,SR,sr) if sr!=SR else x
    if semi:
        r=2**(semi/12); n=int(len(x)/r); t=np.arange(n)*r; x=np.stack([np.interp(t,np.arange(len(x)),x[:,c]) for c in(0,1)],1)
    if start is None:
        e=abs(x).max(1); on=int(np.argmax(e>.25*e.max())); s=max(0,on-int(pre*SR))
    else: s=int(start*SR)
    x=x[s:s+int(dur*SR)] if dur else x[s:]
    if lo or hi: x=filt(x,lo,hi)
    if tame: x=settle(x)
    k=int(.0006*SR); x=x.copy(); x[:k]*=np.linspace(0,1,k)[:,None]; k=min(len(x),int(fade*SR)); x[-k:]*=np.linspace(1,0,k)[:,None]**2
    if w!=1: m=x.mean(1,keepdims=True); x=m+(x-m)*w
    return x/(abs(x).max()+1e-9)
def settle(x,win=.03):
    """one hit only: after the peak the level may only go down, so a second knock in the recording cannot be heard"""
    w=int(win*SR); e=np.sqrt(np.convolve((x**2).mean(1),np.ones(w)/w,'same'))+1e-6; p=int(e.argmax()); g=np.ones(len(x)); roof=np.minimum.accumulate(e[p:]); g[p:]=np.minimum(1,roof*1.12/e[p:]); return x*np.convolve(np.pad(g,w//4,'edge'),np.ones(w//2)/(w//2),'same')[w//4:w//4+len(x)][:,None]
def T(d): return np.arange(int(d*SR))/SR
def modal(f,amps,dec,d,det=.0016,hard=1.,ph=None):
    """struck metal: each partial is a close pair, a little different left and right, so it shimmers like real steel"""
    t=T(d); y=np.zeros((len(t),2))
    for fr,a,dc in zip(f,amps,dec):
        if fr>20000: continue
        for c in(0,1):
            for k in(-1,1): y[:,c]+=a*(.72 if k>0 else .28)*np.sin(2*np.pi*fr*(1+k*det*rng.uniform(.5,1)+(c-.5)*det*.6)*t+rng.uniform(0,6.28))*np.exp(-t/dc*(1 if k>0 else 1.25))
    y*=(1-np.exp(-t/.0004*hard))[:,None]; q=int(.4*len(t)); y[-q:]*=(np.cos(np.linspace(0,np.pi,q))*.5+.5)[:,None]; return y/(abs(y).max()+1e-9)
def sub(f0,f1,tau,dec,d,drive=1.6,atk=.0015):
    t=T(d); f=f1+(f0-f1)*np.exp(-t/tau); y=np.tanh(np.sin(2*np.pi*np.cumsum(f)/SR)*drive*np.exp(-t/dec/1.5))/np.tanh(drive)*np.exp(-t/dec)*(1-np.exp(-t/atk)); k=int(.45*len(y)); y[-k:]*=np.cos(np.linspace(0,np.pi/2,k))**2; return np.stack([y,y],1)
def air(d,cen,amp,bw=.55,pan=None,rough=0.,tilt=0):
    """moving air: noise shaped over time and pitch. cen, amp, pan are functions of 0..1"""
    n=int(d*SR); N=1024; hop=128; out=np.zeros((n+2*N,2)); fr=np.fft.rfftfreq(N,1/SR)+1; win=np.hanning(N)
    nz=rng.standard_normal((n+2*N,2)); nz[:,1]=.55*nz[:,0]+.83*nz[:,1]
    for i in range(0,n+N,hop):
        u=np.clip((i+N/2-N)/n+.0,0,1); c=cen(u); g=np.exp(-.5*(np.log2(fr/c)/bw)**2)*(fr/1000)**tilt
        if rough: g*=1+rough*np.sin(fr/90+i*.01)
        out[i:i+N]+=np.fft.irfft(np.fft.rfft(nz[i:i+N]*win[:,None],axis=0)*g[:,None],axis=0)*win[:,None]
    y=out[N:N+n]; u=np.arange(n)/n; y/=np.sqrt(np.mean(y**2)); y*=np.array(amp(u))[:,None]
    if pan: p=np.clip(pan(u),-1,1); y[:,0]*=np.cos((p+1)*np.pi/4)*1.41; y[:,1]*=np.sin((p+1)*np.pi/4)*1.41
    return y/(abs(y).max()+1e-9)
def click(ms=1.2,lo=2500):
    n=int(.02*SR); x=rng.standard_normal((n,2))*np.exp(-np.arange(n)/SR/(ms/1000))[:,None]; x[:,1]=.7*x[:,0]+.3*x[:,1]; x=filt(x,lo); return x/abs(x).max()
def room(d=1.2,bright=7000,early=1.,dark=.45,predelay=.008):
    """a stone hall: a few clear reflections, then a tail whose highs die first"""
    n=int(d*1.3*SR); t=np.arange(n)/SR; y=np.zeros((n,2)); edges=[120,400,1200,3500,bright]
    for i in range(4):
        z=rng.standard_normal((n,2)); z=filt(z,edges[i],edges[i+1]); r=d*(1-dark*i/3); y+=z/np.sqrt((z**2).mean())*np.exp(-6.9*t/r)[:,None]*[.8,1,.8,.5][i]
    y*=(1-np.exp(-t/.02))[:,None]; y/=np.sqrt((y**2).sum()/2)
    e=np.zeros((n,2))
    for k in range(9): e[int(rng.uniform(.006,.055)*SR),k%2]+=rng.choice([-1,1])*.35*early*.88**k
    y=y+filt(e,200,6000); return np.concatenate([np.zeros((int(predelay*SR),2)),y])
HALL=room(1.5); PLATE=room(.7,9500,.6,.3,.004); BIG=room(1.9,6000,1.,.6,.014)
def verb(x,ir): return np.stack([sg.fftconvolve(x[:,c],ir[:,c]) for c in(0,1)],1)
def mix(*L):
    """L: (sound, dB, start seconds)"""
    L=[(x[int(-t*SR):],g,0) if t<0 else (x,g,t) for x,g,t in L]
    n=max(int(l[2]*SR)+len(l[0]) for l in L); y=np.zeros((n,2))
    for x,g,t in L: i=int(t*SR); y[i:i+len(x)]+=x*db(g)
    return y
def comp(x,th=-14,ratio=3,atk=.006,rel=.09,mk=0):
    """glue: lets the first milliseconds through, then holds the rest together"""
    e=abs(x).max(1); a,r=np.exp(-1/(atk*SR)),np.exp(-1/(rel*SR)); g=np.empty(len(e)); s=0.
    for i,v in enumerate(e): s=(a if v>s else r)*s+(1-(a if v>s else r))*v; g[i]=s
    lv=20*np.log10(g+1e-6); gr=np.minimum(0,(th-lv)*(1-1/ratio)); return x*db(gr+mk)[:,None]
def sat(x,d=1.4):
    u=sg.resample_poly(x,4,1); u=np.tanh(u*d)/np.tanh(d); return sg.resample_poly(u,1,4)[:len(x)]
def limit(x,ceil=-1.):
    c=db(ceil); up=abs(sg.resample_poly(x,4,1)).max(1); pk=up[:len(up)//4*4].reshape(-1,4).max(1); pk=np.pad(pk,(0,max(0,len(x)-len(pk))))[:len(x)]
    g=np.minimum(1,c/np.maximum(pk,1e-9)); L=int(.0015*SR); from scipy.ndimage import minimum_filter1d,uniform_filter1d
    g=uniform_filter1d(minimum_filter1d(g,2*L+1),L); return x*g[:,None]
def loud(x):
    """loudness of the loudest 100 ms, weighted like the ear"""
    y=filt(eq(x,3000,4,.6),130,o=1); p=(y**2).sum(1); w=int(.1*SR); 
    if len(p)<w: p=np.pad(p,(0,w-len(p)))
    c=np.cumsum(np.pad(p,(1,0))); return 10*np.log10((c[w:]-c[:-w]).max()/w+1e-12)
BAND=((30,120),(120,500),(500,2000),(2000,6000),(6000,20000))
def share(x):
    X=(abs(np.fft.rfft(x,axis=0))**2).sum(1); f=np.fft.rfftfreq(len(x),1/SR); E=np.array([X[(f>=a)&(f<b)].sum() for a,b in BAND]); return E/E.sum()
def shape(x,want,cap=10):
    """pull the tone towards a balance (share of energy per band) with broad, gentle filters"""
    want=np.array(want,float)/sum(want); g=np.zeros(5); y=x
    for _ in range(14):
        e=share(y); g=np.clip(g+.6*10*np.log10(want/np.maximum(e,1e-5)),-cap,cap); g-=g.mean()*.5; y=x
        for f,q,v in zip((62,245,1000,3400,10000),(.75,.7,.7,.8,.7),g): y=eq(y,f,v,q)
    return y
def master(x,wet=None,ir=None,g=-14,target=-12,width=1.,glue=True,want=None):
    if want is not None: x=shape(filt(x,32),want)
    if ir is not None: v=verb(filt(x,180),ir)*db(g); x=np.pad(x,((0,len(v)-len(x)),(0,0)))+v
    x=filt(x,32); lo=filt(x,None,140); m=lo.mean(1,keepdims=True); x=x-lo+m   # bass in the middle, works on phone speakers and headphones
    if glue: x=comp(x)
    x=x*db(target-loud(x)); x=limit(sat(x*.9,1.15)); 
    x=x*1.0
    e=np.where(abs(x).max(1)>db(-66))[0][-1]+1; x=x[:e].copy(); k=min(len(x)//2,int(.06*SR)); x[-k:]*=(np.cos(np.linspace(0,np.pi,k))*.5+.5)[:,None]; return x
