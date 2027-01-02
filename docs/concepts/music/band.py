"""The instruments and the mix for the music. Everything is modelled here, no samples. Each piece is a loop: what rings past its end is folded back to its start, so there is no seam."""
import numpy as np
from scipy import signal as sg
from functools import lru_cache
SR=44100
hz=lambda m:440*2**((m-69)/12)
NM={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def mid(n):
    """'Eb4' to a note number"""
    if isinstance(n,(int,float)): return n
    k=NM[n[0]]; i=1
    while n[i] in '#b': k+=1 if n[i]=='#' else -1; i+=1
    return k+12*(int(n[i:])+1)
def filt(x,lo=None,hi=None,o=2):
    if lo: x=sg.sosfilt(sg.butter(o,lo,'hp',fs=SR,output='sos'),x,axis=0)
    if hi: x=sg.sosfilt(sg.butter(o,min(hi,SR*.45),'lp',fs=SR,output='sos'),x,axis=0)
    return x
def res(x,f,q,g):
    """a bump in the spectrum"""
    A=10**(g/40);w=2*np.pi*f/SR;a=np.sin(w)/2/q;c=np.cos(w);return sg.lfilter(np.array([1+a*A,-2*c,1-a*A])/(1+a/A),np.array([1,-2*c/(1+a/A),(1-a/A)/(1+a/A)]),x,axis=0)
def env(n,a,r,hold):
    """rise, stay, fall. hold is where the fall starts, all in seconds"""
    t=np.arange(n)/SR; e=np.clip(t/a,0,1); e=e*e*(3-2*e); return e*np.where(t>hold,np.exp(-(t-hold)/r),1)
def pan(x,p):
    a=(p+1)*np.pi/4; return np.stack([x*np.cos(a),x*np.sin(a)],1) if x.ndim==1 else x*np.array([np.cos(a),np.sin(a)])*1.1
R=lambda *k:np.random.default_rng(abs(hash(k))%2**32 if 0 else int(sum((i+1)*997*float(v if not isinstance(v,str) else sum(map(ord,v))) for i,v in enumerate(k)))%2**31)
def saws(f,n,cents,seed,vib=0,vr=5.2,vd=.25):
    """several players on one note: additive saws, each a little off and with its own slow vibrato"""
    t=np.arange(n)/SR; r=R('saw',f,seed); out=np.zeros((n,2)); K=int(min(26,9000//f))
    for c in cents:
        d=vib*np.clip(t/vd-1,0,1)*np.sin(2*np.pi*(vr+r.uniform(-.5,.5))*t+r.uniform(0,6.3)); ph=2*np.pi*np.cumsum(f*2**((c+d+4*np.sin(2*np.pi*r.uniform(.1,.35)*t+r.uniform(0,6.3)))/1200))/SR+r.uniform(0,6.3)
        z=np.exp(1j*ph); w=z.copy(); y=np.zeros(n)
        for k in range(1,K+1): y+=w.imag/k**1.08; w*=z
        p=r.uniform(.15,.85); out+=np.stack([y*np.cos(p*1.57),y*np.sin(p*1.57)],1)
    return out/len(cents)**.7
@lru_cache(4000)
def harp(m,v,d):
    """a plucked string"""
    f=hz(m); n=int(SR*min(d+1.6,3.4)); N=SR/f; L=int(N); fr=N-L-.5; fr,L=(fr,L) if fr>=0 else (fr+1,L-1); r=R('h',m); b=filt(r.uniform(-1,1,L),None,900+5200*v); p=max(2,int(L*.18)); b=b-np.roll(b,p); x=np.zeros(n); x[:L]=b
    g=.5*.998**(1 if f<400 else 2); a=np.zeros(L+3); a[0]=1; h=np.convolve([g,g],[1-fr,fr]); a[L:L+3]=-h; y=sg.lfilter([1],a,x); y=res(res(y,220,1,3),1900,1,2); y=filt(y,f*.6)*np.exp(-np.arange(n)/SR/(1.5 if f<300 else 1.1)); y*=env(n,.0008,.35,d+.5); return y/abs(y).max()*v
@lru_cache(4000)
def felt(m,v,d):
    """a soft piano"""
    f=hz(m); n=int(SR*min(d+1.5,6)); t=np.arange(n)/SR; r=R('f',m); y=np.zeros((n,2)); B=.00035*(f/260)**1.2
    for k in range(1,int(min(18,8000//f))+1):
        fk=f*k*np.sqrt(1+B*k*k); a=np.exp(-k*(.42-.2*v))*abs(np.sin(np.pi*k/7.6))**.5; dk=3.2/(1+.28*k)*(260/f)**.45
        for c in(0,1): y[:,c]+=a*(.7*np.exp(-t/dk)+.3*np.exp(-t/dk/3))*np.sin(2*np.pi*fk*(1+(c-.5)*.0006)*t+r.uniform(0,6.3))
    h=filt(r.standard_normal(n),180,900)*np.exp(-t/.018)*.06; y+=h[:,None]; y*=env(n,.003,.28,d)[:,None]; return y/abs(y).max()*v
@lru_cache(4000)
def strings(m,v,d,bright=2200,a=.28,r=.45):
    f=hz(m); n=int(SR*(d+r*3.5)); y=saws(f,n,(-9,-5,-1,2,6,10),'s',9); y=filt(y,f*.7,bright*(.7+.5*v),1); y=res(res(filt(y,None,bright*2.2),320,1.2,2),1100,1,-3); return y*env(n,a,r,d-.03)[:,None]/2*v
@lru_cache(4000)
def stac(m,v,d):
    """short bowed notes"""
    f=hz(m); n=int(SR*.42); y=saws(f,n,(-8,-2,3,8),'t',0); t=np.arange(n)/SR; y=filt(y,f*.7,1500+2600*v,1); y+=filt(R('b',m).standard_normal((n,2)),1200,5000)*np.exp(-t/.012)[:,None]*.25; return y*((1-np.exp(-t/.006))*np.exp(-t/.11))[:,None]/2*v
@lru_cache(4000)
def cello(m,v,d):
    """one player, close: the melody"""
    f=hz(m); n=int(SR*(d+.9)); y=saws(f,n,(-2,2),'c',22,5.4,.22); t=np.arange(n)/SR; y+=filt(R('cb',m).standard_normal((n,2)),900,4200)*.035; y=filt(y,f*.6,1500+1500*v,1); y=res(res(res(y,240,2,4),480,2,3),2700,1.5,3); e=env(n,.09,.2,d-.04)*(.82+.18*np.clip(t/.5,0,1)); return y*e[:,None]/1.5*v
@lru_cache(4000)
def horn(m,v,d):
    """brass: the louder, the brighter, and it opens as it starts"""
    f=hz(m); n=int(SR*(d+.7)); t=np.arange(n)/SR; r=R('hn',m); e=env(n,.07,.16,d-.05); op=e*(.75+.25*np.exp(-t/.25)); y=np.zeros((n,2))
    for c,p in((-4,.3),(3,.7),(0,.5)):
        ph=2*np.pi*np.cumsum(f*2**((c+7*np.clip(t/.4-1,0,1)*np.sin(2*np.pi*4.9*t+c))/1200)*(1-.012*np.exp(-t/.03)))/SR
        for k in range(1,int(min(22,7500//f))+1): a=np.exp(-(k-1)*(.95-.62*v)*(1.35-.6*op))*(1 if k>1 else .8); y+=(a*np.sin(k*ph))[:,None]*[np.cos(p*1.57),np.sin(p*1.57)]
    return res(y,550,1.4,3)*e[:,None]/4.5*v
@lru_cache(4000)
def voices(m,v,d,vow='a',a=.32,r=.5):
    """a far choir. a short a: they shout"""
    f=hz(m); n=int(SR*(d+1.6)); y=saws(f,n,(-14,-8,-3,2,7,12),'v',26,5.3,.3); F={'a':((720,6,15),(1150,7,11),(2700,8,7)),'o':((450,6,15),(820,7,10),(2600,8,3)),'u':((330,5,14),(700,7,6),(2400,8,1))}[vow]
    b=filt(y,f*.8,900,1)*.25; z=b.copy()
    for c,q,g in F: bp=sg.sosfilt(sg.butter(1,[c*(1-.5/q*1.6),c*(1+.5/q*1.6)],'bp',fs=SR,output='sos'),y,axis=0); z+=bp*10**((g-15)/20)*1.6
    z+=filt(R('br',m).standard_normal((n,2)),2200,6000)*.008; return z*env(n,a,r,d-.1 if a>.1 else d)[:,None]*1.1*v
@lru_cache(4000)
def flute(m,v,d):
    f=hz(m); n=int(SR*(d+.5)); t=np.arange(n)/SR; vb=np.clip(t/.3-.8,0,1)*np.sin(2*np.pi*5.1*t); ph=2*np.pi*np.cumsum(f*2**((vb*11-25*np.exp(-t/.03))/1200))/SR; y=np.sin(ph)+.32*np.sin(2*ph+.4)+.11*np.sin(3*ph)+.04*np.sin(4*ph); y*=1+.1*vb; w=R('fl',m).standard_normal(n); y+=sg.sosfilt(sg.butter(1,[f*.9,min(f*3.4,15000)],'bp',fs=SR,output='sos'),w)*(.16+.5*np.exp(-t/.03)); return y*env(n,.045,.12,d-.03)*.55*v
@lru_cache(4000)
def glassy(m,v,d):
    """struck glass"""
    f=hz(m); n=int(SR*2.8); t=np.arange(n)/SR; y=np.zeros((n,2)); r=R('g',m)
    for k,a,dc in((1,1,1.5),(2.76,.33,.6),(5.4,.13,.28),(8.9,.05,.12)):
        if f*k<15000:
            for c in(0,1): y[:,c]+=a*np.exp(-t/dc*(f/700)**.3)*np.sin(2*np.pi*f*k*(1+(c-.5)*.0012)*t+r.uniform(0,6.3))
    return y*(1-np.exp(-t/.001))[:,None]*.5*v
@lru_cache(4000)
def toll(m,v,d):
    """a big bell, only for the Belfry"""
    f=hz(m); n=int(SR*7); t=np.arange(n)/SR; y=np.zeros((n,2)); r=R('tl',m)
    for k,a,dc in((.5,.5,4.2),(1,.75,3),(1.19,.5,2.4),(1.5,.3,1.8),(2,.6,1.5),(2.51,.25,.9),(3.01,.2,.7),(4.1,.16,.45),(5.4,.1,.28)):
        for c in(0,1): y[:,c]+=a*np.exp(-t/dc)*np.sin(2*np.pi*f*k*(1+(c-.5)*.0014)*t+r.uniform(0,6.3))
    return y*(1-np.exp(-t/.002))[:,None]*.34*v
@lru_cache(4000)
def bass(m,v,d):
    f=hz(m); n=int(SR*(d+.35)); t=np.arange(n)/SR; y=saws(f,n,(-3,3),'bs',0); y=filt(y,None,420+500*v,2); y+=(np.sin(2*np.pi*f*t)*1.1)[:,None]; return np.tanh(y*.9)*env(n,.012,.09,d-.02)[:,None]*(.75+.25*np.exp(-t/.25))[:,None]*.75*v
@lru_cache(4000)
def gtr(m,v,d,mute=0,third=None):
    """two distorted guitars, left and right, on a power chord. mute: palm on the strings"""
    f=hz(m); n=int(SR*(d+(.06 if mute else .12))); t=np.arange(n)/SR; out=np.zeros((n,2))
    for c in(0,1):
        r=R('gt',m,c,mute); x=np.zeros(n)
        for q,a in((1,1),(1.4983,.8),(2,.55)):
            ph=2*np.pi*f*q*(1+(c-.5)*.0016+r.normal(0,.0006))*t+r.uniform(0,6.3)
            for k in range(1,int(min(16,5200//(f*q)))+1): x+=a*np.sin(k*ph)*abs(np.sin(np.pi*k*.13))/k**.75*np.exp(-t*k*(2.6 if mute else .22))
        x+=filt(r.standard_normal(n),900,4200)*np.exp(-t/.006)*.9; x*=np.exp(-t/.075) if mute else np.exp(-t/2.6); x=filt(x,110 if mute else 90); y=np.tanh(x*(5 if mute else 6.5)*(.6+.4*v)+.12)
        y=filt(filt(y,75),None,4300,4); y=res(res(res(y,115,1.1,5 if mute else 2),480,1,-4),2300,1.2,4); out[:,c]+=y; out[:,1-c]+=y*.12
    return out*env(n,.002,.03,d)[:,None]*.5*v
@lru_cache(4000)
def grit(m,v,d):
    """a bass with teeth"""
    f=hz(m); n=int(SR*(d+.08)); t=np.arange(n)/SR; y=saws(f,n,(-5,4),'gb',0).mean(1); y=np.tanh(filt(y,None,1600)*3.2); y=filt(y,200,2600)*.5+np.tanh(np.sin(2*np.pi*f*t)*1.8)*.9+np.tanh(filt(R('gbn',m).standard_normal(n),700,2500)*np.exp(-t/.008))*.4; y*=env(n,.004,.04,d-.01)*(.7+.3*np.exp(-t/.12)); return np.stack([y,y],1)*.7*v
@lru_cache(4000)
def organ(m,v,d):
    """pipes: five stops, each pipe a little off"""
    f=hz(m); n=int(SR*(d+.35)); t=np.arange(n)/SR; y=np.zeros((n,2)); r=R('or',m)
    for k,a in((.5,.5),(1,1),(2,.8),(3,.34),(4,.5),(6,.2),(8,.26)):
        if f*k<9000:
            for c in(0,1):
                ph=2*np.pi*f*k*(1+r.normal(0,.0007))*t+r.uniform(0,6.3); y[:,c]+=a*(np.sin(ph)+.3*np.sin(2*ph)+.16*np.sin(3*ph))
    y+=filt(R('orn',m).standard_normal((n,2)),1800,6000)*np.exp(-t/.02)[:,None]*.25; return y*env(n,.014,.07,d-.02)[:,None]*.25*v
@lru_cache(4000)
def violin(m,v,d):
    """one fiddle, pressed hard"""
    f=hz(m); n=int(SR*(d+.35)); t=np.arange(n)/SR; y=saws(f,n,(-3,4),'vl',30,6.1,.13); y+=filt(R('vb',m).standard_normal((n,2)),1400,7000)*(.05+.5*np.exp(-t/.02))[:,None]; y=filt(y,f*.7,3200+3200*v,1); y=res(res(res(y,500,2,3),1200,2,-2),3000,1.4,5); return y*(env(n,.018,.09,d-.03)*(.8+.35*np.exp(-t/.07)))[:,None]/1.5*v
@lru_cache(4000)
def blast(m,v,d):
    """low brass, far too loud: octave and fifth, tearing"""
    f=hz(m); n=int(SR*(d+.9)); t=np.arange(n)/SR; y=saws(f,n,(-9,-3,3,10),'bl',0)+.7*saws(f*1.4983,n,(-6,5),'bl2',0)+.6*saws(f*2,n,(-7,6),'bl3',0); y=filt(y,40,700)*.9+filt(y,700,3600)*(np.clip(t/.09,0,1)*np.exp(-t/.7))[:,None]*1.5; return np.tanh(y*1.5)*env(n,.03,.3,d-.05)[:,None]*.7*v
def _n(k,n): return R('n',sum(map(ord,k))).standard_normal(n)
@lru_cache(200)
def drum(k,v):
    """taiko, low (bigger), frame, rim, shake, snare, clack (rail joint), hiss (steam), tick, swell, crash"""
    dur={'taiko':1.1,'low':2.2,'frame':.5,'rim':.12,'shake':.11,'snare':.3,'clack':.2,'hiss':.55,'tick':.08,'swell':2.2,'crash':3.2,'kick':.42,'sn':.62,'hat':.07,'open':.34,'ride':.8,'tom':.6,'tomlo':.75,'clap':.3}[k]; n=int(SR*dur); t=np.arange(n)/SR; w=_n(k,n)
    if k in('taiko','low'): a,b,dc=(150,62,.3) if k=='taiko' else (95,41,.75); y=np.sin(2*np.pi*np.cumsum(b+(a-b)*np.exp(-t/.035))/SR)*np.exp(-t/dc)+.3*np.sin(2*np.pi*b*1.59*t)*np.exp(-t/dc*2.4)+filt(w,120,1400)*np.exp(-t/.03)*.5; y=np.tanh(y*1.5)*.9
    elif k=='frame': y=np.sin(2*np.pi*np.cumsum(112+70*np.exp(-t/.02))/SR)*np.exp(-t/.13)+filt(w,500,3800)*np.exp(-t/.028)*.35
    elif k=='rim': y=(np.sin(2*np.pi*860*t)+.6*np.sin(2*np.pi*1420*t))*np.exp(-t/.014)*.6+filt(w,1500)*np.exp(-t/.004)*.4
    elif k=='shake': y=filt(w,5200,11000)*np.sin(np.pi*np.clip(t/dur,0,1))**2*.5
    elif k=='snare': y=np.sin(2*np.pi*190*t)*np.exp(-t/.05)*.45+filt(w,1100,7500)*np.exp(-t/.075)*.5
    elif k=='clack': y=(np.sin(2*np.pi*310*t)*.6+np.sin(2*np.pi*742*t)*.4+np.sin(2*np.pi*1630*t)*.18)*np.exp(-t/.03)+np.sin(2*np.pi*88*t)*np.exp(-t/.06)*.8+filt(w,900,4200)*np.exp(-t/.012)*.4
    elif k=='hiss': y=filt(w,2600,8500)*(1-np.exp(-t/.05))*np.exp(-t/.16)*.5
    elif k=='tick': y=filt(w,2500,7000)*np.exp(-t/.003)*.7+np.sin(2*np.pi*2100*t)*np.exp(-t/.007)*.4
    elif k=='kick': y=np.tanh((np.sin(2*np.pi*np.cumsum(47+165*np.exp(-t/.017))/SR)*np.exp(-t/.13)*1.5+filt(w,2200,7000)*np.exp(-t/.0035)*.9)*1.6)*.95
    elif k=='sn': y=np.tanh((np.sin(2*np.pi*np.cumsum(188+110*np.exp(-t/.012))/SR)*np.exp(-t/.075)*1.1+np.sin(2*np.pi*331*t)*np.exp(-t/.045)*.4+filt(w,900,10000)*(np.exp(-t/.06)+.28*np.exp(-t/.2))*.95)*1.7)*.85
    elif k in('hat','open'): y=filt(w,6800,14000)*np.exp(-t/(.018 if k=='hat' else .12))*.7
    elif k=='ride': y=(sum(np.sin(2*np.pi*q*t) for q in(3120,4480,5330,7210))*.07+filt(w,5000,12000)*.12)*np.exp(-t/.28)+np.sin(2*np.pi*2950*t)*np.exp(-t/.02)*.2
    elif k in('tom','tomlo'): b=118 if k=='tom' else 78; y=np.tanh((np.sin(2*np.pi*np.cumsum(b+b*.8*np.exp(-t/.03))/SR)*np.exp(-t/.2)+filt(w,300,3000)*np.exp(-t/.02)*.5)*1.6)*.9
    elif k=='clap': y=filt(w,900,6500)*sum(np.where(t>=q,np.exp(-np.clip(t-q,0,1)/(.006 if q<.02 else .05)),0) for q in(0,.009,.021))*.6
    elif k=='swell': y=filt(w,2600,9000)*(t/dur)**2.6*.45*np.clip((dur-t)/.02,0,1)
    else: y=filt(w,1600,11000)*np.exp(-t/.8)*.42+filt(w,300,1600)*np.exp(-t/.25)*.2
    return y*v
def hall(d=2.4,bright=5200,seed=3):
    n=int(d*1.2*SR); t=np.arange(n)/SR; r=np.random.default_rng(seed); y=np.zeros((n,2)); e=[140,420,1300,3000,bright]
    for i in range(4): z=filt(filt(r.standard_normal((n,2)),e[i]),None,e[i+1]); y+=z/np.sqrt((z**2).mean())*np.exp(-6.9*t/(d*(1-.16*i)))[:,None]*[.55,1,.7,.35][i]
    y*=(1-np.exp(-t/.03))[:,None]; y=np.concatenate([np.zeros((int(.018*SR),2)),y]); return y/np.sqrt((y**2).sum()/2)
class Loop:
    """bars of music in one circle. bus: dry sum for each part with its level, place and share of the hall"""
    def __init__(s,bpm,bars,beats=4,swing=0): s.b=60/bpm; s.n=int(round(bars*beats*s.b*SR)); s.beats=beats; s.bars=bars; s.r=np.random.default_rng(11); s.parts={}; s.swing=swing
    def put(s,part,x,bar,beat,g=1.,p=0.,hum=.006):
        b=s.parts.setdefault(part,np.zeros((s.n,2))); 
        if s.swing and abs(beat*2%2-1)<.01: beat+=s.swing
        i=int(((bar*s.beats+beat)*s.b+s.r.normal(0,hum))*SR); x=pan(x,p)*g*(1+s.r.normal(0,.035)); k=0
        while k<len(x):
            j=(i+k)%s.n; m=min(len(x)-k,s.n-j); b[j:j+m]+=x[k:k+m]; k+=m
    def line(s,part,ins,notes,bar=0,v=.7,tr=0,p=0.,g=1.,leg=1.,**kw):
        """'D5:1.5 r:.5 F5:1' from that bar on"""
        at=0.
        for w in notes.split():
            n,d=w.split(':'); ac=v*(1.18 if n.endswith('!') else 1); n=n.rstrip('!'); d=float(d)
            if n!='r':
                for q in n.split('+'): s.put(part,ins(mid(q)+tr,round(min(1,ac*(1.06 if at%s.beats<.01 else 1)),2),round(d*s.b*leg,3),**kw),bar,at,g,p)
            at+=d
        return at/s.beats
    def hit(s,part,k,grid,bars,v=.7,p=0.,step=.5,g=1.):
        """'X.x.' for each step: X loud, x normal, o soft"""
        for b in bars:
            for i,c in enumerate(grid):
                if c in 'Xxo': s.put(part,drum(k,round(v*{'X':1,'x':.72,'o':.45}[c],2)),b,i*step,g,p,.004)
    def pump(s,parts=('kick','sn'),rel=.085):
        """0 to 1, up at every blow: what the others make room for"""
        k=np.exp(-np.arange(int(rel*5*SR))/SR/rel); K=np.zeros(s.n); K[:len(k)]=k; y=sum((s.parts[p]**2).sum(1)/(s.parts[p]**2).sum(1).max() for p in parts if p in s.parts); e=np.sqrt(np.clip(np.fft.irfft(np.fft.rfft(y)*np.fft.rfft(K),n=s.n),0,None)); return np.clip(e/np.percentile(e,93),0,1)
    def mix(s,lv,ir,duck=None,deep=.55):
        """lv: part -> (dB, hall dB). duck: a pump(), everything that is not struck goes down by deep under it"""
        N=s.n; dry=np.zeros((N,2)); send=np.zeros((N,2)); hard=('kick','sn','dbl','tom','fill','cym','clap','rail')
        for k,x in s.parts.items():
            g,w=lv[k]; rms=np.sqrt((x**2).mean())+1e-9; x=x/rms*10**(g/20)*.1; x=x if duck is None or k in hard else x*(1-deep*duck)[:,None]; dry+=x; send+=x*10**(w/20)
        L=int(np.ceil(len(ir)/N))*N; h=np.zeros((L,2)); h[:len(ir)]=ir; h=h.reshape(-1,N,2).sum(0); return dry+np.fft.irfft(np.fft.rfft(send,axis=0)*np.fft.rfft(h,axis=0),n=N,axis=0)
def tone(x,mud=-3.,air=3.):
    """less of what blurs, more edge"""
    return res(res(x,380,.8,mud),4600,.7,air)
def loud(x):
    """loudness in LUFS, ungated"""
    y=sg.sosfilt(np.vstack([[1.53512485958697,-2.69169618940638,1.19839281085285,1,-1.69065929318241,.73248077421585],[1,-2,1,1,-1.99004745483398,.99007225036621]]),x,axis=0); return -.691+10*np.log10((y**2).mean(0).sum())
def master(x,lufs,wrap=1,c=.84):
    """a gentle bus compressor that also goes round the seam, then a soft ceiling"""
    x=np.concatenate([x,x,x]); n=len(x)//3; x=filt(x,28); x*=10**((lufs-loud(x[n:2*n]))/20); e=np.sqrt(sg.lfilter([1-np.exp(-1/(.09*SR))],[1,-np.exp(-1/(.09*SR))],(x**2).mean(1))+1e-9); th=10**((lufs+3)/20)*.8; g=np.where(e>th,(th/e)**.35,1); x=x*g[:,None]; x=x[n:2*n]; x*=10**((lufs-loud(x))/20); return np.where(abs(x)>c*.7,np.sign(x)*(c*.7+c*.3*np.tanh((abs(x)-c*.7)/(c*.3))),x)
