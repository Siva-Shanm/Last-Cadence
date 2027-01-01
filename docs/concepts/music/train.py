"""The Duskwyrm's own sounds, modelled like the music: a steam whistle, wheels that pick up speed until they hit, and the moment it swallows the light."""
import subprocess,numpy as np,soundfile as sf
from pathlib import Path
from band import *
OUT=Path(__file__).parent/'../../../src/sounds'; r=np.random.default_rng(5); H=hall(2.2,4600)
def wet(x,db=-9): return x+np.stack([sg.fftconvolve(x[:,c],H[:,c])[:len(x)] for c in(0,1)],1)*10**(db/20)
def whistle(d=2.9):
    n=int(d*SR); t=np.arange(n)/SR; e=np.clip(t/.09,0,1)*np.where(t>1.75,np.exp(-(t-1.75)/.16),1); y=np.zeros(n); bend=1-.07*np.exp(-t/.08)-.05*np.clip((t-1.65)/.4,0,1)
    for m,a in((62,1),(65,.9),(69,.8),(72,.6)):
        ph=2*np.pi*np.cumsum(hz(m)*bend*(1+.004*np.sin(2*np.pi*5.7*t+m)))/SR
        for k,b in((1,1),(2,.5),(3,.34),(4,.12),(5,.08)): y+=a*b*np.sin(k*ph+m)
    st=filt(r.standard_normal((n,2)),1300,7800); y=np.tanh(y[:,None]*.5)*[1,.95]+st*.5*(.55+.8*np.exp(-t/.2))[:,None]; return wet(y*e[:,None],-7)
def rails(L=6.,d=8.2):
    """wheels over rail joints, faster and faster; the hit sits at L"""
    n=int(d*SR); t=np.arange(n)/SR; y=np.zeros((n,2)); at=.15; gap=.52
    while at<L-.03:
        u=at/L
        for o,g in((0,1),(.085*(1-.45*u),.72)):
            x=drum('clack',1.)*(.25+.75*u**1.3)*g; x=np.concatenate([x,np.zeros(200)]); i=int((at+o)*SR); k=min(len(x),n-i); y[i:i+k]+=pan(x[:k],.5-.9*u)
        at+=gap; gap=max(.1,gap*.93)
    u=np.clip(t/L,0,1); w=filt(r.standard_normal((n,2)),35,150)*(u**2.4)[:,None]*2.2+filt(r.standard_normal((n,2)),500,3800)*(u**4)[:,None]*.8; tone=np.tanh(np.sin(2*np.pi*np.cumsum(34+46*u**2)/SR)*2.5)*u**2.2*.55; g=np.where(t<L,1,np.exp(-(t-L)/.05)); y=(y+w+tone[:,None])*g[:,None]
    k=int(L*SR); m=n-k; tt=np.arange(m)/SR; hit=np.tanh(np.sin(2*np.pi*np.cumsum(30+110*np.exp(-tt/.05))/SR)*3*np.exp(-tt/.7))*1.9; cr=filt(r.standard_normal((m,2)),300,7000)*(np.exp(-tt/.16)+.25*np.exp(-tt/.7))[:,None]*1.1; y[k:]+=hit[:,None]+cr; x=toll(33,1.,1)[:m]; y[k:k+len(x)]+=filt(x,60)*.9; return wet(y,-8)
def dark(L=1.4,d=4.2):
    """everything is pulled in, a gap, then a low blow"""
    n=int(d*SR); t=np.arange(n)/SR; u=np.clip(t/(L-.06),0,1); w=r.standard_normal((n,2)); y=np.zeros((n,2)); N=2048
    for i in range(0,int(L*SR),N//2):
        q=i/(L*SR); c=250+3600*q**2; s=w[i:i+N]*np.hanning(len(w[i:i+N]))[:,None]; y[i:i+N]+=sg.sosfilt(sg.butter(1,[c*.6,min(c*1.6,16000)],'bp',fs=SR,output='sos'),s,axis=0)*q**2*2.4
    y+=(np.sin(2*np.pi*np.cumsum(60+360*u**3)/SR)*u**3*.35)[:,None]; y*=np.where(t<L-.06,1,np.exp(-(t-L+.06)/.008))[:,None]; k=int(L*SR); m=n-k; tt=np.arange(m)/SR; y[k:]+=(np.tanh(np.sin(2*np.pi*np.cumsum(26+80*np.exp(-tt/.07))/SR)*2.6*np.exp(-tt/.9))*1.5)[:,None]+filt(r.standard_normal((m,2)),80,900)*(np.exp(-tt/.3))[:,None]*.9; return wet(y,-6)
for n,x in(('wyrm-whistle',whistle()),('wyrm-rails',rails()),('wyrm-dark',dark())):
    x=filt(x,26); x=x/abs(x).max()*1.25; x=np.tanh(x)*.86/np.tanh(1.25); k=int(.25*SR); x[-k:]*=np.linspace(1,0,k)[:,None]; f=f'/tmp/{n}.wav'; sf.write(f,x,SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-c:a','libmp3lame','-b:a','128k',str(OUT/f'{n}.mp3')],check=True); print(n,round(len(x)/SR,2),'s',round(loud(x),1),'LUFS, loudest at',round(float(np.sqrt(np.convolve((x**2).mean(1),np.ones(900)/900,'same')).argmax()/SR),2))
