"""How the three bosses arrive and how they die, one recording each. The times are those of src/entrance.js and of the Duskwyrm's fin() in src/station_rules.js.
python3 bosses.py [name ...] writes ../../../src/sounds"""
import subprocess,sys,numpy as np,soundfile as sf
from pathlib import Path
from band import *
OUT=Path(__file__).parent/'../../../src/sounds'; r=np.random.default_rng(8)
class Rec:
    def __init__(s,d): s.n=int(d*SR); s.y=np.zeros((s.n,2))
    def at(s,t,x,g=1.,p=0.):
        x=pan(np.asarray(x),p)*g; i=int(t*SR); k=min(len(x),s.n-i)
        if k>0: s.y[i:i+k]+=x[:k]
        return s
T=lambda d:np.arange(int(d*SR))/SR
def noise(d,lo,hi,e): t=T(d); return filt(r.standard_normal((len(t),2)),lo,hi)*e(t)[:,None]
def boom(f0=34,f1=130,dc=.6,d=2.2): t=T(d); return np.tanh(np.sin(2*np.pi*np.cumsum(f0+f1*np.exp(-t/.045))/SR)*3*np.exp(-t/dc))*1.2
def slam(v=1.,dc=.6): x=boom(dc=dc); y=np.stack([x,x],1); q=noise(.9,200,5000,lambda t:np.exp(-t/.05)+.2*np.exp(-t/.25)); y[:len(q)]+=q*.8; return y*v
def ping(f,d,parts,dc):
    t=T(d); y=np.zeros((len(t),2))
    for k,a,c in parts:
        for s in(0,1): y[:,s]+=a*np.exp(-t/(dc*c))*np.sin(2*np.pi*f*k*(1+(s-.5)*.002)*t+r.uniform(0,6.3))
    return y
link=lambda:ping(r.uniform(900,1500),.25,((1,1,1),(1.47,.7,.8),(2.31,.5,.5),(3.7,.3,.3)),.035)+noise(.25,1500,8000,lambda t:np.exp(-t/.006))*.7
shard=lambda f=None:ping(f or r.uniform(1800,5200),.5,((1,1,1),(2.32,.5,.6),(4.1,.2,.3)),.09)
crack=lambda:noise(.35,1400,13000,lambda t:np.exp(-t/.012)+.35*np.exp(-t/.07))*1.1
big=lambda m,v=1.:toll(m,v,1)
def groan(f,d,v=1.):
    """metal under load: a stick-slip tone that slides"""
    t=T(d); g=f*(1+.25*np.sin(2*np.pi*.9*t)+.12*np.sin(2*np.pi*3.1*t)); ph=np.cumsum(g)/SR; x=np.sign(np.sin(2*np.pi*ph))*np.sin(np.pi*np.clip(t/d,0,1)); return res(res(filt(x,120,2600),520,5,10),1180,7,9)*.3*v
def roar(d,lo=46,v=1.):
    """a throat the size of a boiler"""
    t=T(d); e=np.clip(t/.06,0,1)*np.where(t>d*.55,np.exp(-(t-d*.55)/(d*.16)),1); f=lo*(1+.5*np.exp(-t/.1)-.28*t/d)*(1+.05*np.sin(2*np.pi*23*t)); y=np.zeros((len(t),2))
    for c in(0,1):
        x=sum(sg.sawtooth(2*np.pi*np.cumsum(f*q)/SR+c) for q in(1,1.498,2.01,3.02)); x+=filt(r.standard_normal(len(t)),200,3500)*1.8*(1+.8*np.sin(2*np.pi*31*t)); x=np.tanh(x*1.3); y[:,c]=res(res(res(filt(x,40,4200),330,2,9),860,2.5,8),2100,3,5)
    return y*e[:,None]*.35*v
def steam(d,v=1.): return noise(d,1800,10000,lambda t:np.clip(t/.03,0,1)*np.exp(-t/(d*.35)))*v
def rumble(d,up=1.): return noise(d,28,140,lambda t:(t/d)**up)*3
def in_bell():
    R_=Rec(5.6); t=.2
    while t<1.2: R_.at(t,link(),.25+.5*t,r.uniform(-.5,.5)); t+=r.uniform(.035,.075)*(1.5-t*.7)
    R_.at(0,rumble(1.25,1.6),.5); R_.at(.95,noise(.3,300,3000,lambda t:(t/.3)**2),.5)
    # it reaches the end of its chain
    R_.at(1.25,slam(1.2)); R_.at(1.25,big(38),1.5); R_.at(1.26,crack(),.6); [R_.at(1.25+i*.05,link(),.9/(1+i*.4),(-1)**i*.5) for i in range(6)]; R_.at(1.35,groan(95,1.1),.7)
    for t,p in((1.71,.45),(2.01,-.35)): R_.at(t,slam(.85,.35),1,p); R_.at(t,link(),.6,p)
    R_.at(2.36,big(38),1.7); R_.at(2.36,big(44),.9); R_.at(2.36,big(26),1.5); R_.at(2.36,roar(1.9,42),1.); R_.at(2.36,slam(.9,.9)); return R_.y
def end_bell():
    R_=Rec(6.2)
    for t in(0,.25): R_.at(t,slam(.5,.25)); R_.at(t,big(50),.7); R_.at(t,crack(),.5); R_.at(t,groan(140,.5),.6)
    R_.at(.5,crack(),1.3); R_.at(.5,ping(620,1.4,((1,1,1),(1.53,.8,.8),(2.77,.6,.5),(4.3,.4,.3)),.3),.9); [R_.at(.52+i*.035,link(),.7,r.uniform(-.8,.8)) for i in range(9)]
    # the floor. A bell with a crack in it: two halves that no longer agree
    R_.at(.76,slam(1.6,1.)); R_.at(.76,big(38),1.8); R_.at(.76,big(38.7),1.6); R_.at(.77,big(45.4),.9); R_.at(.78,crack(),1.); R_.at(1.,slam(.6,.3),1,-.4); R_.at(1.12,slam(.5,.3),1,.5); R_.at(1.05,groan(70,1.8),1.1)
    for i in range(34): R_.at(1.6+1.7*(i/34)**.8,link(),.35*(1-i/40),r.uniform(-.8,.8))
    R_.at(1.6,rumble(1.4,.5)[::-1],.45); R_.at(3.,big(26.5,.8),1.1); return R_.y
def in_perennial():
    R_=Rec(5.6); R_.at(0,rumble(1.9,.9),.55)
    for i in range(6): R_.at(.15+i*.15,slam(.25+.07*i,.18),1,(-1)**i*.5); R_.at(.15+i*.15,crack(),.35+.06*i,(-1)**i*.5)
    # wood and root, pushing
    for i in range(26): t=.3+i*.055; R_.at(t,ping(r.uniform(160,420),.12,((1,1,1),(1.7,.6,.6)),.018)+noise(.12,400,3000,lambda t:np.exp(-t/.008)),.7,r.uniform(-.7,.7))
    R_.at(.75,slam(1.1,.7)); [R_.at(.76+i*.03,shard(),.35/(1+i*.06),r.uniform(-.9,.9)) for i in range(26)]; R_.at(.8,groan(60,1.2),.8)
    # she opens: five panes, rising, then all the light at once
    for i,m in enumerate((76,79,83,88,91)): R_.at(2.0+i*.11,glassy(m,1.,1),.8,(i-2)*.35); R_.at(2.0+i*.11,noise(.3,2000,9000,lambda t:np.sin(np.pi*t/.3)**2),.35)
    R_.at(2.1,noise(.5,900,9000,lambda t:(t/.5)**2.5),.9)
    for m in(40,47,52,59,64,67): R_.at(2.56,voices(m,1.,1.3,a=.04),.55)
    R_.at(2.56,slam(1.,.9)); [R_.at(2.56,glassy(m,1.,1),.6) for m in(76,83,88,95)]; R_.at(2.56,blast(28,1.,1.2),.8); return R_.y
def end_perennial():
    R_=Rec(6.4)
    for i,t in enumerate((0,.35,.7)): R_.at(t,crack(),.7+.3*i); R_.at(t,slam(.35+.15*i,.2)); [R_.at(t+j*.03,shard(),.4/(1+j*.2),r.uniform(-.9,.9)) for j in range(7)]; R_.at(t,glassy((95,90,85)[i],1.,1),.6)
    R_.at(.75,noise(.4,1500,11000,lambda t:(t/.4)**3),.9)
    R_.at(1.15,slam(1.4,.9)); R_.at(1.15,crack(),1.8); R_.at(1.17,crack(),1.2,-.6); R_.at(1.2,crack(),1.,.6)
    for i in range(110): R_.at(1.15+2.9*(i/110)**1.7,shard(),.5*(1-i/130)**1.3,r.uniform(-1,1))
    # the last breath: her chord, sinking
    for m in(40,47,55,59,64): x=voices(m,.9,2.2,vow='o',a=.2); n=len(x); k=np.arange(n)*(1-.035*np.linspace(0,1,n)); R_.at(1.5,np.stack([np.interp(k,np.arange(n),x[:,c]) for c in(0,1)],1),.5)
    R_.at(1.9,groan(55,1.6),.8); R_.at(1.8,noise(2.6,500,4000,lambda t:np.sin(np.pi*t/2.6)**2),.16); R_.at(3.6,glassy(88,.6,1),.35,.3); R_.at(4.05,glassy(83,.5,1),.3,-.3); return R_.y
def horn3(d,v=1.,bend=.0,ms=(50,57,62,65)):
    t=T(d); e=np.clip(t/.07,0,1)*np.where(t>d-.25,np.exp(-(t-d+.25)/.09),1); y=sum(np.sin(k*2*np.pi*np.cumsum(hz(m)*(1-.06*np.exp(-t/.07)-bend*(t/d)**2))/SR+m)/k**1.1 for m in ms for k in range(1,6)); st=filt(r.standard_normal((len(t),2)),1300,7800); return (np.tanh(y*.5)[:,None]+st*.35)*e[:,None]*v
def in_duskwyrm():
    R_=Rec(6.); far=filt(horn3(1.),None,1500); R_.at(.05,far,.35,.7); t=.25; gap=.24
    while t<2.35:
        v=np.clip(t/1.5,0,1)**1.5*.9+.08
        for o,g in((0,1),(.055,.7)): R_.at(t+o,drum('clack',1.),v*g,max(0,.9-t*.4))
        gap=max(.1,gap*.9) if t<1.5 else gap*1.16; t+=gap
    R_.at(0,rumble(1.6,2.),.9); R_.at(1.45,rumble(1.,.1)[::-1],.9); R_.at(1.45,slam(.8,.5)); R_.at(1.4,horn3(.75),.6,.3)
    # the brakes: three steel tones that will not settle
    t=T(1.); e=np.clip(t/.08,0,1)*np.clip((1-t)/.12,0,1); sq=sum(np.sin(2*np.pi*np.cumsum(f*(1-.1*t+.012*np.sin(2*np.pi*q*t)))/SR) for f,q in((2150,31),(2790,23),(3480,41)))*.3; R_.at(1.55,(sq*(1+.4*np.sin(2*np.pi*47*t)))*e,.4); R_.at(1.55,noise(1.,2500,9000,lambda t:np.sin(np.pi*t)**.5),.3)
    R_.at(2.4,slam(.7,.3)); R_.at(2.5,steam(1.2),.9,-.3); R_.at(2.55,steam(1.1),.9,.4); R_.at(2.75,noise(.33,300,5000,lambda t:(t/.33)**2.5),.9)
    R_.at(3.08,slam(1.4,1.)); R_.at(3.08,roar(2.1,40),1.5); R_.at(3.08,horn3(1.3,1.,.06,(38,45,50,53)),.7); return R_.y
def end_duskwyrm():
    R_=Rec(7.)
    for i,t in enumerate((0,.5,1.)): R_.at(t,slam(.8+.25*i,.5)); R_.at(t,crack(),.7); R_.at(t,groan(90-i*18,.9),1.); R_.at(t+.05,steam(.8),.7,(-1)**i*.5)
    R_.at(.1,roar(1.6,44),.9)
    # the boiler empties and the whistle runs out of steam, while the wheels slow down
    x=horn3(2.1,1.,.42,(50,57,62,65)); R_.at(1.05,x,.75); R_.at(1.1,steam(3.2),1.1); t=1.1; gap=.1
    while t<4.2: R_.at(t,drum('clack',1.),.7*(1-(t-1.1)/3.6),-.3+(t-1.1)*.2); gap*=1.13; t+=gap
    R_.at(2.3,noise(.42,200,6000,lambda t:(t/.42)**2.5),1.); R_.at(2.72,slam(1.6,1.3)); R_.at(2.72,blast(26,1.,1.6),1.)
    # the clock comes back: one tick after another
    for i in range(3): R_.at(3.7+i*1.,drum('tick',1.),.9*(1-i*.22)); R_.at(3.7+i,ping(740,.5,((1,1,1),(2.7,.4,.5)),.07),.22)
    return R_.y
ALL={f.__name__.replace('_','-'):f for f in(in_bell,end_bell,in_perennial,end_perennial,in_duskwyrm,end_duskwyrm)}
if __name__=='__main__':
    for n in sys.argv[1:] or ALL:
        y=ALL[n](); H=hall(3. if 'bell' in n else 2.4,5000); x=filt(y,28); x=x/np.sqrt((x**2).mean())*.1; x=x+np.stack([sg.fftconvolve(x[:,c],H[:,c])[:len(x)] for c in(0,1)],1)*.34
        # loud parts come down, so the quiet ones are heard as well
        e=np.sqrt(np.convolve((x**2).mean(1),np.ones(2200)/2200,'same'))+1e-4; x*=(np.maximum(1,e/.1)**-.4)[:,None]; x=x/np.percentile(abs(x),99.9)*1.1; x=np.tanh(x)*.9; k=int(.5*SR); x[-k:]*=np.linspace(1,0,k)[:,None]**2
        f=f'/tmp/{n}.wav'; sf.write(f,x,SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-c:a','libmp3lame','-b:a','128k',str(OUT/f'{n}.mp3')],check=True)
        w=[round(float(loud(x[int(i*.5*SR):int((i+1)*.5*SR)])),0) for i in range(int(len(x)/SR*2))]; d=np.convolve((filt(x,None,200)**2).mean(1),np.ones(600)/600,'same'); print(n,round(len(x)/SR,1),'s, whole',round(float(loud(x)),1),'LUFS, each half second',w,'deepest blow at',round(float(d.argmax()/SR),2))
