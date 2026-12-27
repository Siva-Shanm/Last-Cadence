import eng; from eng import *
import sys,json
from concurrent.futures import ProcessPoolExecutor
K=W/'sword-knife-clash-'
def k(n,**a): return smp(f'{K}{n:02d}',**a)
def sparks(d=.45,n=16,lo=5000,first=.01):
    """hot metal crumbs: tiny glass and steel ticks, thinning out"""
    src=[smp(B/'bfh1_glass_hit_01',lo=lo,dur=.05),smp(B/'bfh1_metal_hit_01',lo=lo,dur=.05),smp(B/'bfh1_glass_falling_03',lo=lo,dur=.06)]; L=[]
    for i in range(n):
        s=src[i%3]; r=2**(eng.rng.uniform(-3,6)/12); m=int(len(s)/r); t=np.arange(m)*r; y=np.stack([np.interp(t,np.arange(len(s)),s[:,c]) for c in(0,1)],1); p=eng.rng.uniform(-.8,.8); y=y*[1-max(0,p),1+min(0,p)]
        u=first+(d-first)*eng.rng.beta(1,2.6); L.append((y,-2-16*u/d+eng.rng.uniform(-5,0),u))
    return mix(*L)
ST=[1290,1735,2590,3460,4298,5595,6930,8386]
def parry(fl,v):
    s=[0,-.7,.6,-.3][v]; q=2**(s/12)
    if fl=='steel':       # Sekiro school: hard, bright clang, short iron body
        ring=modal([f*q for f in ST],[.35,.3,.6,1,.8,.55,.3,.2],[.5,.34,.42,.34,.27,.2,.13,.09],1.4)
        x=mix((click(.8,3000),-5,0),(k([5,8,4,18][v],semi=s-1,lo=500,dur=.8,fade=.4),-1,0),(k([14,13,15,16][v],semi=s-5,lo=300,dur=.4,fade=.2),-3,.0015),(smp(M/f'hammer_0{[2,4,3,2][v]}',semi=-4+s,lo=250),-7,0),
          (ring,-9,.001),(smp(B/'bfh1_metal_hit_04',semi=s,hi=900,dur=.25),-8,0),(sub(150,62,.022,.07,.25),-5,0),(sparks(),-15,0))
        return master(eq(eq(x,3400,-2.5,1.2),240,2,.8),ir=HALL,g=-19,target=-11,want=(20,17,24,26,13))
    if fl=='heavy':       # Expedition 33 school: weight first, then a deep ring that opens up
        ring=modal([f*q for f in[322,518,771,1093,1612,2324,3240,4710]],[.7,.9,1,.7,.55,.4,.25,.14],[.62,.55,.5,.42,.32,.22,.15,.1],1.6,.0016)
        x=mix((click(.9,2200),-6,0),(k([18,4,8,5][v],semi=s-4,lo=350,dur=.9,fade=.5),-5,0),(k([13,14,16,15][v],semi=s-8,lo=200,dur=.4,fade=.2),-5,.002),(ring,-6,.0015),(smp(M/'metal_slam_01',semi=s-2,hi=1800),-6,0),(smp(B/'bfh1_metal_hit_05',semi=s-2),-6,0),
          (sub(170,46,.03,.16,.5,2.2),-2,0),(sparks(.6,14),-17,0),(air(.5,lambda u:5200-3600*u,lambda u:(1-u)**3,.7),-20,.004))
        return master(eq(x,3300,-2,1.),ir=BIG,g=-15,target=-11,want=(27,22,26,18,7))
    ring=modal([f*q for f in[1174.7,1762,2349.3,2960,3524,4699,5920,7990]],[.5,.75,1,.45,.6,.4,.25,.15],[.45,.42,.38,.28,.28,.2,.14,.09],1.3,.0006)   # crystal: glass edge, sung ring in D and A
    x=mix((click(.7,3500),-6,0),(k([15,16,13,14][v],semi=s,lo=700,dur=.4,fade=.2),-3,0),(smp(B/'bfh1_glass_hit_02',semi=s-3),-6,0),(smp(B/f'bfh1_glass_breaking_0{[1,4,3,1][v]}',semi=s,lo=2500,dur=.6,fade=.4),-13,.004),(ring,-5,.001),(sub(160,68,.02,.07,.25),-5,0),(smp(B/'bfh1_metal_hit_06',semi=-3,hi=1500),-9,0),(sparks(.7,20,6000),-15,0))
    return master(eq(x,3400,-2,1.),ir=HALL,g=-15,target=-11.5,want=(17,12,28,29,14))
def streak(i):
    """a note on top of the parry that climbs with the streak: D A D F# A"""
    f=[587.3,880,1174.7,1480,1760][i]; r=modal([f,f*2.003,f*3.01,f*4.17,f*5.43],[1,.5,.22,.12,.06],[.6,.42,.25,.14,.09],1.3,.001)
    return master(mix((r,0,0),(sparks(.5,10,7000),-14,.01)),ir=HALL,g=-12,target=-20,glue=False)
def cue(ty,L=.304):
    """attack rush: climbs and stops dead on the impact"""
    n=int(L*SR); u=np.arange(n)/n; up=u**2.3
    if ty=='white': a,b,part,cen=880,2637,[(1,1),(2.01,.35),(3.02,.12)],lambda u:900*7.5**(u**1.5)
    elif ty=='red': a,b,part,cen=233,349,[(1,1),(1.414,.8),(2,.5),(2.83,.5),(4.24,.3),(5.66,.2)],lambda u:500*5**(u**1.7)
    else: a,b,part,cen=587.3,2349.3,[(1,1),(1.5,.7),(2,.6),(3,.35),(4.02,.2)],lambda u:1100*7**(u**1.4)
    f=a*(b/a)**(u**1.6); ph=2*np.pi*np.cumsum(f)/SR; g=np.stack([sum(m*np.sin(ph*h*(1+.0015*(c-.5))+h) for h,m in part) for c in(0,1)],1)
    if ty=='red': g=np.tanh(g*1.6)*(1+.35*np.sin(2*np.pi*31*np.arange(n)/SR))[:,None]
    g=g/abs(g).max()*up[:,None]
    w=air(L,cen,lambda u:.02+u**2.6,.5,lambda u:.75-.75*u); w2=air(L,lambda u:260*2.2**u,lambda u:u**2,.6)
    x=mix((w,0,0),(w2,-9,0),(g,{'white':-10,'red':-7,'gold':-7}[ty],0)) ; m=int(.004*SR); x=x[:n]; x[-m:]*=np.linspace(1,0,m)[:,None]
    x=filt(x,140); t=db((-19 if ty=='white' else -17.5)-loud(x)); return limit(x*t)
def flash(ty):
    """the glint itself: small, at the moment the white, red or gold light shows"""
    if ty=='white': r=modal([2637,3951,5274,7040],[1,.6,.4,.2],[.16,.12,.08,.05],.45)
    elif ty=='gold': r=mix((modal([1174.7,1762,2349,3524,5274],[1,.8,.8,.5,.3],[.5,.42,.36,.24,.12],1.1),0,0),(modal([1760,2637,3520],[1,.6,.4],[.4,.3,.2],.9),-4,.06))
    else: r=mix((np.tanh(2*modal([311,440,622,880,1245],[1,1,.6,.5,.3],[.22,.2,.16,.12,.08],.6)),0,0),(sub(120,70,.05,.1,.3),-3,0))
    return master(mix((r,0,0),(click(.5,5000),-16,0)),ir=HALL,g=-14,target={'white':-24,'red':-19,'gold':-20}[ty],glue=False)
def dodge(v):
    s=[0,2,-2][v]; q=2**(s/12); sd=[1,-1,1][v]
    x=mix((air(.34,lambda u:q*(700+4200*np.sin(np.pi*min(1,u*1.25))**1.6),lambda u:np.sin(np.pi*u**.55)**2.2,.5,lambda u:sd*(.8-1.6*u)),0,0),(air(.42,lambda u:q*(300+260*np.sin(np.pi*u)),lambda u:np.sin(np.pi*u**.6)**1.7,.55,lambda u:sd*(.5-u)),-4,0),
      (smp(R5/f'cloth{[2,4,1][v]}',semi=s+2,lo=250),-9,.03),(smp(f'{W}/boots-leather-jump-0{v+1}',semi=s),-8,.13),(air(.5,lambda u:7500,lambda u:np.clip(u/.2,0,1)*(1-u)**2,.35),-19,.05))
    return master(x,ir=PLATE,g=-20,target=-17,glue=False)
def slash(v,crit=False):
    """Vesper: blade through air, then cloth, meat and a low knock. Impact at 70 ms"""
    s=[0,1,-1.2][v]; t=.07; q=2**(s/12)
    L=[(air(.17,lambda u:q*1400*4.2**u,lambda u:np.clip(u/.45,0,1)**2*(1-np.clip((u-.45)/.55,0,1))**1.3,.45,lambda u:-.6+1.2*u),-6,0),(smp(R5/f'knifeSlice{["2","","2"][v]}',semi=s-2,lo=900,dur=.2,fade=.14),-7,t),(click(.9,1800),-6,t),(smp(H/f'hit{[28,29,27][v]}',semi=s+1,dur=.3,fade=.1),-3,t),(smp(H/f'hit{[14,18,17][v]}',semi=s+2,lo=250,dur=.25,fade=.1),-5,t),
       (smp(M/f'wood_cracking_0{v+1}',semi=s-3,lo=900,hi=7000),-11,t+.004),(smp(B/'bfh1_hit_06',semi=s),-8,t),(sub(165,58,.024,.075,.28),-3,t),(k([13,15,16][v],semi=s-2,lo=2500,dur=.3,fade=.2),-15,t)]
    if crit: L+=[(modal([1174.7,1762,2349,3524,4699],[.8,1,.8,.5,.3],[.34,.3,.25,.16,.1],1.),-8,t),(sub(120,38,.05,.22,.6,2.2),-2,t),(smp(B/'bfh1_glass_breaking_03',lo=3000,dur=.5,fade=.3),-14,t+.01),(k(8,semi=-3,lo=900,dur=.7,fade=.4),-9,t)]
    return master(eq(mix(*L),320,-2,1),ir=HALL if crit else PLATE,g=-17 if crit else -19,target=-11 if crit else -13,want=(25,24,22,20,9) if crit else (24,29,25,16,6))
def heavy(v):
    """Maul and Bastion: fist and iron, floor shakes. Impact at 60 ms"""
    s=[0,-1.2,1][v]; t=.06
    x=mix((air(.14,lambda u:300*3**u,lambda u:u**2*(1-np.clip((u-.8)/.2,0,1)),.6),-9,0),(click(1.4,1200),-6,t),(smp(H/f'hit{[29,28,26][v]}',semi=s-2),-1,t),(smp(H/f'hit{[12,16,13][v]}',semi=s-1,lo=150,dur=.35),-3,t),(smp(M/'metal_slam_01',semi=s-3),-6,t),(smp(B/'bfh1_metal_hit_05',semi=s),-5,t),(smp(M/f'wood_hit_0{[8,9,8][v]}',semi=s-2),-6,t+.002),
       (sub(145,38,.045,.24,.65,2.6),0,t),(smp(B/'bfh1_metal_falling_02',tame=False,semi=s-4,lo=400,dur=.7,fade=.4),-17,t+.05),(smp(M/'wood_falling_05',semi=s-3,lo=300),-18,t+.09))
    return master(eq(x,300,-2.5,1),ir=HALL,g=-17,target=-10.5,want=(38,30,20,9,3))
def hurt(v):
    """you got hit: low, dry, dull. No ring at all, so it can never pass for a parry"""
    s=[0,-1,1][v]
    x=mix((click(1.6,700),-9,0),(smp(H/f'hit{[27,28,30][v]}',semi=s-3,hi=2600,dur=.35),-1,0),(smp(SRC/'12-wet-towel-hittingfallingpunching-floor-sounds/wet_towel_on_floor/wet_towel_on_floor-08',semi=s-2,hi=2200),-4,0),(smp(H/f'hit{[14,15,17][v]}',semi=s-4,lo=180,hi=3000,dur=.22),-6,.001),(smp(R5/'dropLeather',semi=s-2),-8,.03),(sub(118,42,.05,.17,.5,2.4),-1,0),(smp(M/'wood_cracking_02',semi=s-7,lo=500,hi=3500),-14,.003))
    return master(eq(eq(x,170,2,.9),2500,-3,.8),ir=PLATE,g=-24,target=-12,want=(36,40,19,4.5,.5))
def counter():
    """a perfect combo pays off: the room breathes in, one big cut, low boom, bright finish. Impact at 340 ms"""
    t=.34; sw=k(4,semi=-3,lo=300,dur=.9,fade=.5)[::-1][-int(t*SR):]; u=np.arange(len(sw))/len(sw); sw=sw*(u**2.4)[:,None]; sw/=abs(sw).max()
    x=mix((sw,-9,0),(air(t,lambda u:400*9**(u**1.6),lambda u:u**2.6,.6,lambda u:-.7+.7*u),-5,0),(click(1.2,1800),-4,t),(k(18,semi=-3,lo=300,dur=1.2,fade=.7),-4,t),(k(5,semi=-7,lo=250,dur=1,fade=.6),-5,t+.003),(smp(R5/'knifeSlice2',semi=-4,lo=700,dur=.25,fade=.18),-7,t),(smp(H/'hit29',semi=-1),-2,t),(smp(H/'hit12',semi=0,lo=150),-5,t),(smp(M/'metal_slam_01',semi=-5),-6,t),
      (sub(190,34,.06,.42,1.2,2.8),0,t),(modal([293.7,440,587.3,880,1174.7,1762,2349,3524],[.8,.8,1,.8,.7,.5,.35,.2],[.95,.85,.75,.6,.48,.36,.25,.15],2.2,.0012),-8,t+.002),(smp(B/'bfh1_glass_breaking_04',lo=2500),-14,t+.01),(sparks(1.,30),-14,t),(air(1.1,lambda u:4500-3600*u,lambda u:(1-u)**2.6,.8),-17,t))
    return master(eq(x,320,-2.5,.9),ir=BIG,g=-14,target=-9.5,want=(30,22,23,17,8))
def falter():
    """an enemy loses its rhythm: crack, glass gives way, everything sinks"""
    n=int(.9*SR); u=np.arange(n)/SR; f=60+300*np.exp(-u/.16); sink=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-u/.3)+.5*np.sin(2*np.pi*np.cumsum(f*1.498)/SR)*np.exp(-u/.22); sink=np.stack([sink,sink],1)/1.5
    x=mix((click(1.2,2000),-5,0),(smp(B/'bfh1_glass_breaking_01',semi=-5),-3,0),(smp(B/'bfh1_glass_breaking_03',semi=-2,lo=1500),-8,.015),(smp(SRC/'glass-break/glass_breaking',semi=-3,lo=600,dur=1.2,fade=.7),-8,.01),(smp(M/'wood_cracking_01',semi=-7,lo=300),-6,0),(k(17,semi=-7,lo=250,dur=1.2,fade=.8),-8,.01),(smp(M/'metal_slam_01',semi=-4),-4,0),(sub(160,36,.07,.3,.9,2.4),-1,0),(sink,-10,.02),(smp(B/'bfh1_glass_falling_02',tame=False,semi=-2,lo=1500),-13,.22),(sparks(1.1,26,4500,.12),-13,0))
    return master(eq(x,3500,-2,1),ir=BIG,g=-15,target=-10.5,want=(27,23,20,19,11))
def lunge(v):
    """a hero runs in: cloth and a short push of air"""
    s=[0,1.5][v]; x=mix((air(.26,lambda u:500+900*u,lambda u:np.sin(np.pi*u**.8)**2,.6,lambda u:-.5+.9*u),0,0),(smp(f'{W}/boots-leather-jump-0{v+1}',semi=s),-5,0),(smp(R5/f'cloth{[2,4][v]}',semi=s,lo=200),-8,.02))
    return master(x,ir=PLATE,g=-20,target=-22,glue=False)
def turn():
    """an enemy takes its turn: a low breath with one dark note under it"""
    x=mix((air(.9,lambda u:260+500*np.sin(np.pi*u),lambda u:np.sin(np.pi*u**.6)**2,.7,lambda u:.6-.5*u),-3,0),(modal([73.4,110,146.8,220,311],[1,.8,.6,.35,.2],[.7,.6,.5,.35,.2],1.2)*np.minimum(1,T(1.2)/.09)[:,None],-2,.02))
    return master(x,ir=BIG,g=-14,target=-23,glue=False)
def cast():
    """support move: glassy notes that open upwards"""
    L=[(modal([f,f*2.002,f*3.01,f*5.2],[1,.45,.2,.08],[.5,.35,.2,.1],1.1)*np.minimum(1,T(1.1)/.012)[:,None],-i*1.2,i*.07) for i,f in enumerate((440,587.3,880,1174.7,1760))]
    return master(mix(*L,(air(.7,lambda u:1500*4**u,lambda u:np.sin(np.pi*u)**2,.5,lambda u:-.6+1.2*u),-9,0),(sparks(.7,14,7000,.15),-16,0)),ir=BIG,g=-11,target=-20,glue=False)
def glass(v):
    """one of her petals breaks"""
    s=[0,2][v]; x=mix((smp(B/f'bfh1_glass_breaking_0{[1,4][v]}',semi=s-2),0,0),(smp(B/'bfh1_glass_hit_02',semi=s-4),-4,0),(smp(B/'bfh1_glass_falling_02',tame=False,semi=s,lo=1500),-11,.12),(sub(150,70,.02,.05,.2),-10,0),(sparks(.6,14),-14,.02))
    return master(x,ir=HALL,g=-15,target=-15.5)
JOBS={**{f'parry-{f}-{v+1}':(parry,f,v) for f in('steel','heavy','crystal') for v in range(4)},**{f'streak-{i+1}':(streak,i) for i in range(5)},**{f'cue-{c}':(cue,c) for c in('white','red','gold')},**{f'flash-{c}':(flash,c) for c in('white','red','gold')},
 **{f'dodge-{v+1}':(dodge,v) for v in range(3)},**{f'slash-{v+1}':(slash,v) for v in range(3)},**{f'heavy-{v+1}':(heavy,v) for v in range(3)},**{f'hurt-{v+1}':(hurt,v) for v in range(3)},'crit':(slash,0,True),'counter':(counter,),'falter':(falter,),'turn':(turn,),'cast':(cast,),**{f'lunge-{v+1}':(lunge,v) for v in range(2)},**{f'glass-{v+1}':(glass,v) for v in range(2)}}
def one(n):
    eng.rng=np.random.default_rng(abs(hash(n))%99999 if 0 else sum(map(ord,n))*31); f,*a=JOBS[n]; x=f(*a); assert np.isfinite(x).all(); sf.write(f'out/{n}.wav',x,SR,subtype='PCM_24')
    m=x.mean(1); X=abs(np.fft.rfft(m))**2; fr=np.fft.rfftfreq(len(m),1/SR); E=[X[(fr>=a)&(fr<b)].sum()/X.sum()*100 for a,b in((0,120),(120,500),(500,2000),(2000,6000),(6000,24000))]
    tp=20*np.log10(abs(sg.resample_poly(x,4,1)).max()); mono=20*np.log10(np.sqrt((m**2).mean())/np.sqrt((x**2).mean())+1e-9); w=int(.02*SR); on=int(np.argmax(np.sqrt(np.convolve(m**2,np.ones(w)/w,'same'))))
    q=np.sqrt(np.convolve((x**2).mean(1),np.ones(480)/480,'same')); p0=int(q.argmax()); lv=lambda a:20*np.log10(q[min(len(q)-1,p0+int(a*SR))]/q[p0]+1e-6); late=np.max(q[p0+int(.15*SR):])/q[p0+int(.05*SR):p0+int(.15*SR)].max() if len(q)>p0+int(.2*SR) else 0
    return f'{n:<16}{len(x)/SR:5.2f}s peak {tp:5.1f} loud {loud(x):5.1f} | <120 {E[0]:3.0f} 120-500 {E[1]:3.0f} 500-2k {E[2]:3.0f} 2-6k {E[3]:3.0f} >6k {E[4]:3.0f} | mono {mono:4.1f} | after 50/150/400ms {lv(.05):4.0f}{lv(.15):4.0f}{lv(.4):4.0f} rebound {late:4.2f} | peak at {on/SR*1000:4.0f}ms'
if __name__=='__main__':
    ns=[n for n in JOBS if len(sys.argv)<2 or any(n.startswith(a) for a in sys.argv[1:])]
    with ProcessPoolExecutor(4) as ex: [print(l) for l in ex.map(one,ns)]
