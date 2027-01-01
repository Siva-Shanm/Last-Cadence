"""The music of Last Cadence. Every piece has one or two layers of the same length that play together:
a area: the shop hears layer 1, a fight adds layer 2. A boss starts on layer 1, and layer 2 joins in its second half.
One figure runs through all of it: fifth, root, third, going up. python3 pieces.py [name ...] writes ../../../src/music/*.mp3"""
import sys,subprocess,numpy as np
from pathlib import Path
from band import *
import soundfile as sf
OUT=Path(__file__).parent/'../../../src/music'
Q={'':(0,4,7),'m':(0,3,7),'7':(0,4,7,10),'M7':(0,4,7,11),'m7':(0,3,7,10),'m9':(0,3,7,10,14),'s':(0,5,7),'o7':(0,3,6,10),'9':(0,4,7,14)}
def ch(n):
    k=2 if len(n)>1 and n[1] in '#b' else 1; return mid(n[:k]+'0')%12,Q[n[k:]]
def tones(c,lo,hi):
    """every note of the chord between two notes"""
    r,q=ch(c); p={(r+x)%12 for x in q}; lo=mid(lo); hi=mid(hi); return [m for m in range(lo,hi) if m%12 in p]
def root(c,lo): r=ch(c)[0]; lo=mid(lo); return lo+(r-lo)%12
def pad(L,part,ins,cs,lo,hi,v=.5,bars=None,top=4,**kw):
    for b,c in enumerate(cs):
        if bars and b not in bars: continue
        t=tones(c,lo,hi)[-top:]
        for i,m in enumerate(t): L.put(part,ins(m,v,round(L.beats*L.b*1.02,3),**kw),b,0,1,(i/(len(t)-1 or 1)-.5)*.8,.012)
def arp(L,part,ins,cs,pat,step,lo,v=.6,p=0.,bars=None,d=None):
    """pat: numbers of chord notes counted up from lo, '-' rests"""
    for b,c in enumerate(cs):
        if bars and b not in bars: continue
        t=tones(c,lo,mid(lo)+34)
        for i,k in enumerate(pat):
            if k!='-': k='0123456789abc'.index(k); m=t[min(k,len(t)-1)]; L.put(part,ins(m,round(v*(1.1 if i*step%(L.beats/2)<.01 else .88),2),d or round(step*L.b*1.6,3)),b,i*step,1,p+(m-64)*.012)
def low(L,part,ins,cs,lo,grid,step,v=.7,bars=None):
    """the root, 5 for the fifth, 8 for the octave"""
    for b,c in enumerate(cs):
        if bars and b not in bars: continue
        r=root(c,lo); q=ch(c)[1]; i=0
        while i<len(grid):
            if grid[i]!='.':
                j=i+1
                while j<len(grid) and grid[j]=='-': j+=1
                m=r+{'5':next((x for x in q if x in(6,7)),7),'8':12}.get(grid[i],0); L.put(part,ins(m,round(v*(1 if grid[i]=='R' else .82),2),round((j-i)*step*L.b*.94,3)),b,i*step,1,0,.004); i=j
            else: i+=1
def chug(L,part,cs,grid,step,lo,v=.6,bars=None,p=0.,wide=.35):
    """short strings on chord notes: digits as in arp, capital rhythm by position"""
    for b,c in enumerate(cs):
        if bars and b not in bars: continue
        t=tones(c,lo,mid(lo)+26)
        for i,k in enumerate(grid):
            if k!='.': m=t[min(int(k),len(t)-1)]; L.put(part,stac(m,round(v*(1.15 if i*step%1<.01 else .8),2),.2),b,i*step,1,p+wide*(1 if i%2 else -1)*.6,.005)
def title():
    cs='Bm G D A Bm G Em F#m D A Bm G Em G A As'.split(); L=Loop(66,16); arp(L,'harp',felt,cs,'0231',1,'F#2',.34,-.1,d=2.2); arp(L,'up',harp,cs,'-4-5-6-5',.5,'F#2',.26,.35)
    L.line('lead',felt,'F#4:1.5 B4:.5 D5:2 D5:1.5 C#5:.5 B4:2 A4:1.5 D5:.5 F#5:2 E5:3 C#5:1 D5:1.5 C#5:.5 B4:1 F#4:1 G4:1 B4:1 D5:2 E5:1.5 D5:.5 B4:2 A4:2 C#5:2 F#5:2 A5:2 E5:2 C#5:2 D5:1 F#5:1 B4:2 D5:1 C#5:.5 B4:.5 G4:2 E4:1 G4:1 B4:2 D5:2 B4:2 C#5:3 B4:1 A4:3 r:1',0,.62,leg=1.3)
    pad(L,'pad',strings,cs,'D3','D4',.4,top=3,bright=1100); L.line('cello',cello,'F#4:4 E4:4 D4:2 B3:2 B3:4 B3:3 C#4:1 D4:4 C#4:2 E4:2 A3:3 r:1',8,.5,p=-.25); low(L,'bass',felt,cs,'D2','R-------',.5,.36)
    return [L.mix({'harp':(-4,-7),'up':(-10,-4),'lead':(0,-5),'pad':(-9,-3),'cello':(-5,-4),'bass':(-8,-9)},hall(2.8,4800))]
def belfry():
    cs='Dm Bb F C Dm Gm Bb A Gm Dm Eb Bb Gm Dm Bb A Dm Bb F C Gm Bb A Dm'.split(); L=Loop(82,24); arp(L,'harp',harp,cs,'02435342',.5,'D3',.5); pad(L,'pad',strings,cs,'F3','F4',.45,top=3,bright=1300); low(L,'bass',strings,cs,'D2','R-------',.5,.5)
    for b in(0,4,8,12,16,20): L.put('bell',toll(50,.6,1),b,0,1,-.2)
    for b in(2,6,10,14,18,22): L.put('bell',toll(57,.34,1),b,2,1,.3)
    L.line('far',felt,'r:4 r:2 D5:1 F5:1 r:4 r:2 G5:1 E5:1 r:4 r:2 D5:1 Bb4:1 r:4 r:2 E5:2 '*3,0,.34,p=.2)
    a=L.mix({'harp':(-1,-4),'pad':(-6,-2),'bass':(-9,-8),'bell':(-8,-1),'far':(-11,0)},hall(3.2,4200))
    L=Loop(82,24); L.line('lead',cello,'A3:1.5 D4:.5 F4:2 F4:1.5 E4:.5 D4:2 C4:1.5 F4:.5 A4:2 G4:3 E4:1 F4:1.5 E4:.5 D4:1 A3:1 Bb3:1.5 D4:.5 G4:2 F4:1 D4:1 Bb3:2 C#4:2 E4:1 A3:1 Bb4:2 A4:1 G4:1 A4:2 F4:2 G4:1.5 F4:.5 Eb4:2 F4:2 D4:2 G4:1 A4:1 Bb4:2 A4:1.5 G4:.5 F4:2 D4:1 F4:1 Bb4:2 A4:3 G4:1 F4:1.5 A4:.5 D5:2 D5:1 C5:1 Bb4:2 A4:1.5 C5:.5 F4:2 G4:2 E4:2 Bb4:1.5 A4:.5 G4:2 F4:1.5 E4:.5 D4:2 E4:2 C#4:2 D4:3 r:1',0,.72,p=-.1)
    chug(L,'chug',cs,'0.012.010.012.21',.25,'D3',.5); low(L,'low',bass,cs,'D2','R--.R-.5',.5,.6); al=range(24); L.hit('drum','taiko','X..x..X.',al,.72); L.hit('drum','low','X.......',range(0,24,2),.7); L.hit('top','frame','..x..xo..x..xoxo',al,.5,.3,.25); L.hit('top','rim','....x.......x...',al,.35,-.4,.25)
    L.line('horn',horn,'D4:4 D4:2 F4:2 Eb4:4 D4:4 D4:4 F4:4 D4:4 E4:2 C#4:2 F4:4 F4:4 F4:4 E4:4 D4:4 D4:4 C#4:4 D4:3 r:1',8,.4,p=.35)
    return [a,L.mix({'lead':(0,-4),'chug':(-5,-5),'low':(-5,-14),'drum':(-3,-6),'top':(-11,-5),'horn':(-9,-3)},hall(2.4,4600))]
def glass():
    cs='Em A Em A C G D Bs Em A G D C Am Bm Em C D Em G C D Am B7 Em A C G Am C B7 Em'.split(); L=Loop(188,32,6); arp(L,'glass',glassy,cs,'024354',1,'E4',.42,.15); arp(L,'harp',harp,cs,'0-2-3-',1,'E3',.5,-.3); pad(L,'pad',strings,cs,'G3','G4',.4,top=3,bright=1700); low(L,'bass',harp,cs,'E2','R-----',1,.6)
    L.line('far',flute,'r:6 '*8+'E5:6 C#5:6 D5:6 F#5:3 A4:3 G4:6 E5:6 D5:6 B4:6 '+'r:6 '*8+'B4:6 C#5:6 E5:6 D5:6 C5:6 E5:6 D#5:6 E5:5 r:1',0,.34,p=.25)
    a=L.mix({'glass':(-3,-3),'harp':(-4,-5),'pad':(-7,-2),'bass':(-8,-10),'far':(-9,-1)},hall(2.2,6500))
    L=Loop(188,32,6); L.line('lead',flute,'B4:3 E5:2 F#5:1 E5:3 C#5:3 B4:3 G5:2 F#5:1 E5:4 C#5:2 E5:3 G5:3 D5:3 B4:3 F#5:3 E5:1 D5:2 E5:3 F#5:3 E5:3 B4:2 E5:1 C#5:3 E5:3 D5:2 G5:1 B5:3 A5:4 F#5:2 G5:3 E5:3 C5:2 E5:1 A5:3 F#5:3 D5:3 E5:6 G5:4 E5:2 F#5:2 A5:1 D5:3 G5:3 B5:3 D5:6 E5:2 G5:1 C6:3 B5:1 A5:2 F#5:3 E5:3 C5:3 D#5:3 F#5:2 A5:1 G5:3 E5:2 F#5:1 E5:3 C#5:3 G5:3 E5:2 D5:1 D5:3 B4:3 C5:2 E5:1 A5:3 G5:2 E5:1 C5:3 D#5:3 B4:3 E5:5 r:1',0,.72,p=.1)
    al=range(32); chug(L,'chug',cs,'012021',1,'E3',.46); low(L,'low',bass,cs,'E2','R-.R.5',1,.55); L.hit('drum','frame','X.ox.o',al,.75,-.1,1); L.hit('drum','low','X.....',range(0,32,2),.5,0,1); L.hit('top','shake','xoxxox',al,.5,.4,1); L.hit('top','rim','...x..',al,.4,-.4,1)
    L.line('mid',cello,'G3:6 A3:6 B3:6 A3:6 C4:6 B3:6 A3:6 F#3:6 G3:6 E4:6 D4:6 A3:6 G3:6 C4:6 B3:6 G3:6 E4:6 D4:6 B3:6 D4:6 C4:6 A3:6 C4:6 B3:6 B3:6 C#4:6 C4:6 B3:6 A3:6 C4:6 B3:6 G3:5 r:1',0,.46,p=-.3)
    return [a,L.mix({'lead':(0,-4),'chug':(-6,-5),'low':(-6,-14),'drum':(-5,-7),'top':(-13,-6),'mid':(-7,-4)},hall(1.9,6500))]
def station():
    cs='Cm9 AbM7 Fm9 G7 Cm9 EbM7 AbM7 G7 Fm9 Bb7 EbM7 AbM7 DbM7 Fm9 Do7 G7 Cm9 AbM7 Fm9 G7 AbM7 Bb7 G7 Cm9'.split(); L=Loop(96,24); arp(L,'piano',felt,cs,'0-23-4-3',.5,'G2',.4,-.2,d=1.3); pad(L,'pad',strings,cs,'G3','G4',.42,top=4,bright=1250); low(L,'bass',bass,cs,'C2','R-----5-',.5,.42)
    al=range(24); L.hit('rail','clack','x.o.....x.o.....',al,.4,-.3,.25); L.hit('rail','tick','..o...o...o...o.',al,.3,.35,.25); L.hit('steam','hiss','..............x.',range(3,24,4),.5,.5,.25)
    L.line('far',glassy,'r:3 G5:1 r:4 r:3 C6:1 r:4 r:3 D5:.5 Eb5:.5 r:4 r:3 Eb6:1 r:4 '*3,0,.3,p=.35)
    a=L.mix({'piano':(-1,-5),'pad':(-6,-2),'bass':(-8,-14),'rail':(-15,-6),'steam':(-21,-3),'far':(-12,0)},hall(2.7,4300))
    t='G4:1.5 C5:.5 Eb5:2 D5:.5 C5:.5 G4:3 Ab4:1.5 C5:.5 F5:2 D5:2 B4:2 C5:1.5 D5:.5 Eb5:1 G5:1 F5:.5 Eb5:.5 Bb4:3 C5:1.5 Eb5:.5 Ab5:2 G5:2 F5:1 D5:1 Ab5:2 G5:1 F5:1 F5:1.5 D5:.5 Bb4:2 G5:2 F5:1 Eb5:1 Eb5:1.5 C5:.5 Ab4:2 F5:2 Eb5:1 Db5:1 C5:2 Ab4:2 D5:1 F5:1 Ab5:2 G5:3 r:1 Eb5:1.5 D5:.5 C5:1 G4:1 Ab4:1 C5:1 Eb5:2 F5:1.5 Eb5:.5 C5:2 D5:2 B4:2 C5:1.5 Bb4:.5 Ab4:2 D5:1.5 C5:.5 Bb4:2 B4:2 D5:2 C5:3 r:1'
    L=Loop(96,24); L.line('lead',horn,t,0,.58,tr=-12,p=.1); L.line('lead2',cello,t,0,.5,p=-.25); chug(L,'chug',cs,'0.110.120.110.21',.25,'C3',.52); low(L,'low',bass,cs,'C2','R-.RR-.5',.5,.62)
    L.hit('drum','snare','..o.X..o..o.X.oo',al,.5,.1,.25); L.hit('drum','taiko','X.....x.x.......',al,.7,0,.25); L.hit('rail','clack','X.x.....X.x.....',al,.6,-.3,.25); L.hit('top','shake','x.oxx.oxx.oxx.ox',al,.45,.4,.25); L.hit('top','hiss','............X...',range(1,24,2),.5,.5,.25)
    return [a,L.mix({'lead':(-1,-3),'lead2':(-5,-4),'chug':(-5,-6),'low':(-5,-14),'drum':(-6,-7),'rail':(-9,-9),'top':(-15,-6)},hall(2.1,4800))]
def bell():
    cs='Dm Dm Bb C Dm Dm Gm A Dm F Bb C Gm Eb A A7 Bb C Dm Dm Bb C F A Gm Bb Eb Eb Gm Bb A A7'.split(); L=Loop(132,32); al=range(32)
    t='D4:1 A4:2 G4:.5 F4:.5 F4:1.5 E4:.5 D4:2 Bb3:1 F4:2 E4:.5 D4:.5 E4:2 C4:2 D4:1 A4:2 Bb4:.5 A4:.5 F4:1.5 G4:.5 A4:2 Bb4:1 A4:1 G4:2 E4:2 C#4:1 A3:1 D5:2 A4:1 F4:1 C5:2 A4:2 Bb4:1 A4:.5 G4:.5 F4:2 G4:3 E4:1 D4:1 G4:1 Bb4:2 Bb4:1.5 G4:.5 Eb4:2 C#4:1 E4:1 A4:2 G4:2 E4:2 F4:2 D4:1 F4:1 G4:2 E4:1 G4:1 A4:3 F4:1 D4:4 F4:1 Bb4:1 D5:2 C5:1.5 Bb4:.5 G4:2 A4:2 C5:2 C#5:2 A4:2 D5:1 Bb4:1 G4:2 D5:2 Bb4:2 Eb5:1 D5:.5 Bb4:.5 G4:2 Bb4:2 G4:2 Bb4:1 A4:1 G4:2 F4:1 G4:.5 F4:.5 D4:2 E4:2 A4:2 C#5:2 E5:1 r:1'
    L.line('lead',horn,t,0,.74); chug(L,'chug',cs,'0.00100201003021',.25,'D3',.62); low(L,'low',bass,cs,'D2','R-RR-R8-',.5,.75); pad(L,'pad',strings,cs,'D3','D4',.5,top=3,bright=1500)
    L.hit('drum','taiko','X.ox..x.X.ox.xxo',al,.85,0,.25); L.hit('drum','low','X.......x.......',al,.85,0,.25); L.hit('top','snare','....x.......x.oo',al,.45,.2,.25)
    for b in range(0,32,4): L.put('bell',toll(50,.9,1),b,0,1,-.15); L.put('bell',toll(45,.6,1),b+2,0,1,.2)
    a=L.mix({'lead':(0,-4),'chug':(-4,-7),'low':(-4,-14),'pad':(-10,-3),'drum':(-2,-7),'top':(-10,-6),'bell':(-7,-2)},hall(2.8,4600))
    L=Loop(132,32); pad(L,'choir',voices,cs,'A3','D5',.6,top=4); pad(L,'choir2',voices,cs,'D3','A3',.6,top=2,vow='o'); arp(L,'run',stac,cs,'0123432101234543',.25,'D4',.5,.3); L.hit('drum','frame','xoxoxoxoxoxoxoxo',al,.55,-.2,.25); L.hit('drum','taiko','..x...x...x..xXX',al,.7,.3,.25); L.hit('air','crash','X...',range(0,32,8),.7,.2,1)
    for b in range(7,32,8): L.put('air',drum('swell',.7),b,0,1,-.2)
    L.line('top',strings,'A5:4 F5:4 D5:4 E5:4 A5:4 D6:4 Bb5:4 C#6:4 D6:4 C6:4 Bb5:4 G5:4 G5:4 Bb5:4 A5:4 E5:4 F5:4 G5:4 A5:4 F5:4 D6:4 C6:4 A5:4 A5:4 Bb5:4 D6:4 Eb6:4 G5:4 D6:4 Bb5:4 A5:4 E6:4',0,.55,bright=3200,a=.12)
    return [a,L.mix({'choir':(0,-2),'choir2':(-5,-3),'run':(-6,-5),'drum':(-5,-7),'air':(-11,-4),'top':(-5,-3)},hall(3.,4800))]
def bloom():
    g='Em C Am F Em G Am B C G Am Em F C B B7 Em C Am F G Em F B7'.split(); cs=[c for c in g for _ in(0,1)]; L=Loop(172,48,3); al=range(48)
    t='E5:2 G5:1 B5:3 C6:2 B5:1 G5:3 A5:2 E5:1 C5:3 F5:2 A5:1 C6:3 B5:3 G5:3 D5:2 G5:1 B5:3 C6:2 B5:1 A5:3 F#5:3 D#5:3 G5:4 E5:2 D5:4 B4:2 C5:2 E5:1 A5:3 G5:3 E5:3 A5:2 G5:1 F5:3 E5:2 G5:1 C6:3 B5:3 A5:3 F#5:3 D#5:3 E5:2 G5:1 B5:3 C6:2 D6:1 C6:3 A5:3 C6:3 C6:2 A5:1 F5:3 B5:3 D6:3 B5:2 G5:1 E5:3 F5:3 A5:3 B5:3 D#5:3'
    L.line('lead',flute,t,0,.75,p=.15); L.line('lead2',glassy,t,0,.6,p=-.2); chug(L,'chug',cs,'.12.21',.5,'E3',.5); arp(L,'harp',harp,cs,'024354',.5,'E3',.5,-.3); low(L,'low',bass,cs,'E2','R--..5',.5,.7); pad(L,'pad',strings,cs,'G3','G4',.45,top=3,bright=1700)
    L.hit('drum','taiko','X....o',al,.75); L.hit('drum','frame','..x.x.',al,.6,.2); L.hit('top','shake','.oxoxo',al,.45,.4)
    a=L.mix({'lead':(-1,-4),'lead2':(-7,-2),'chug':(-6,-6),'harp':(-6,-5),'low':(-4,-14),'pad':(-9,-2),'drum':(-3,-7),'top':(-13,-6)},hall(2.2,6200))
    L=Loop(172,48,3); pad(L,'choir',voices,cs,'B3','E5',.6,top=4); L.line('horn',horn,'E4:6 G4:6 E4:6 F4:6 G4:3 E4:3 D4:6 E4:6 F#4:3 D#4:3 G4:6 B4:6 A4:6 G4:6 F4:6 E4:6 D#4:6 F#4:6 B4:6 G4:6 A4:6 F4:6 D4:6 E4:6 F4:6 D#4:6',0,.7,p=-.1); arp(L,'run',stac,cs,'012345432101',.25,'E4',.48,.35); L.hit('drum','low','X.....',al,.9); L.hit('drum','taiko','..xX.x',al,.75,-.2); L.hit('air','crash','X..',range(0,48,16),.7,.2,1)
    for b in range(14,48,16): L.put('air',drum('swell',.7),b,0,1,-.2)
    return [a,L.mix({'choir':(-1,-2),'horn':(-1,-4),'run':(-7,-5),'drum':(-3,-8),'air':(-11,-4)},hall(2.8,5600))]
def wyrm():
    cs='Cm Cm Ab Ab Fm Fm G G7 Cm Eb Ab Db Fm Ab G G7 Ab Bb Cm Cm Ab Bb Eb G Fm Db Ab Eb Db Db G G7'.split(); L=Loop(144,32); al=range(32)
    t='C4:1.5 G4:.5 Eb5:2 D5:1 C5:1 G4:2 C5:1.5 Ab4:.5 Eb5:2 C5:3 Bb4:1 Ab4:1.5 C5:.5 F5:2 Eb5:1 C5:1 Ab4:2 B4:2 D5:2 G4:4 Eb5:2 D5:1 C5:1 Bb4:1.5 Eb5:.5 G5:2 Eb5:2 C5:2 F5:1 Eb5:1 Db5:2 C5:1.5 F5:.5 Ab5:2 Eb5:2 C5:1 Eb5:1 D5:3 B4:1 G4:2 r:2 C5:2 Eb5:2 D5:1.5 F5:.5 Bb4:2 Eb5:1 D5:1 C5:2 G4:4 Ab4:1 C5:1 Eb5:2 F5:2 D5:2 G5:3 Eb5:1 D5:2 B4:2 F5:1.5 Eb5:.5 C5:2 Ab4:1 Db5:1 F5:2 Eb5:2 C5:2 Bb4:2 G4:2 F5:1 Eb5:.5 Db5:.5 Ab4:2 Db5:4 B4:1 D5:1 G5:2 G5:2 r:2'
    L.line('lead',horn,t,0,.8,tr=-5 if 0 else 0,p=.1); L.line('lead',horn,t,0,.66,tr=-12,p=-.3); chug(L,'chug',cs,'0.001.000.002.11',.25,'C3',.66); low(L,'low',bass,cs,'C2','R.RRR.RRR.RRR.55',.25,.72); pad(L,'pad',strings,cs,'G3','G4',.5,top=3,bright=1600)
    L.hit('rail','clack','X.xxX.xxX.xxX.xx',al,.7,-.25,.25); L.hit('drum','taiko','X.....x.X..x..x.',al,.85,0,.25); L.hit('drum','low','X...............',al,.85,0,.25); L.hit('top','snare','....X.......X..o',al,.6,.1,.25); L.hit('top','hiss','..X...X...X...X.',al,.5,.45,.25)
    a=L.mix({'lead':(0,-4),'chug':(-3,-7),'low':(-3,-14),'pad':(-10,-2),'rail':(-8,-9),'drum':(-2,-7),'top':(-9,-7)},hall(2.3,4900))
    L=Loop(144,32); pad(L,'choir',voices,cs,'C4','Ab5',.65,top=5); pad(L,'choir2',voices,cs,'C3','G3',.6,top=2,vow='o'); arp(L,'run',stac,cs,'0213243546354231',.25,'C4',.52,.3); L.hit('drum','taiko','..xx..xx..xx.xXX',al,.75,.25,.25); L.hit('drum','frame','xxoxxxoxxxoxxxox',al,.5,-.25,.25); L.hit('air','crash','X...',range(0,32,8),.8,.2,1)
    for b in range(7,32,8): L.put('air',drum('swell',.8),b,0,1,-.2)
    L.line('top',strings,'G5:4 Eb5:4 C6:4 Eb6:4 C6:4 Ab5:4 B5:4 D6:4 Eb6:4 G5:4 Ab5:4 Ab5:4 C6:4 Eb6:4 D6:4 B5:4 C6:4 D6:4 Eb6:4 G6:4 Eb6:4 F6:4 G6:4 D6:4 C6:4 Db6:4 Eb6:4 Bb5:4 F6:4 Db6:4 D6:4 F6:4',0,.6,bright=3400,a=.12)
    return [a,L.mix({'choir':(0,-2),'choir2':(-5,-3),'run':(-5,-5),'drum':(-4,-7),'air':(-10,-4),'top':(-4,-3)},hall(3.,5000))]
ALL={'title':title,'belfry':belfry,'glass':glass,'station':station,'bell':bell,'bloom':bloom,'wyrm':wyrm}
LUFS={'title':(-21,),'belfry':(-22,-20),'glass':(-22,-20.5),'station':(-22,-20),'bell':(-18.5,-20.5),'bloom':(-19,-20.5),'wyrm':(-18.5,-20.5)}
PAD=int(.25*SR)
if __name__=='__main__':
    OUT.mkdir(exist_ok=True,parents=True)
    for n in sys.argv[1:] or ALL:
        ls=[master(x,l) for x,l in zip(ALL[n](),LUFS[n])]; s=sum(ls); print(n,f'{len(s)/SR:.3f}s',[round(loud(x),1) for x in ls],'together',round(loud(s),1),'peak',round(float(abs(s).max()),2),flush=True)
        for i,x in enumerate(ls):
            # a quarter second of the loop on both ends, so the decoder's own padding never lands on the seam
            y=np.concatenate([x[-PAD:],x,x[:PAD]]); f=f'/tmp/{n}-{i+1}.wav'; sf.write(f,y,SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-c:a','libmp3lame','-b:a','96k',str(OUT/f'{n}-{i+1}.mp3')],check=True)
