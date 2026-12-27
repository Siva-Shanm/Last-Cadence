"""Second round: steel closer to Sekiro, sharper blades and crits, lower hurt, and everything that had no sound yet."""
import eng,sys; from eng import *; import make as m1; from make import k,sparks,ST
from concurrent.futures import ProcessPoolExecutor
RP=SRC/'80-cc0-rpg-sfx'; CR=SRC/'80-cc0-creature-sfx'; WA=SRC/'40-cc0-water-splash-slime-sfx'; EL=SRC/'electricity-game-sound-pack'; BG=SRC/'25-cc0-bang-firework-sfx'; S2=SRC/'100-cc0-sfx-2'
def raw(p,**a): return smp(p,tame=False,**a)
def rip(d,f0,f1,grain=.6,bw=.7):
    """a cut: fine noise torn into grains, falling in pitch"""
    x=air(d,lambda u:f0*(f1/f0)**u,lambda u:(1-u)**1.8,bw); n=len(x); g=np.repeat(eng.rng.random(n//90+2)**2.5,90)[:n]; g=np.convolve(g,np.ones(40)/40,'same'); return x*(1-grain+grain*g*2.2)[:,None]
def pluck(f,d=.9,dec=.35,bright=1.25,n=10):
    """a plucked string, harmonic, no bell in it"""
    t=T(d); y=np.zeros((len(t),2))
    for h in range(1,n+1):
        if f*h>16000: break
        for c in(0,1): y[:,c]+=h**-bright*np.sin(2*np.pi*f*h*(1+.0006*(c-.5))*np.sqrt(1+2e-4*h*h)*t+h*c*.2)*np.exp(-t/dec*(1+.35*(h-1)))
    y*=(1-np.exp(-t/.0015))[:,None]; q=int(.3*len(t)); y[-q:]*=(np.cos(np.linspace(0,np.pi,q))*.5+.5)[:,None]; return y/abs(y).max()
def pad(fs,d,a=.25,r=.5,cut=1800):
    """soft strings"""
    t=T(d); y=np.zeros((len(t),2))
    for f in fs:
        for j in range(5):
            dt=1+(j-2)*.0022; p=eng.rng.random(); w=2*((f*dt*t+p)%1)-1; pan=(j-2)/3; y[:,0]+=w*(1-pan*.5); y[:,1]+=w*(1+pan*.5)
    y=filt(filt(y,90,cut),None,cut*1.6); e=np.minimum(1,t/a)*np.minimum(1,(d-t)/r); return y*(e**1.3)[:,None]/abs(y).max()
def tick(semi=0,g=1): return mix((raw(RP/'item_gem_02',semi=semi,lo=900),0,0),(raw(RP/'wood_02',semi=semi+7,lo=500),-5,.001),(click(.4,4000),-8,0))
# ---- redone
def parry(v):
    s=[.4,-.5,1.1,0][v]; q=2**(s/12); F=[1735,2590,3460,4298,5595,6930,8386,10150]
    ring=modal([f*q for f in F],[.16,.38,.95,1,.8,.6,.4,.25],[.26,.3,.36,.32,.27,.2,.15,.1],1.1,.002)
    x=mix((click(.5,3800),-2,0),(k([5,18,8,4][v],semi=s+1,lo=900,dur=.6,fade=.35),0,0),(k([14,13,16,15][v],semi=s+1,lo=700,dur=.35,fade=.2),-2,.0012),(k([19,5,18,8][v],semi=s+3,lo=2200,dur=.4,fade=.25),-7,.006),
      (smp(f'{W}/knife-unsheathe-0{[3,2,3,2][v]}',semi=2,lo=2800,dur=.13,fade=.08),-9,.004),(smp(M/'metal_sheet_02',semi=s+2,lo=450,hi=2600,dur=.13,fade=.08),-5,0),(ring,-8,.0008),(sub(190,95,.012,.03,.12),-9,0),(sparks(.55,40,3600,.006),-8,0))
    return master(eq(x,4200,-1.5,1.4),ir=PLATE,g=-17,target=-11.5,want=(6,11,22,38,23))
def clunk(v):
    """parry pressed at the wrong time: the same steel, dead. Dull, no ring, then it hurts"""
    s=[0,-1.5][v]; x=mix((smp(M/'metal_hit_01',semi=s-5,hi=2600),0,0),(smp(B/'bfh1_metal_hit_06',semi=s-4,hi=2200),-2,0),(k(14,semi=s-9,lo=250,hi=2800,dur=.12,fade=.08),-5,0),(smp(M/'metal_slam_01',semi=s-2,hi=1200,dur=.25),-6,0),(sub(130,60,.03,.06,.2),-5,0))
    return master(x,ir=PLATE,g=-24,target=-13.5,want=(20,33,38,8,1))
def whoo(v,t,q=1,sd=1):
    d=.12; return (air(d,lambda u:q*1900*4.6**u,lambda u:np.sin(np.pi*np.clip(u,0,1)**1.7)**1.6,.38,lambda u:sd*(-.8+1.3*u)),t-.022-d*.72)
def blade(kind,v):
    """impact at 100 ms. Order: air, edge, then the body a moment later"""
    t=.1; s=[0,1.3,-1.2][v]; q=2**(s/12); sd=[1,-1,1][v]; w,at=whoo(v,t,q,sd); w2=air(.16,lambda u:q*500*2.4**u,lambda u:np.sin(np.pi*u**1.5)**2,.5,lambda u:sd*(-.6+u))
    L=[(w,-13,at),(w2,-19,t-.14),(click(.35,4200),1,t),(click(.7,1800),-3,t+.001),(raw(RP/f'blade_0{[2,1,3][v]}',semi=s,lo=1800,start=[.10,.05,.03][v],dur=.12,fade=.08),-2,t-.004),(rip(.15 if kind=='razor' else .22,q*9500,q*2600),-2,t),(smp(R5/'knifeSlice2',semi=s+1,lo=1500,dur=.16,fade=.11),-3,t),(k([15,13,16][v],semi=s+2,lo=2800,dur=.22,fade=.16),-9,t),
       (smp(H/f'hit{[28,29,27][v]}',semi=s+3,dur=.16,fade=.09),-7,t+.009),(smp(H/f'hit{[14,18,17][v]}',semi=s+3,lo=350,dur=.16,fade=.08),-7,t+.007),(raw(WA/f'slime_{["12","04","07"][v]}',semi=s-2,lo=600,dur=.2,fade=.1),-13,t+.018),(sub(170,75,.014,.035,.13),-7,t+.006)]
    if kind=='razor': return master(mix(*L),ir=PLATE,g=-23,target=-12,want=(9,17,25,32,17))
    L+=[(rip(.2,q*5200,q*1300,.8),-6,t+.035),(smp(H/f'hit{[12,16,13][v]}',semi=s,lo=120,dur=.25,fade=.12),-6,t+.01),(raw(WA/'slime_08',semi=s-3,lo=400,dur=.3,fade=.15),-12,t+.04),(sub(150,55,.025,.07,.25),-5,t+.006)]
    return master(mix(*L),ir=PLATE,g=-21,target=-12,want=(17,24,25,24,10))
def crit(kind):
    """impact at 200 ms: the air is sucked out, a blink of nothing, then two cracks so close they read as one"""
    t=.2; q=1; su=air(.16,lambda u:1200*7**u,lambda u:u**2.6,.5,lambda u:-.7+.7*u); rv=k(18,lo=2500,dur=.16,fade=.05)[::-1]; u=np.arange(len(rv))/len(rv); rv=rv*(u**2)[:,None]
    sh=air(.34,lambda u:3600*2.7**(u**.6),lambda u:(1-u)**1.7*np.minimum(1,u/.03),.22); hi=modal([2349.3,3524,4699,5274,7040,9397],[.6,.8,1,.6,.6,.35],[.2,.24,.22,.16,.13,.09],.9,.0018)
    L=[(su,-7,t-.176),(rv,-10,t-.176),(click(.35,4500),1,t),(click(.6,2200),-2,t+.003),(k(19,semi=2,lo=1500,dur=.35,fade=.25),-1,t),(k(13,semi=4,lo=2200,dur=.3,fade=.2),-4,t),(rip(.2,11000,2400),-1,t),(smp(R5/'knifeSlice2',semi=1,lo=1200,dur=.2,fade=.13),-3,t),(sh,-6,t+.004),(hi,-9,t+.002),
       (click(.4,3500),-3,t+.042),(smp(B/'bfh1_glass_hit_01',semi=2,lo=2500),-6,t+.042),(smp(M/'wood_cracking_04',semi=2,lo=1500),-5,t+.04),(smp(BG/'shot_02',semi=2),-5,t),(smp(H/'hit29',semi=2,dur=.2,fade=.1),-4,t+.005),(sub(210,58,.022,.07,.26,2),-3,t+.003),(sparks(.5,30,4500,.01),-13,t)]
    if kind=='snap': return master(mix(*L),ir=PLATE,g=-19,target=-10.5,want=(13,15,23,31,18))
    L+=[(sub(150,33,.09,.28,.8,2.4),-1,t+.004),(smp(BG/'cannon_04',semi=-2),-5,t),(k(18,semi=-2,lo=700,dur=.9,fade=.6),-7,t),(raw(RP/'spell_02',semi=-3,lo=700),-14,t+.05)]
    return master(mix(*L),ir=HALL,g=-15,target=-10,want=(24,17,21,25,13))
def hurt(v):
    s=[-2,-3.1,-1][v]     # the old recipe, two half steps lower
    x=mix((click(1.6,600),-9,0),(smp(H/f'hit{[27,28,30][v]}',semi=s-3,hi=2300,dur=.4),-1,0),(smp(SRC/'12-wet-towel-hittingfallingpunching-floor-sounds/wet_towel_on_floor/wet_towel_on_floor-08',semi=s-2,hi=1900),-4,0),(smp(H/f'hit{[14,15,17][v]}',semi=s-4,lo=160,hi=2600,dur=.25),-6,.001),(smp(R5/'dropLeather',semi=s-2),-8,.03),(sub(105,37,.05,.18,.55,2.4),-1,0),(smp(M/'wood_cracking_02',semi=s-7,lo=450,hi=3000),-14,.003))
    return master(eq(eq(x,150,2,.9),2300,-3,.8),ir=PLATE,g=-24,target=-12,want=(38,41,17,3.6,.4))
# ---- in a fight
def shieldup():
    x=mix((smp(M/'metal_slam_01',semi=-3),-1,.05),(smp(S2/'sfx100v2_metal_hit_01',semi=-2),-3,.05),(raw(RP/'chain_01',semi=-8,lo=700),-15,.0),(pad([146.8,220,293.7],1.1,.05,.8,2200),-7,.05),(air(.6,lambda u:700*3**u,lambda u:np.sin(np.pi*u**.6)**2,.5),-10,.05),(sub(110,55,.05,.2,.6),-3,.05))
    return master(x,ir=HALL,g=-15,target=-14,want=(28,32,26,11,3))
def shieldhit(v):
    s=[0,-1.5][v]; x=mix((click(1,1800),-5,0),(smp(M/'metal_sheet_04',semi=s-3),0,0),(smp(S2/'sfx100v2_metal_hit_01',semi=s+1,dur=.5,fade=.3),-1,0),(smp(B/'bfh1_metal_hit_04',semi=s),-4,0),(modal([196,311,523,817,1290],[1,.8,.6,.35,.2],[.22,.18,.14,.1,.07],.6),-8,0),(sub(120,58,.03,.09,.3),-4,0))
    return master(x,ir=HALL,g=-20,target=-13.5,want=(22,34,30,11,3))
def heal():
    L=[(pluck(f,1.1,.4),-i*.8,.05+i*.075) for i,f in enumerate((293.7,370,440,587.3,740))]
    return master(mix(*L,(pad([293.7,440,587.3],1.5,.3,.9,2400),-8,0),(raw(RP/'spell_fire_07',semi=5,lo=300),-13,0),(air(1.1,lambda u:900*3**u,lambda u:np.sin(np.pi*u)**2,.6,lambda u:-.4+.8*u),-14,.05)),ir=BIG,g=-12,target=-18,glue=False)
def crow():
    """impact at 520 ms"""
    t=.52; fl=SRC/'large-wings-flap/wings_flap_large.flac'
    x=mix((raw(SRC/'crow-caw/crow_caw',semi=-3,lo=350),-3,0),(raw(SRC/'crow-caw/crow_caw',semi=-8,lo=250,hi=3000),-11,.02),(raw(fl,semi=5,start=.0,dur=.35,lo=70),-7,.1),(raw(fl,semi=7,start=.65,dur=.33,lo=70),-7,.27),(air(.3,lambda u:3800*.22**u,lambda u:u**2,.45,lambda u:-.7+1.1*u),-5,t-.29),
      (click(.6,2500),-5,t),(rip(.16,7000,1800),-6,t),(smp(H/'hit28',semi=2,dur=.2,fade=.1),-4,t+.004),(raw(WA/'splash_09',lo=400),-10,t+.01),(sub(150,60,.02,.07,.22),-6,t+.003))
    return master(x,ir=HALL,g=-18,target=-13.5,want=(13,24,33,23,7))
def point(): return master(mix((tick(3),-9,0),(pluck(880,.5,.16),0,.004),(pluck(1318.5,.5,.16),-3,.055)),ir=PLATE,g=-16,target=-22,glue=False)
def ultready(): return master(mix((air(.45,lambda u:700*6**u,lambda u:u**2,.5),-10,0),*[(pluck(f,1.1,.4),-i,.34+i*.05) for i,f in enumerate((587.3,880,1174.7))],(pad([293.7,440,587.3],1.2,.3,.7,3200),-11,.1),(sparks(.6,14,6500),-16,.4)),ir=HALL,g=-13,target=-18,glue=False)
def ultstart():
    """time stops before an ultimate. Impact at 450 ms"""
    t=.45; rv=k(4,semi=-5,lo=300,dur=.45,fade=.1)[::-1]; u=np.arange(len(rv))/len(rv); rv=rv*(u**2.4)[:,None]
    x=mix((rv,-8,t-len(rv)/SR),(air(t,lambda u:300*10**u,lambda u:u**2.6,.6,lambda u:.7-.7*u),-5,0),(click(1,1500),-4,t),(smp(BG/'cannon_01',semi=-5),-4,t),(sub(130,30,.12,.5,1.4,2.4),0,t),(raw(f'{W}/knife-unsheathe-03',semi=-3,lo=900),-9,t),(pad([73.4,110,146.8,220],1.8,.02,1.5,1500),-7,t),(air(1.2,lambda u:3800-3100*u,lambda u:(1-u)**2.5,.8),-15,t))
    return master(x,ir=BIG,g=-12,target=-11,want=(33,24,23,15,5))
def lastword():
    """Vesper's ultimate: draw, silence, one line through everything, and only then it breaks. Cut at 620 ms, break at 900"""
    t=.62; b=.9; d=raw(f'{W}/knife-unsheathe-03',semi=-2,lo=900,dur=.28,fade=.12); d2=raw(f'{W}/sword-knife-clash-04',semi=3,lo=2500,dur=.24,fade=.16)
    x=mix((d,-8,0),(air(.22,lambda u:1100*7**u,lambda u:u**2.2,.4,lambda u:-.9+1.8*u),-3,t-.21),(click(.35,4500),0,t),(rip(.22,12000,3500,.4,.5),-2,t),(d2,-8,t),(k(19,semi=1,lo=1200,dur=.24,fade=.16),-1,t),(sub(240,60,.03,.09,.3),-6,t),
      (click(1,1800),-3,b),(smp(H/'hit29'),-2,b),(smp(BG/'cannon_04',semi=-3),-3,b),(smp(B/'bfh1_glass_breaking_01',semi=-3),-6,b),(rip(.35,8000,1200),-3,b),(sub(170,32,.08,.45,1.2,2.8),1,b),(sparks(.9,34,4000),-12,b),(raw(S2/'sfx100v2_thunder_01',semi=-2,start=.85,dur=1.6,fade=1.),-9,b))
    return master(x,ir=BIG,g=-14,target=-9.5,want=(27,20,23,20,10))
def faultline():
    """Bastion's ultimate: iron into the floor and the floor answers. Impact at 200 ms"""
    t=.2; x=mix((air(t,lambda u:220*3**u,lambda u:u**2,.6),-8,0),(click(1.5,900),-4,t),(smp(BG/'cannon_04',semi=-6),0,t),(smp(M/'metal_slam_01',semi=-6),-3,t),(smp(H/'hit26',semi=-4),-3,t),(sub(125,28,.12,.6,1.7,3),1,t),(raw(RP/'stones_03',semi=-7),-7,t+.05),(raw(RP/'stones_02',semi=-9),-7,t+.22),(raw(RP/'item_stone_01',semi=-8),-6,t+.4),(raw(M/'wood_falling_05',semi=-9),-13,t+.5),(raw(S2/'sfx100v2_thunder_01',semi=-6,start=.85,dur=1.9,fade=1.2),-6,t+.03))
    return master(x,ir=BIG,g=-15,target=-9.5,want=(38,29,21,9,3))
def charge(i):
    """Maul loads up: three steps, each hotter and higher"""
    s=[-4,0,4][i]; x=mix((raw(RP/f'spell_fire_0{[7,5,2][i]}',semi=s-3,lo=120),-2,0),(air(.35,lambda u:(400+200*i)*3**u,lambda u:np.sin(np.pi*u**.7)**2,.5),-6,0),(raw(CR/'monster_03',semi=s-7,lo=70,hi=1800),[-13,-9,-6][i],.03),(smp(M/f'metal_hit_0{[3,1,5][i]}',semi=s-3),-7,.0),(pluck([146.8,220,293.7][i],.8,.3,1.),-6,.01),(sub([80,95,115][i],[55,65,80][i],.08,.2,.5),[-6,-4,-2][i],0))
    return master(x,ir=HALL,g=-18,target=[-17,-15.5,-14][i],want=(24,30,27,14,5))
def lion():
    """Maul's full charge: roar, then the jaws close. Impact at 700 ms"""
    t=.7; x=mix((raw(RP/'creature_roar_03',semi=2,lo=50),-4,0),(raw(RP/'creature_roar_02',semi=7,lo=100),-7,.04),(raw(CR/'monster_01',semi=-14,lo=200,hi=5000),-12,.05),(raw(RP/'spell_fire_06',semi=-2),-9,.1),(air(.4,lambda u:300*7**u,lambda u:u**2.4,.6),-6,t-.39),
      (click(1,1800),-3,t),(smp(H/'hit29',semi=-3),-1,t),(smp(BG/'cannon_04',semi=-4),-2,t),(smp(B/'bfh1_glass_breaking_01',semi=-4),-6,t),(rip(.3,6500,1100),-4,t),(k(18,semi=-5,lo=400,dur=.7,fade=.5),-8,t),(sub(165,34,.07,.35,1,2.8),1,t),(raw(RP/'spell_fire_04',semi=-3,lo=200),-9,t+.03))
    return master(x,ir=BIG,g=-15,target=-9.5,want=(31,27,24,13,5))
def kill():
    x=mix((smp(BG/'fw_06',semi=-3),-2,0),(rip(.35,6000,900),-4,0),(raw(RP/'item_gem_04',semi=-3),-9,.05),(air(.8,lambda u:2600*.25**u,lambda u:(1-u)**1.6,.7,lambda u:.6*u),-6,.01),(sub(140,40,.07,.2,.6),-1,0),(sparks(.8,24,4500),-13,.02))
    return master(x,ir=HALL,g=-15,target=-13,want=(26,25,25,17,7))
def phase():
    """a boss changes: pressure, a crack, and a second breath. Break at 500 ms"""
    t=.5; x=mix((pad([55,82.4,87.3,110],2.4,.4,1.4,1100),-4,0),(air(t,lambda u:200*9**u,lambda u:u**2.5,.7),-5,0),(click(1.2,1500),-4,t),(smp(BG/'cannon_04',semi=-7),-1,t),(smp(B/'bfh1_glass_breaking_01',semi=-7),-6,t),(sub(110,27,.15,.7,1.7,2.8),1,t),(raw(RP/'creature_roar_02',semi=-5,lo=40,hi=1500),-6,t+.08),(raw(S2/'sfx100v2_thunder_01',semi=-5,start=.8,dur=2,fade=1.4),-7,t))
    return master(x,ir=BIG,g=-11,target=-10.5,want=(36,29,21,10,4))
def element(e):
    """a short colour on top of a hit that is strong against the target"""
    if e=='flame': x=mix((raw(RP/'spell_fire_06',semi=1),0,0),(raw(RP/'spell_fire_02',semi=3,lo=600,dur=.6,fade=.35),-6,0),(smp(BG/'shot_03',semi=-2),-7,0)); w=(12,24,28,24,12)
    elif e=='iron': x=mix((smp(S2/'sfx100v2_metal_hit_01',semi=-1),0,0),(smp(M/'metal_sheet_01',semi=-2),-3,0),(modal([245,392,655,1050,1620,2400],[1,.8,.7,.5,.3,.2],[.4,.32,.26,.2,.14,.1],.9),-6,0)); w=(12,30,34,18,6)
    elif e=='storm': x=mix((raw(EL/'groundhit',lo=200),-1,0),(raw(EL/'crackleelectricityloop',lo=900,semi=-3,dur=.42,fade=.3),-7,.01),(rip(.12,14000,3500,.9),-3,0),(smp(BG/'shot_02',semi=5),-3,0),(raw(S2/'sfx100v2_thunder_01',semi=3,start=.85,dur=.8,fade=.6),-10,.02)); w=(10,16,24,30,20)
    elif e=='tide': x=mix((raw(WA/'splash_05',semi=-1),0,0),(raw(WA/'splash_03',semi=-3),-3,0),(raw(WA/'bubble_01',semi=-4),-9,.12),(sub(130,50,.05,.12,.35),-7,0)); w=(13,28,31,20,8)
    elif e=='echo':
        a=mix((pluck(587.3,.5,.18),0,0),(pluck(880,.5,.18),-3,0),(air(.12,lambda u:2500,lambda u:(1-u)**2,.5),-6,0)); x=mix(*[(np.stack([a[:,0]*(1 if i%2 else .35),a[:,1]*(.35 if i%2 else 1)],1),-4.5*i,i*.11) for i in range(5)]); w=(2,16,46,28,8)
    else: x=mix((air(.5,lambda u:2400*.2**u,lambda u:np.sin(np.pi*u**.5)**2,.6),-3,0),(modal([98,147,155.6,233,311],[1,.8,.8,.5,.3],[.4,.35,.35,.25,.2],.9,.0004),-1,.02),(raw(CR/'breath',semi=-7,lo=150),-6,0),(rip(.25,3500,500,.8),-6,0)); w=(24,34,28,11,3); c=x.mean(1,keepdims=True); x=c+(x-c)*.35
    return master(x,ir=HALL,g=-16,target=-16,want=w)
def note(i): return master(mix((pluck([440,523.3,659.3,784,1046.5][i],.8,.28,1.5),0,0),(pluck([440,523.3,659.3,784,1046.5][i]*2,.6,.14,1.7),-9,0),(air(.2,lambda u:4500,lambda u:(1-u)**2,.4),-22,0)),ir=HALL,g=-11,target=-22,glue=False)
# ---- menus and the run
def ui(n):
    if n=='move': return master(tick(2),ir=PLATE,g=-28,target=-27,glue=False)
    if n=='confirm': return master(mix((tick(-2),-2,0),(tick(3),-1,.055),(pluck(293.7,.6,.2),-5,.055),(pluck(440,.6,.2),-7,.06)),ir=PLATE,g=-18,target=-21,glue=False)
    if n=='back': return master(mix((tick(1),-1,0),(tick(-6),-2,.06),(pluck(196,.4,.12),-8,.06)),ir=PLATE,g=-20,target=-23,glue=False)
    if n=='no': return master(mix((tick(-8),0,0),(tick(-9),-1,.085),(pluck(103.8,.35,.1,.9),-5,0),(pluck(98,.35,.1,.9),-5,.085)),ir=PLATE,g=-24,target=-21,glue=False)
def buy(): return master(mix((raw(RP/'item_coins_04',dur=1.,fade=.6),0,0),(raw(RP/'item_coins_02',semi=1),-4,.09),(raw(RP/'item_misc_01',semi=-3),-6,.0),(smp(R5/'bookPlace3' ,hi=2500),-8,.02)),ir=PLATE,g=-19,target=-18,glue=False)
def chest():
    """lock, lid, light. The lid opens at 450 ms"""
    t=.45; x=mix((raw(RP/'lock_02',semi=-3),-4,0),(raw(M/'lock_open_01',semi=-3,dur=.5),-8,.05),(raw(R5/'doorOpen_1',semi=-2,lo=90,dur=.8,fade=.4),-6,t-.12),(smp(M/'wood_close_01',semi=-3),-5,t+.0),(pad([293.7,440,587.3,740],1.7,.18,1.1,3500),-8,t),*[(pluck(f,1.1,.38),-5-i*.6,t+.1+i*.06) for i,f in enumerate((587.3,740,880,1174.7,1480))],(sparks(1.2,26,6000),-17,t+.1),(raw(RP/'item_coins_03'),-13,t+.12))
    return master(x,ir=HALL,g=-13,target=-15.5)
def pick(): return master(mix((raw(RP/'book_02',semi=3,lo=500,dur=.4,fade=.2),-10,0),(air(.35,lambda u:900*5**u,lambda u:np.sin(np.pi*u**1.3)**2,.5,lambda u:-.5+u),-9,0),*[(pluck(f,1,.36),-i*.6,.12+i*.055) for i,f in enumerate((440,587.3,880,1174.7))],(sub(90,60,.05,.15,.4),-9,.12)),ir=HALL,g=-13,target=-17,glue=False)
def restart():
    """a fight starts over: the clock runs backwards"""
    tk=[(tick(-2+i%2*4),-6-.3*i,1.0-1.0*(1-i/11)**.6) for i in range(11)]; rv=k(4,semi=-7,lo=250,dur=.9,fade=.5)[::-1]; u=np.arange(len(rv))/len(rv)
    x=mix(*tk,(rv*(u**1.6)[:,None],-7,.12),(air(1.02,lambda u:3500*.15**(1-u),lambda u:u**1.8,.5,lambda u:.8*np.sin(u*9)),-7,0),(smp(BG/'cannon_04',semi=-6,hi=3000),-7,1.02),(sub(100,45,.05,.2,.5),-3,1.02))
    return master(x,ir=HALL,g=-14,target=-14,want=(25,18,24,25,8))
def victory():
    ch=[(0,[146.8,220,293.7,370]),(.42,[196,293.7,392,493.9]),(.84,[146.8,293.7,440,587.3,740])]
    x=mix(*[(pad(c,2.6 if i==2 else .75,.05,1.7 if i==2 else .3,3600),-4,t) for i,(t,c) in enumerate(ch)],*[(pluck(f,1.4,.5),-3,t) for t,f in((0,587.3),(.14,740),(.28,880),(.42,987.8),(.56,1174.7),(.84,1480),(.86,1174.7),(.88,880))],(sub(80,73.4,.02,.7,1.6,1.2),-5,.84),(smp(BG/'cannon_04',semi=-7,hi=2500),-10,.84),(sparks(1.4,30,6000),-17,.86))
    return master(x,ir=BIG,g=-12,target=-14)
def defeat():
    """the clock slows down and stops"""
    x=mix(*[(tick(-3-i),-3-.6*i,t) for i,t in enumerate((0,.3,.65,1.1,1.75))],(pad([146.8,174.6,220],1.5,.15,.8,1500),-6,0),(pad([116.5,146.8,174.6],1.4,.3,.8,1200),-6,.9),(pad([73.4,110,146.8],2.6,.4,2.,900),-4,1.75),(pluck(440,1.2,.5),-9,0),(pluck(349.2,1.2,.5),-9,.65),(pluck(293.7,1.8,.7),-8,1.75),(sub(75,36.7,.2,.9,2),-4,1.75))
    return master(x,ir=BIG,g=-11,target=-16)
def medal(): return master(mix((smp(M/'metal_hit_05',semi=-4,lo=300),-10,0),*[(pluck(f,1.2,.42),-i*.4,.02+t) for i,(t,f) in enumerate(((0,587.3),(.09,880),(.18,1174.7),(.3,1760)))],(pad([293.7,440,587.3],1.3,.1,.9,3600),-10,.02),(sparks(.9,18,6500),-16,.3)),ir=HALL,g=-13,target=-17,glue=False)
J={**{f'parry-s-{v+1}':(parry,v) for v in range(4)},**{f'clunk-{v+1}':(clunk,v) for v in range(2)},**{f'blade-{n}-{v+1}':(blade,n,v) for n in('razor','deep') for v in range(3)},'crit-snap':(crit,'snap'),'crit-exec':(crit,'exec'),**{f'hurtlow-{v+1}':(hurt,v) for v in range(3)},
 'shieldup':(shieldup,),**{f'shieldhit-{v+1}':(shieldhit,v) for v in range(2)},'heal':(heal,),'crow':(crow,),'point':(point,),'ultready':(ultready,),'ultstart':(ultstart,),'lastword':(lastword,),'faultline':(faultline,),**{f'charge-{i+1}':(charge,i) for i in range(3)},'lion':(lion,),'kill':(kill,),'phase':(phase,),
 **{f'el-{e}':(element,e) for e in('flame','iron','storm','tide','echo','shade')},**{f'note-{i+1}':(note,i) for i in range(5)},**{f'ui-{n}':(ui,n) for n in('move','confirm','back','no')},'buy':(buy,),'chest':(chest,),'pick':(pick,),'restart':(restart,),'victory':(victory,),'defeat':(defeat,),'medal':(medal,)}
m1.JOBS=J
if __name__=='__main__':
    ns=[n for n in J if len(sys.argv)<2 or any(n.startswith(a) for a in sys.argv[1:])]
    with ProcessPoolExecutor(4) as ex: [print(l) for l in ex.map(m1.one,ns)]
