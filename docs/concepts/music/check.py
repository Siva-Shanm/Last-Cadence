"""What can be told without ears: instruments in tune, every line as long as its loop, melodies on the chord where it counts, the seam, and the balance of low and high."""
import numpy as np, pieces
from band import *
def pitch(x,f):
    x=x if x.ndim==1 else x.mean(1); x=x[int(.12*SR):int(.12*SR)+32768]; x=x*np.hanning(len(x)); X=abs(np.fft.rfft(x,1<<19)); fr=np.fft.rfftfreq(1<<19,1/SR); b=(fr>f*.94)&(fr<f*1.06); return 1200*np.log2(fr[b][X[b].argmax()]/f)
for n in('harp','felt','strings','cello','horn','voices','flute','glassy','bass'):
    print(n,[round(float(pitch(globals()[n](m,.6,2.),hz(m)))) for m in((36,43,50) if n=='bass' else (45,52,60,67,74,81))])
lines=[]; o=Loop.line; cur=[None]
def line(s,part,ins,notes,bar=0,*a,**k):
    r=o(s,part,ins,notes,bar,*a,**k); lines.append((cur[0],part,bar,r,s.bars,notes,s.beats,k.get('tr',0))); return r
Loop.line=line; oc=pieces.pad; prog={}
def pad(L,part,ins,cs,*a,**k): prog[cur[0]]=cs; return oc(L,part,ins,cs,*a,**k)
pieces.pad=pad; import sys
for n in sys.argv[1:] or pieces.ALL:
    cur[0]=n; L=pieces.ALL[n]()
    for i,x in enumerate(L):
        x=x/np.sqrt((x**2).mean()); d=np.abs(np.diff(np.concatenate([x[-2000:],x[:2000]]),axis=0)).max(1); X=(abs(np.fft.rfft(x.mean(1)))**2); f=np.fft.rfftfreq(len(x),1/SR); t=X.sum(); print(n,i+1,'seam step',round(float(d[1990:2010].max()/np.median(d)),1),'bands',{a:round(10*np.log10(X[(f>=a)&(f<b)].sum()/t),1) for a,b in((28,90),(90,250),(250,800),(800,2500),(2500,8000),(8000,16000))})
for n,p,bar,r,bars,notes,beats,tr in lines:
    if abs(r+bar-bars)>1e-6 and abs(r-bars)>1e-6: print('LENGTH',n,p,bar,r,bars)
    at=0.
    for w in notes.split():
        k,d=w.split(':'); d=float(d); b=bar+at/beats
        if k!='r' and (at%beats<.01 or d>=2):
            c=prog[n][int(b)%len(prog[n])]; rt,q=pieces.ch(c); m=(mid(k.rstrip('!'))-rt)%12
            if m not in {x%12 for x in q} and m not in(2,9): print('  off the chord',n,p,'bar',round(b,2),c,k,d)
        at+=d
