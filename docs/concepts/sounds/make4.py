"""Fourth round: the ultimates of Ocellus, Sagitta, Harrow and Velella, in pieces like make3.py.
LEAD4 is where the impact sits inside a piece, in seconds."""
import eng,sys; from eng import *; import make as m1; from make import k,sparks; from make2 import *; from make3 import vox,rise,boom
from concurrent.futures import ProcessPoolExecutor
AR=W; SH3=SRC/'glass-break'
def rev(x): return x[::-1].copy()
def echo(x,d=.11,n=4,g=-6,cut=.62):
    """the same sound again, further away each time, side to side"""
    y=np.zeros((len(x)+int(d*n*SR)+1,2)); y[:len(x)]+=x; z=x
    for i in range(1,n+1): z=filt(z,None,9000*cut**(i-1),1); p=.75 if i%2 else -.75; j=int(i*d*SR); y[j:j+len(z)]+=z*db(g*i)*[1-max(0,p),1+min(0,p)]
    return y
def cut_(x,d,f=.05): x=x[:int(d*SR)].copy(); q=min(len(x),int(f*SR)); x[-q:]*=np.linspace(1,0,q)[:,None]**2; return x
def swell(x,d,p=1.3):
    """grows until d, then lets go"""
    t=np.arange(len(x))/SR; return x*(np.minimum(1,t/d)**p*np.exp(-np.maximum(0,t-d)/.05))[:,None]
def creak(semi,d,n=9): return mix(*[(smp(M/'wood_cracking_04',semi=semi+i*.35,dur=.16,fade=.1,lo=90),-9+i*.8,d*(i/n)**.8) for i in range(n)])
# ---- Ocellus: the eye opens and the room goes silent, ten cuts with echoes, it shuts. Then every shard lets its echo go
SC=[0,3,5,7,10,12,15,17,19,24]
def ocellus(p,i=0):
    if p=='open':
        t=.34; g=rev(cut_(smp(B/'bfh1_glass_falling_02',semi=-5,lo=900,tame=False),t+.1)); return master(mix((g,-9,0),(rise(t,200,14,.7,2.2),-7,0),(click(1,1800),-6,t),(k(18,semi=-7,lo=500,dur=.9,fade=.7),-7,t),(boom(0,110,34,.5,1.3)[0],-1,t),(vox(146.8,1.3,.06,.9,.5),-5,t),(vox(220,1.2,.1,.9,.5),-9,t+.05),(air(1.1,lambda u:3800*.12**u,lambda u:(1-u)**1.5*np.minimum(1,u/.03),.6),-8,t),(tick(-5),-9,t+.02)),ir=BIG,g=-12,target=-13.5,want=(25,27,29,14,5))
    if p=='cut':
        s=SC[i]/2-3; q=2**(s/12); pan=[-1,1,.4,-.4][i%4]; x=mix((air(.045,lambda u:3200*3**u,lambda u:u**2,.4,lambda u:pan*(1-2*u)),-6,0),(click(.3,5000),-2,.04),(rip(.1,q*8200,q*2300),0,.04),(k([15,13,16,14][i%4],semi=s+3,lo=1500,dur=.14,fade=.1),-3,.04),(smp(H/'hit28',semi=s+4,lo=250,dur=.09,fade=.05),-6,.042),(pluck(293.7*2**(SC[i]/12),.6,.16,1.1),-9,.04))
        return master(mix((echo(x,.085,4,-6.5),0,0),(sub(110,55,.02,.06,.2),-7,.04)),ir=PLATE,g=-19,target=-16.5+i*.3,want=(8,14,28,33,17))
    if p=='hold': return master(mix((pad([880,1174.7],.95,.35,.12,5200),0,0),(rise(.82,900,5,.35,2.4),-7,0),(sub(55,52,.1,.6,.9,1.4,.05),-6,0)),ir=PLATE,g=-18,target=-22,want=(12,8,26,36,18))
    if p=='shut': return master(mix((click(1.4,1500),0,0),(smp(M/'metal_slam_01',semi=-3),-2,0),(k(19,semi=-3,lo=400,dur=.35,fade=.2),-3,0),(smp(B/'bfh1_glass_breaking_01',semi=-2),-3,.008),(smp(SH3/'glass_breaking',semi=-4,lo=300,dur=1.1,fade=.7),-7,.01),(boom(0,150,32,.3,1.)[0],1,0),(smp(BG/'cannon_04',semi=-4),-5,0),(raw(B/'bfh1_glass_falling_02',semi=2,lo=1800),-15,.12)),ir=HALL,g=-16,target=-10.5,want=(27,20,24,20,9))
    if p=='flick': return master(mix((raw(f'{W}/knife-unsheathe-03',semi=-1,lo=900,dur=.3,fade=.15),-4,0),(air(.24,lambda u:900*6**u,lambda u:np.sin(np.pi*u**.7)**2,.5,lambda u:-1+2*u),0,0),(k(15,semi=5,lo=2500,dur=.8,fade=.6),-7,.08)),ir=HALL,g=-15,target=-17,want=(3,12,30,36,19))
    if p=='shard':
        s=[0,2,-2,4,1][i]; x=mix((click(.5,3500),-3,0),(smp(B/'bfh1_glass_hit_02',semi=s,dur=.16,fade=.1),-1,0),(rip(.07,8000,2600),-3,0),(smp(H/f'hit{[27,28,29,28,27][i]}',semi=s+2,dur=.1,fade=.06),-2,0)); return master(mix((echo(x,.06,2,-8),0,0),(sub(140,60,.02,.05,.18),-5,0)),ir=PLATE,g=-20,target=-16,want=(13,20,28,26,13))
    x=mix((click(1,1800),-3,0),(k(18,semi=-3,lo=400,dur=1.,fade=.7),-4,0),(rip(.35,9000,1500),-3,0),(smp(B/'bfh1_glass_breaking_01',semi=-5),-5,0),(smp(H/'hit29',semi=-3),-2,0))
    return master(mix((echo(x,.17,5,-5.5),0,0),(boom(1,160,30,.5,1.6)[0],1,0),(smp(BG/'cannon_04',semi=-5),-3,0),*[(vox(f,2.,.02,1.6,.6),g,.02) for f,g in((146.8,-6),(220,-8),(293.7,-8),(349.2,-10))],(sparks(1.1,30,5000),-14,0)),ir=BIG,g=-13,target=-9.8,want=(28,22,25,18,7))
# ---- Sagitta: the mask snaps shut, she is in the air, one arrow goes up and all of them come down
def violet(d,semi=0): return mix((raw(RP/'spell_fire_03',semi=semi-3,lo=90,dur=d,fade=d*.6),0,0),(raw(RP/'spell_fire_06',semi=semi-7,dur=d,fade=d*.6),-4,.01))
def sagitta(p,i=0):
    if p=='open':
        t=.12; return master(mix((air(t,lambda u:700*4**u,lambda u:u**2,.6),-8,0),(smp(M/'metal_hit_03',semi=-1),-1,t),(k(14,semi=-4,lo=600,dur=.3,fade=.2),-5,t),(smp(M/'wood_close_01',semi=-6),-5,t),(violet(1.,-2),-3,t+.01),(raw(CR/'monster_04',semi=-4,lo=80,hi=2600),-9,t+.04),(boom(0,120,42,.28,.8)[0],-1,t)),ir=HALL,g=-15,target=-13,want=(25,29,27,13,6))
    if p=='jump': return master(mix((raw(AR/'boots-leather-jump-01',semi=-3),-4,0),(air(.6,lambda u:350*7**u,lambda u:np.sin(np.pi*u**.55)**2,.6,lambda u:-.3+u*.6),0,0),(raw(SRC/'large-wings-flap/wings_flap_large.flac',semi=6,dur=.3,lo=120),-7,.02)),ir=HALL,g=-16,target=-18,want=(8,30,36,19,7))
    if p=='draw': return swell(master(mix((creak(2,.6,8),-3,0),(raw(AR/'arrow-grab-from-quiver-03',semi=-1,lo=500),-7,0),(rise(.75,300,12,.45,2.5),-2,0),(pad([146.8,155.6,220],.76,.5,.03,2600),-6,0),(raw(RP/'spell_fire_07',semi=4,lo=300,dur=.75,fade=.05),-10,0)),ir=PLATE,g=-17,target=-15.5,want=(6,24,38,23,9)),.75,.8)
    if p=='loose': return master(mix((click(.8,2200),-1,0),(pluck(98,.5,.12,.8,16),-1,0),(smp(H/'hit28',semi=1,dur=.14,fade=.08),-3,0),(rip(.32,3000,11000,.4),-2,.005),(violet(.7,5),-5,0),(air(.6,lambda u:1200*5**u,lambda u:(1-u)**2,.4),-3,0),(sub(170,55,.03,.1,.35),-1,0)),ir=BIG,g=-15,target=-13,want=(17,22,29,23,9))
    if p=='split': return master(mix((smp(BG/'fw_06',semi=-1),0,0),(smp(BG/'fw_02',semi=2),-4,.01),(rip(.5,10000,1800,.9),-4,0),(violet(.9,3),-5,0),(boom(0,130,44,.25,.7)[0],-3,0),(sparks(.8,46,4200),-9,.02),(air(.8,lambda u:5200*.25**u,lambda u:np.minimum(1,u/.4)*(1-u*.6),.5),-9,.05)),ir=BIG,g=-13,target=-13,want=(18,22,28,22,10))
    if p=='fall':  # one arrow landing, very short, dozens of them overlap
        s=[0,2,-2,3,-3,5][i]; return master(mix((air(.07,lambda u:6500*.45**u,lambda u:u**2,.35,lambda u:[-.8,.8,-.4,.4,0,.6][i]),-9,0),(click(.3,3500),-4,.07),(smp(H/f'hit{[27,28,29,28,27,29][i]}',semi=s+4,lo=140,dur=.07,fade=.04),0,.07),(smp(M/'wood_close_01',semi=s+3,lo=300,dur=.08,fade=.05),-5,.07),(raw(RP/'spell_fire_07',semi=s+7,lo=500,dur=.16,fade=.12),-10,.07)),ir=PLATE,g=-21,target=-20,want=(9,27,33,22,9))
    t=.14; return master(mix((air(t,lambda u:5000*.2**u,lambda u:u**1.5,.5),-2,0),(click(1.2,1500),-2,t),(smp(H/'hit29',semi=-4),-1,t),(smp(BG/'cannon_04',semi=-4),0,t),(smp(BG/'fw_06',semi=-6),-3,t),(violet(1.6,-5),0,t),(boom(1,160,30,.45,1.5)[0],2,t),(rip(.5,6500,900,.8),-5,t),(smp(M/'wood_cracking_04',semi=-6,lo=150),-6,t),(raw(CR/'monster_04',semi=-7,lo=60,hi=1800),-12,t+.1),(sparks(1.1,30,3800),-14,t)),ir=BIG,g=-14,target=-9.8,want=(31,27,24,13,5))
# ---- Harrow: iron into the floor, a bow as big as a gate, one shot that carries everyone away
def harrow(p,i=0):
    if p=='open':
        t=.04; return master(mix((smp(M/'metal_slam_01',semi=-8,hi=3000),0,t),(smp(BG/'cannon_04',semi=-6,hi=3000),-3,t),(boom(0,120,34,.4,1.2)[0],1,t),(raw(RP/'stones_02',semi=-9),-7,t+.03),(rev(cut_(smp(M/'metal_slam_01',semi=-10,tame=False),.6)),-7,t+.08),(smp(S2/'sfx100v2_metal_hit_01',semi=-9),-4,t+.62),(raw(RP/'chain_01',semi=-8,lo=250),-11,t+.3),(rise(.6,90,8,.7,1.6),-6,t+.05)),ir=BIG,g=-14,target=-12,want=(35,31,23,8,3))
    if p=='link': return master(mix((smp(M/f'metal_hit_0{[1,3,5,1,3,5,1][i]}',semi=-5+i,dur=.3,fade=.2),0,0),(smp(M/f'hammer_0{[2,4,3,2,4,3,2][i]}',semi=-6+i,lo=200,dur=.2,fade=.1),-4,0),(raw(RP/'lock_02',semi=-5+i),-8,.005),(sub(100+6*i,60,.03,.06,.2),-6,0)),ir=HALL,g=-17,target=-18+i*.6,want=(15,30,34,16,5))
    if p=='draw': return swell(master(mix((creak(-9,1.35,14),0,0),(raw(S2/'sfx100v2_door_02',semi=-8,lo=70,dur=1.4,fade=.1),-5,0),(rise(1.5,70,16,.6,2.2),-2,0),(sub(46,62,.8,2.5,1.5,2,.6),-4,0),(pad([73.4,77.8,110],1.5,1.1,.04,1600),-5,0),*[(tick(-9+j*.6),-13+j*.5,1.42*(j/11)**.7) for j in range(11)]),ir=HALL,g=-16,target=-13.5,want=(30,34,25,8,3)),1.5,.8)
    if p=='loose': return master(mix((click(1.4,1400),0,0),(pluck(55,.9,.22,.7,22),1,0),(pluck(36.7,.9,.3,.8,22),0,0),(smp(BG/'cannon_04',semi=-3),0,0),(smp(H/'hit29',semi=-6),-1,0),(smp(M/'metal_slam_01',semi=-3),-4,0),(boom(0,190,34,.35,1.1)[0],2,0),(rip(.4,6000,1200,.8),-6,0),(air(.7,lambda u:3000*.2**u,lambda u:(1-u)**1.7,.8,lambda u:-1+2*u),-3,0)),ir=BIG,g=-14,target=-10.5,want=(33,27,24,12,4))
    if p=='hit':
        s=[0,-2,-4][i]; return master(mix((click(.8,2000),-2,0),(smp(H/f'hit{[27,28,29][i]}',semi=s-2),0,0),(smp(M/'metal_hit_03',semi=s-2),-2,0),(k([13,14,16][i],semi=s-5,lo=300,dur=.35,fade=.2),-6,0),(sub(150,50,.02,.09,.3),0,0)),ir=HALL,g=-19,target=-13+i*.4,want=(24,26,28,16,6))
    if p=='carry': return master(mix((raw(S2/'sfx100v2_metal_03',semi=-9,lo=120,dur=.6,fade=.1),-2,0),(raw(RP/'stones_03',semi=-7,dur=.6,fade=.1),-3,0),(air(.6,lambda u:1400*.5**u,lambda u:1-u*.4,.9,None,.6),-3,0)),ir=HALL,g=-18,target=-17.5,want=(20,34,30,12,4))
    return master(mix((click(1.3,1500),-2,0),(smp(M/'metal_slam_01',semi=-6),0,0),(smp(BG/'cannon_04',semi=-6),0,0),(smp(H/'hit29',semi=-7),-1,0),(k(19,semi=-8,lo=250,dur=1.,fade=.8),-5,0),(boom(1,150,28,.5,1.6)[0],3,0),(raw(RP/'stones_02',semi=-7),-6,.05),(smp(B/'bfh1_metal_hit_05',semi=-5),-5,.36),(smp(M/'metal_hit_05',semi=-2),-7,.43),(raw(RP/'chain_02',semi=-5,lo=300),-12,.4),(sparks(1.2,26,3000),-14,.36)),ir=BIG,g=-14,target=-9.8,want=(36,27,22,11,4))
# ---- Velella: the sea comes up, something huge comes down to drink, and the team gets what is left
def deep(f0,f1,d,a=.4,r=.6,wob=3.2):
    """a very large, very calm voice under water"""
    t=T(d); f=f0*(f1/f0)**(t/d)*(1+.02*np.sin(2*np.pi*wob*t)); y=np.zeros((len(t),2))
    for h,g in((1,1),(2,.55),(3,.4),(4,.18),(5,.12),(7,.05)):
        for c in(0,1): y[:,c]+=g*np.sin(2*np.pi*np.cumsum(f*(1+(c-.5)*.004))*h/SR+h*c*.7)
    y=y*(1+.25*np.sin(2*np.pi*.9*t))[:,None]; e=np.minimum(1,t/a)*np.minimum(1,(d-t)/r); return y*(e**1.3)[:,None]/abs(y).max()
def velella(p,i=0):
    if p=='open': return master(mix((raw(WA/'splash_05',semi=-7,lo=50),0,0),(raw(WA/'splash_11',semi=-4),-4,.01),(smp(BG/'cannon_04',semi=-8,hi=2200),-4,0),(boom(0,115,36,.35,1.1)[0],0,0),(pluck(587.3,1.,.3),-10,.01),(air(1.35,lambda u:250*7**u,lambda u:np.sin(np.pi*u**.8)**1.5,.9,lambda u:-.6+1.2*u),-3,.05),(raw(WA/'loop_bubbles_02',semi=-3,dur=1.3,fade=.6),-9,.2)),ir=BIG,g=-13,target=-13.5,want=(26,30,27,13,4))
    if p=='descend': return master(mix((deep(196,98,1.5,.45,.6),0,0),(deep(147,73.4,1.6,.6,.6,2.3),-3,.1),(vox(293.7,1.3,.6,.6,1.4),-13,.2),(raw(WA/'loop_bubbles_1',semi=-10,dur=1.4,fade=.5),-10,0),(air(1.4,lambda u:900*.3**u,lambda u:np.sin(np.pi*u)**1.4,.8),-9,0)),ir=BIG,g=-9,target=-15,want=(26,40,25,7,2))
    if p=='grab':
        s=i*2-2; return master(mix((air(.08,lambda u:900*4**u,lambda u:u**1.5,.6),-7,0),(raw(WA/f'slime_0{[3,6,8][i]}',semi=s-5,dur=.35,fade=.2),0,.07),(raw(WA/f'splash_{["09","12","14"][i]}',semi=s-6,lo=150,dur=.4,fade=.25),-4,.07),(smp(H/'hit28',semi=s-5,dur=.12,fade=.07),-4,.07),(sub(130,55,.02,.08,.25),-3,.07)),ir=HALL,g=-18,target=-15.5,want=(20,32,30,14,4))
    if p=='drink':  # a heart and a swallow, each one fuller
        s=i*1.5; return master(mix((sub(88+5*i,44,.03,.13,.4,2.2),0,0),(sub(74+5*i,40,.03,.11,.35,2.),-4,.15),(raw(WA/f'bubble_0{[1,2,3,2][i]}',semi=s-6),-3,.02),(raw(WA/f'slime_{["10","12","14","15"][i]}',semi=s-8,dur=.25,fade=.15),-4,.0),(pluck([146.8,174.6,220,293.7][i],.6,.2),-7,.01),(raw(WA/'loop_bubbles_02',semi=s-2,dur=.35,fade=.2),-12,.05)),ir=HALL,g=-15,target=-15.5+i*.8,want=(34,30,25,8,3))
    if p=='clench': return swell(master(mix((rise(.4,160,14,.8,2.),0,0),(deep(98,196,.42,.1,.04,11),-1,0),(rev(cut_(smp(WA/'splash_05',semi=-5,tame=False),.42)),-3,0),(pad([146.8,220,349.2],.42,.3,.02,3000),-7,0)),ir=PLATE,g=-19,target=-15,want=(14,32,34,15,5)),.42)
    if p=='burst': return master(mix((click(1,1500),-4,0),(raw(WA/'splash_05',semi=-6,lo=45),1,0),(raw(WA/'splash_01',semi=-5),-3,.01),(smp(BG/'cannon_04',semi=-6),0,0),(smp(H/'hit29',semi=-5),-3,0),(boom(1,140,30,.5,1.7)[0],2,0),(rip(.5,5200,800,.7),-6,0),(raw(WA/'splash_11',semi=-3),-3,.2),(raw(WA/'splash_09',semi=-5),-5,.21),(smp(H/'hit28',semi=-5),-5,.2),(air(1.4,lambda u:3000*.2**u,lambda u:(1-u)**1.6*np.minimum(1,u/.02),.9),-4,0),(vox(293.7,1.6,.03,1.2),-13,.03)),ir=BIG,g=-13,target=-10,want=(30,27,25,14,4))
    f=[[293.7,440,587.3],[370,587.3,740],[440,740,880]][i]; return master(mix(*[(pluck(x,1.3,.42),-2-j*1.5,j*.06) for j,x in enumerate(f)],(vox(f[0],1.4,.12,.9,.8),-6,0),(pad([146.8,220,f[0]],1.5,.15,1.,2200),-7,0),(raw(WA/f'bubble_0{i+1}',semi=4+i*2,lo=300),-7,0),(raw(WA/f'bubble_0{3-i}',semi=8+i*2,lo=400),-10,.09)),ir=BIG,g=-12,target=-18.5+i*.4,want=(6,26,42,20,6))
FN=dict(ocellus=ocellus,sagitta=sagitta,harrow=harrow,velella=velella)
PC=dict(ocellus=['open',('cut',10),'hold','shut','flick',('shard',5),'end'],sagitta=['open','jump','draw','loose','split',('fall',6),'end'],harrow=['open',('link',7),'draw','loose',('hit',3),'carry','end'],velella=['open','descend',('grab',3),('drink',4),'clench','burst',('heal',3)])
LEAD4={'ocellus-open':.34,'ocellus-cut':.04,'sagitta-open':.12,'sagitta-fall':.07,'sagitta-end':.14,'harrow-open':.04,'velella-grab':.07}
J={}
for h,L in PC.items():
    for q in L:
        if type(q)==tuple: J.update({f'u-{h}-{q[0]}-{i+1}':(FN[h],q[0],i) for i in range(q[1])})
        else: J[f'u-{h}-{q}']=(FN[h],q)
m1.JOBS=J
if __name__=='__main__':
    ns=[n for n in J if len(sys.argv)<2 or any(n.startswith(a) for a in sys.argv[1:])]
    with ProcessPoolExecutor(4) as ex: [print(l) for l in ex.map(m1.one,ns)]
