"""Third round: one ultimate per hero, in pieces, so the game can fire each piece at its real moment at any attack speed.
LEAD is where the impact sits inside a piece, in seconds. The piece starts that much earlier."""
import eng,sys; from eng import *; import make as m1; from make import k,sparks; from make2 import *
from concurrent.futures import ProcessPoolExecutor
F0=[2,5,7]
def vox(f,d,a=.03,r=.3,vib=1,F=((820,130,1),(1250,150,.6),(2900,260,.32),(3900,320,.18)),n=5):
    """a sung ah: detuned voices through the shape of a mouth"""
    t=T(d); y=np.zeros((len(t),2))
    for i in range(n):
        dt=1+(i-n//2)*.0032; w=2*np.pi*np.cumsum(f*dt*(1+.007*vib*np.minimum(1,t/.25)*np.sin(2*np.pi*(5.3+.23*i)*t+i)))/SR; p=eng.rng.random()*6; s=sum(np.sin(w*h+p*h)*h**-1. for h in range(1,min(26,int(9000/f)))); q=(i-n//2)/n; y[:,0]+=s*(1-q); y[:,1]+=s*(1+q)
    y=sum(g*filt(y,c-b,c+b) for c,b,g in F)+.12*filt(y,None,f*2.2)+.02*air(d,lambda u:4200,lambda u:1+0*u,.8)[:len(t)]*abs(y).max(); e=np.minimum(1,t/a)*np.minimum(1,(d-t)/r); return y*(e**1.4)[:,None]/abs(y).max()
def rise(d,f0,ratio,bw=.5,p=2.4,pan=0): return air(d,lambda u:f0*ratio**u,lambda u:u**p,bw,lambda u:pan*(1-u))
def boom(g=0,f0=140,f1=32,dec=.35,d=1.1): return (sub(f0,f1,.08,dec,d,2.6),g)
# ---- Vesper: draw, six thin lines, silence, everything breaks
def vesper(p,i=0):
    if p=='open': return master(mix((raw(f'{W}/knife-unsheathe-03',semi=-3,lo=700,dur=.42,fade=.2),0,0),(k(4,semi=3,lo=2600,dur=.5,fade=.4),-10,.05),(rise(.6,300,6,.6),-9,0),(sub(70,58,.1,.4,.7,1.5),-7,0)),ir=HALL,g=-15,target=-16,want=(16,18,26,27,13))
    if p=='cut':
        s=[0,2,-2][i]; q=2**(s/12); return master(mix((air(.05,lambda u:3000*3**u,lambda u:u**2,.4,lambda u:[-1,1,.3][i]*(1-2*u)),-6,0),(click(.3,5000),-2,.045),(rip(.09,q*8500,q*2400),0,.045),(k([15,13,16][i],semi=s+2,lo=1500,dur=.1,fade=.07),-3,.045),(smp(H/'hit28',semi=s+5,lo=300,dur=.08,fade=.05),-7,.047)),ir=PLATE,g=-20,target=-16,want=(3,12,27,36,22))
    t=.05; return master(mix((rip(.05,9000,14000,.3),-12,0),(click(1,1800),-2,t),(smp(H/'hit29'),-2,t),(smp(BG/'cannon_04',semi=-3),-3,t),(smp(B/'bfh1_glass_breaking_01',semi=-3),-6,t),(rip(.4,9500,1300),-2,t),(k(19,semi=0,lo=900,dur=.9,fade=.7),-6,t),(boom(1,170,32)[0],1,t),(sparks(.9,34,4000),-12,t),(raw(S2/'sfx100v2_thunder_01',semi=-2,start=.85,dur=1.6,fade=1.),-10,t)),ir=BIG,g=-14,target=-10,want=(27,20,22,20,11))
# ---- Bastion: iron plants itself, leaps, and the floor answers
def bastion(p):
    if p=='open': return master(mix((smp(M/'metal_slam_01',semi=-7,hi=2500),0,0),(smp(S2/'sfx100v2_metal_hit_01',semi=-6),-3,.01),(raw(RP/'chain_01',semi=-10,lo=300),-12,.08),(raw(RP/'stones_02',semi=-12),-9,.05),(sub(62,48,.1,.5,.9,2),-2,0),(rise(.62,130,5,.7),-7,0)),ir=HALL,g=-15,target=-14.5,want=(33,33,24,8,2))
    return faultline()
# ---- Hex: a clock wound forward by lightning
def hexu(p):
    if p=='open':
        tk=[(tick(-1+i%2*5),-6+.35*i,.85*(1-(1-i/11)**.62)) for i in range(11)]
        return master(mix(*tk,(raw(EL/'crackleelectricityloop',semi=-5,lo=700,hi=7000),-9,0),(raw(EL/'crackleelectricityloop',semi=-2,lo=900,hi=8000),-8,.38),(pad([146.8,220,293.7],1.,.7,.1,2600),-6,0),(rise(.92,350,9,.5,2.2,.7),-7,0)),ir=HALL,g=-16,target=-15.5,want=(4,20,34,30,12))
    t=.1; return master(mix((raw(EL/'groundhit',lo=150),-3,t),(rip(.14,14000,3500,.9),-3,t),(smp(BG/'shot_02',semi=2),-5,t),(boom(0,130,45,.22,.7)[0],-3,t),(air(.55,lambda u:700*6**u,lambda u:np.sin(np.pi*u**.6)**2,.4,lambda u:-1+2*u),-5,t),*[(pluck(f,1.4,.5,1.1),-3-i*.4,t+.03+i*.045) for i,f in enumerate((293.7,440,587.3,740,880,1174.7))],(pad([146.8,293.7,440,587.3],1.7,.06,1.3,3600),-6,t),(raw(EL/'crackleelectricityloop',semi=2,lo=1500,dur=.4,fade=.35),-13,t+.05),*[(tick(4),-12-i*2,t+.25+i*.16) for i in range(4)]),ir=BIG,g=-13,target=-13,want=(15,24,32,20,9))
# ---- Tallow: a match, a breath, fire for them and candlelight for us
def tallow(p):
    if p=='open': return master(mix((raw(RP/'chain_02',semi=-7,lo=600),-9,0),(rip(.16,5200,2600,.9),-7,.1),(raw(RP/'spell_fire_07',semi=2,lo=120),0,.16),(vox(146.8,.75,.3,.2,.4),-13,0),(rise(.66,260,6,.7,2),-6,0),(sub(65,60,.1,.4,.7,1.4),-8,.1)),ir=HALL,g=-15,target=-16,want=(17,33,30,15,5))
    if p=='hit':
        t=.13; return master(mix((air(t+.05,lambda u:300*5**u,lambda u:u**2,.7),-6,0),(raw(RP/'spell_fire_03',semi=-2,lo=80,dur=1.3,fade=.7),0,t-.06),(raw(RP/'spell_fire_06',semi=-4),-2,t),(smp(BG/'fw_06',semi=-5),-2,t),(smp(BG/'cannon_04',semi=-6),-4,t),(boom(0,130,36)[0],0,t),(rip(.4,5000,900,.9),-7,t),(sparks(.9,26,3500),-14,t+.05)),ir=BIG,g=-15,target=-11.5,want=(30,29,24,12,5))
    return master(mix(*[(vox(f,1.7,.12,1.1,.8),g,0) for f,g in((293.7,0),(440,-2),(587.3,-5))],(pad([146.8,220,293.7,370],1.9,.15,1.3,2200),-3,0),*[(pluck(f,1.2,.45),-5-i*.7,.02+i*.07) for i,f in enumerate((587.3,740,880,1174.7))],(raw(RP/'spell_fire_07',semi=6,lo=300),-14,0)),ir=BIG,g=-12,target=-16)
# ---- Fathom: the crow calls from under water, dives once for each enemy, then the wave
def fathom(p,i=0):
    fl=SRC/'large-wings-flap/wings_flap_large.flac'; cw=SRC/'crow-caw/crow_caw'
    if p=='open': return master(mix((raw(cw,semi=-5,lo=250),0,0),(raw(cw,semi=-12,lo=120,hi=2600),-5,.03),(raw(cw,semi=-5,lo=700,hi=3500),-13,.24),(raw(WA/'loop_bubbles_02',semi=-7,dur=.8,fade=.3),-12,0),(raw(fl,semi=3,dur=.35,lo=60),-6,.42),(raw(fl,semi=5,start=.76,dur=.33,lo=60),-5,.62),(sub(70,44,.2,.5,.9,2),-5,0),(rise(.8,220,7,.6,2.6,-.6),-9,0)),ir=BIG,g=-12,target=-14.5,want=(17,31,34,14,4))
    if p=='dive':
        t=.12; s=[0,2,4][i]; return master(mix((air(t+.02,lambda u:5200*.25**u,lambda u:u**1.6,.4,lambda u:[-.6,0,.6][i]),-5,0),(click(.5,3000),-4,t),(rip(.13,8500,2200),-3,t),(raw(WA/f'splash_{["09","12","14"][i]}',semi=s-3,lo=250),-2,t),(smp(H/'hit28',semi=s,dur=.18,fade=.1),-3,t),(sub(150,60,.02,.08,.25),-5,t)),ir=HALL,g=-18,target=-14.5,want=(13,23,30,24,10))
    t=.17; return master(mix((rise(t,250,9,.8,1.6),-5,0),(raw(WA/'splash_01',semi=-7),-4,t),(raw(WA/'splash_05',semi=-8,lo=50),0,t),(raw(WA/'splash_11',semi=-6),-4,t+.05),(smp(BG/'cannon_04',semi=-7),-3,t),(boom(1,120,30,.45,1.4)[0],1,t),(air(1.5,lambda u:2600*.2**u,lambda u:(1-u)**1.6*np.minimum(1,u/.02),.9,lambda u:-.5+u),-4,t),(raw(cw,semi=-7,lo=300,hi=3500),-15,t+.45)),ir=BIG,g=-13,target=-10.5,want=(31,27,24,13,5))
# ---- Ode: a breath, three sung waves, and the last chord of the night
def ode(p,i=0):
    if p=='open': return master(mix((air(.3,lambda u:2200*1.5**u,lambda u:np.sin(np.pi*u)**1.5,.6),-12,0),(vox(293.7,.8,.35,.14),0,.02),(vox(440,.65,.35,.12),-4,.16),(pad([146.8,293.7,440],.85,.4,.12,3000),-6,0),(rise(.62,500,7,.4),-13,0)),ir=BIG,g=-12,target=-16)
    if p=='wave':
        f=[440,587.3,740][i]; return master(mix((vox(f,.5,.012,.36,1.2),0,.02),(vox(f*1.5,.4,.02,.3),-7,.02),(pluck(f,.8,.25),-5,.02),(air(.3,lambda u:900*4**u,lambda u:(1-u)*np.minimum(1,u/.05),.5,lambda u:-1+2*u),-7,0),(sub(120,70,.03,.1,.3),-7,.02)),ir=BIG,g=-14,target=-14,want=(8,16,44,25,7))
    t=.03; return master(mix((click(1,2200),-6,t),(smp(BG/'fw_06',semi=-3),-5,t),(boom(0,146.8,36.7,.45,1.5)[0],0,t),*[(vox(f,2.1,.02,1.7),g,t) for f,g in((293.7,-1),(440,-2),(587.3,-1),(740,-2),(880,-3),(1174.7,-7))],(pad([73.4,146.8,220,293.7,370],2.3,.02,1.9,3800),-2,t),*[(pluck(f,1.5,.5,1.1),-5,t+j*.035) for j,f in enumerate((587.3,740,880,1174.7,1480,1760))],(sparks(1.3,34,5500),-15,t),(air(.9,lambda u:1500*4**u,lambda u:(1-u)**1.5*np.minimum(1,u/.03),.6),-10,t)),ir=BIG,g=-12,target=-11,want=(20,21,36,17,6))
# ---- Vigil: the great dial turns, and the lamps light one after another
def gear_(s=0): return mix((smp(M/'metal_hit_01',semi=s-6,hi=2600),0,0),(raw(RP/'lock_02',semi=s-7),-4,.01),(smp(M/'wood_close_01',semi=s-5),-5,0))
def vigil(p,i=0):
    if p=='open': return master(mix((raw(RP/'spell_fire_07',semi=7,lo=300),-7,0),(pad([146.8,220,293.7],.7,.4,.12,2400),-1,0),(rise(.5,400,6,.5),-7,0),*[(tick(-4+j),-10+j,j*.12) for j in range(4)]),ir=HALL,g=-14,target=-17,want=(4,27,42,21,6))
    if p=='dial':
        r=[(tick(-7+j%2*2),-10,.12+j*.075) for j in range(8)]; return master(mix((gear_(-3),0,0),(smp(BG/'cannon_04',semi=-7,hi=2500),-4,0),(boom(0,110,36,.4,1.2)[0],0,0),(pad([73.4,146.8,220,293.7],1.5,.03,.9,2600),-2,0),(gear_(0),-8,.3),(gear_(1),-8,.52),*r,(rise(.7,250,8,.5,2.2),-9,0)),ir=BIG,g=-14,target=-12.5,want=(29,30,26,11,4))
    if p=='lamp':
        f=[440,587.3,740,880,1174.7][i]; t=.01; return master(mix((gear_(i),-5,t),(pluck(f,1.1,.36,1.1),0,t),(pluck(f*1.5,.9,.28),-6,t),(vox(f/2,.45,.01,.35,.3),-10,t),(raw(RP/'spell_fire_07',semi=9+i,lo=600,dur=.35,fade=.25),-9,t),(sparks(.35,12,5500),-11,t),(sub(105+8*i,60,.03,.12,.35),-3,t)),ir=HALL,g=-14,target=-14.5+i*.5,want=(15,22,38,19,6))
    return master(mix((boom(0,120,40,.4,1.2)[0],-2,.02),*[(pluck(f,1.6,.55,1.1),-2-j*.3,.02+j*.03) for j,f in enumerate((293.7,440,587.3,880,1174.7,1760))],(pad([146.8,293.7,440,587.3,740],2.,.04,1.6,3600),-1,.02),(air(.9,lambda u:900*5**u,lambda u:(1-u)**1.4*np.minimum(1,u/.05),.6),-7,0),(sparks(1.2,26,6000),-15,.03)),ir=BIG,g=-12,target=-13,want=(17,23,36,18,6))
# ---- Maul: roar, fourteen blows, two eyes in the dark, and the floor bites
def maul(p,i=0):
    if p=='open':
        t=.37; return master(mix((raw(RP/'creature_roar_03',semi=1,lo=50),0,0),(raw(RP/'creature_roar_02',semi=5,lo=90),-3,.05),(raw(CR/'monster_01',semi=-13,lo=200,hi=5000),-9,.05),(smp(M/'metal_hit_03',semi=-4),-3,t),(smp(B/'bfh1_glass_hit_01',semi=-4),-5,t),(smp(BG/'fw_06',semi=-4),-4,t),(boom(0,130,40,.25,.8)[0],0,t)),ir=HALL,g=-15,target=-12.5,want=(27,31,27,11,4))
    if p=='blow':
        s=i*1.5-2; t=.02; return master(mix((air(.05,lambda u:1500*3**u,lambda u:u**1.5,.5),-8,0),(click(.6,2200),-3,t),(rip(.1,7000+700*i,2200),-3,t),(smp(H/f'hit{[27,28,29,14][i%4]}',semi=s,dur=.16,fade=.1),0,t),(smp(B/'bfh1_glass_hit_01',semi=s+1,lo=1500,dur=.18,fade=.13),-5,t),(smp(M/'metal_hit_05',semi=s-3,dur=.12,fade=.08),-9,t),(sub(150,60,.02,.05,.16),-3,t)),ir=PLATE,g=-20,target=-15+i*.35,want=(17,26,28,20,9))
    if p=='eyes': return master(mix((raw(RP/'creature_roar_01',semi=-3),-1,.02),(raw(CR/'monster_04',semi=2),-4,.05),(raw(CR/'monster_03',semi=-14,lo=60,hi=1500),-2,.05),(sub(58,34,.2,.6,1.2,2.5),0,0),(pad([55,58.3,82.4],1.2,.05,.7,900),-5,0),(smp(BG/'cannon_04',semi=-9,hi=1500),-4,0),(rise(.9,90,14,.8,2.6),-5,.03)),ir=BIG,g=-12,target=-13,want=(42,34,18,5,1))
    if p=='bite':
        t=.1; return master(mix((rise(t,500,6,.7,1.5),-4,0),(click(1.2,1500),-1,t),(smp(H/'hit29',semi=-5),0,t),(smp(BG/'cannon_04',semi=-5),0,t),(smp(M/'wood_cracking_04',semi=-7,lo=200),-4,t),(k(18,semi=-7,lo=300,dur=.9,fade=.7),-7,t),(boom(2,170,29,.5,1.5)[0],2,t),(raw(RP/'creature_roar_02',semi=-2,lo=50),-7,t+.04),(smp(B/'bfh1_glass_breaking_01',semi=-5),-5,t+.46),(raw(B/'bfh1_glass_falling_02',semi=-5,lo=700),-12,t+.5),(smp(BG/'fw_06',semi=-6),-5,t+.46)),ir=BIG,g=-14,target=-9.5,want=(33,26,23,13,5))
    s=[0,3,7][i]; return master(mix((raw(RP/f'spell_fire_0{[7,5,2][i]}',semi=s,lo=150,dur=.45,fade=.3),-2,0),(smp(M/'metal_hit_03',semi=s-3),-5,0),(smp(B/'bfh1_glass_hit_01',semi=s-4,dur=.25,fade=.15),-7,0),(pluck([293.7,370,587.3][i],.7,.25,1.),-4,0),(sub(95+15*i,60,.05,.13,.4),-3,0)),ir=HALL,g=-17,target=-15.5+i,want=(20,28,30,16,6))
FN=dict(vesper=vesper,bastion=bastion,hex=hexu,tallow=tallow,fathom=fathom,ode=ode,vigil=vigil,maul=maul)
PC=dict(vesper=['open',('cut',3),'end'],bastion=['open','end'],hex=['open','end'],tallow=['open','hit','heal'],fathom=['open',('dive',3),'end'],ode=['open',('wave',3),'end'],vigil=['open','dial',('lamp',5),'end'],maul=['open',('blow',7),'eyes','bite',('fire',3)])
LEAD={'vesper-cut':.045,'vesper-end':.05,'bastion-end':.2,'hex-end':.1,'tallow-hit':.13,'fathom-dive':.12,'fathom-end':.17,'ode-wave':.02,'ode-end':.03,'vigil-lamp':.01,'vigil-end':.02,'maul-blow':.02,'maul-bite':.1}
J={}
for h,L in PC.items():
    for q in L:
        if type(q)==tuple: J.update({f'u-{h}-{q[0]}-{i+1}':(FN[h],q[0],i) for i in range(q[1])})
        else: J[f'u-{h}-{q}']=(FN[h],q)
m1.JOBS=J
if __name__=='__main__':
    ns=[n for n in J if len(sys.argv)<2 or any(n.startswith(a) for a in sys.argv[1:])]
    with ProcessPoolExecutor(4) as ex: [print(l) for l in ex.map(m1.one,ns)]
