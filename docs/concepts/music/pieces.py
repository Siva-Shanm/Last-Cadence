"""The music of Last Cadence. an area has a quiet tune for the shop and one for its fights, whose layer 2 is for elites. A boss starts on layer 1, and layer 2 joins in its second half.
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
    """one second before twelve. The clock ticks in real seconds: a piano alone, then the strings wake up, then everything at once, and it stops on a question"""
    cs='Dm Bb Gm A Dm F Bb A Bb C Dm Dm Gm Bb A A7 Dm Bb F C Gm Dm A A7'.split(); L=Loop(60,24); I,M,E=range(0,8),range(8,16),range(16,24)
    t1='A4:1.5 D5:.5 F5:2 F5:1.5 E5:.5 D5:2 Bb4:1.5 D5:.5 G5:2 E5:2 C#5:2 A4:1.5 D5:.5 F5:2 A5:2 G5:1 F5:1 F5:2 D5:2 E5:3 r:1 '
    t2='D5:1.5 F5:.5 Bb5:2 G5:2 E5:2 F5:1.5 E5:.5 D5:2 A4:2 D5:2 D5:1.5 G5:.5 Bb5:2 F5:2 D5:2 E5:2 A5:2 G5:2 E5:1 C#5:1 '
    t3='A5:1.5 D6:.5 F6:2 F6:1.5 E6:.5 D6:2 C6:1.5 A5:.5 F5:2 G5:2 E6:2 D6:1.5 C6:.5 Bb5:2 A5:2 F5:2 E5:2 A5:2 C#6:4'
    L.line('piano',felt,t1,0,.75,leg=1.4); L.line('cello',cello,t2,8,.85,tr=-12,p=-.2); L.line('horn',horn,t2,8,.5,tr=-12,p=.2); L.line('horn',horn,t3,16,1.,tr=-12,p=.15); L.line('top',strings,t3,16,.9,bright=4200,a=.08); L.line('top',voices,t3,16,.9)
    for b in range(24): 
        for q in range(4): L.put('clock',drum('tick',.8 if q%2==0 else .55),b,q,1,.25 if q%2 else -.25,0)
    pad(L,'pad',strings,cs,'D3','D4',.5,top=3,bright=1300); low(L,'bass',blast,cs,'D1','R-------',.5,.4,I); low(L,'bass',blast,cs,'D1','R---R---',.5,.75,M); low(L,'bass',blast,cs,'D1','R-R-R-RR',.5,1.,E); pad(L,'choir',voices,cs,'A3','F5',.5,M,top=3,vow='o'); pad(L,'choir',voices,cs,'A3','F5',1.,E,top=5)
    chug(L,'run',cs,'012012012012',1/3,'D3',.55,M); chug(L,'run',cs,'012321012321012321012321',1/6,'D4',.9,E); L.hit('drum','low','X...x...',M,.7); L.hit('drum','taiko','......xx',M,.6); L.hit('drum','low','X.x.X.xx',range(16,23),1.); L.hit('drum','taiko','X..X..X.XX.X',range(16,23),.9,step=1/3); L.hit('drum','tomlo','..XX..XX..XX',range(16,23),.8,-.3,1/3)
    for b in(16,18,20,22): L.put('air',drum('crash',.9),b,0,1,.2)
    for b in(7,15,17,19,21): L.put('air',drum('swell',.9 if b==15 else .6),b,1.8,1,-.2)
    return [L.mix({'piano':(-3,-5),'cello':(-4,-4),'horn':(0,-4),'top':(-1,-3),'clock':(-17,-8),'pad':(-8,-3),'bass':(-3,-9),'choir':(-2,-2),'run':(-5,-7),'drum':(-1,-7),'air':(-9,-5)},hall(3.,5200))]
def belfry():
    cs='Dm Bb F C Dm Gm Bb A Gm Dm Eb Bb Gm Dm Bb A Dm Bb F C Gm Bb A Dm'.split(); L=Loop(82,24); arp(L,'harp',harp,cs,'02435342',.5,'D3',.5); pad(L,'pad',strings,cs,'F3','F4',.45,top=3,bright=1300); low(L,'bass',strings,cs,'D2','R-------',.5,.5)
    for b in(0,4,8,12,16,20): L.put('bell',toll(50,.6,1),b,0,1,-.2)
    for b in(2,6,10,14,18,22): L.put('bell',toll(57,.34,1),b,2,1,.3)
    L.line('far',felt,'r:4 r:2 D5:1 F5:1 r:4 r:2 G5:1 E5:1 r:4 r:2 D5:1 Bb4:1 r:4 r:2 E5:2 '*3,0,.34,p=.2)
    L.line('lead',cello,'A3:1.5 D4:.5 F4:2 F4:1.5 E4:.5 D4:2 C4:1.5 F4:.5 A4:2 G4:3 E4:1 F4:1.5 E4:.5 D4:1 A3:1 Bb3:1.5 D4:.5 G4:2 F4:1 D4:1 Bb3:2 C#4:2 E4:1 A3:1 Bb4:2 A4:1 G4:1 A4:2 F4:2 G4:1.5 F4:.5 Eb4:2 F4:2 D4:2 G4:1 A4:1 Bb4:2 A4:1.5 G4:.5 F4:2 D4:1 F4:1 Bb4:2 A4:3 G4:1 F4:1.5 A4:.5 D5:2 D5:1 C5:1 Bb4:2 A4:1.5 C5:.5 F4:2 G4:2 E4:2 Bb4:1.5 A4:.5 G4:2 F4:1.5 E4:.5 D4:2 E4:2 C#4:2 D4:3 r:1',0,.72,p=-.1)
    for b in range(0,24,2): L.put('drum',drum('low',.7 if b<12 else .95),b,0); L.put('drum',drum('taiko',.5),b+1,3)
    pad(L,'choir',voices,cs,'D3','D4',.6,range(8,24),top=3,vow='o')
    L.line('horn',horn,'D4:4 D4:2 F4:2 Eb4:4 D4:4 D4:4 F4:4 D4:4 E4:2 C#4:2 F4:4 F4:4 F4:4 E4:4 D4:4 D4:4 C#4:4 D4:3 r:1',8,.4,p=.35)
    return [L.mix({'harp':(-4,-4),'pad':(-6,-2),'bass':(-7,-8),'bell':(-7,-1),'far':(-13,0),'lead':(0,-4),'drum':(-6,-3),'choir':(-7,-2),'horn':(-7,-3)},hall(3.2,4600))]
def glass():
    cs='Em A Em A C G D Bs Em A G D C Am Bm Em C D Em G C D Am B7 Em A C G Am C B7 Em'.split(); L=Loop(188,32,6); arp(L,'glass',glassy,cs,'024354',1,'E4',.42,.15); arp(L,'harp',harp,cs,'0-2-3-',1,'E3',.5,-.3); pad(L,'pad',strings,cs,'G3','G4',.4,top=3,bright=1700); low(L,'bass',harp,cs,'E2','R-----',1,.6)
    L.line('far',flute,'r:6 '*8+'E5:6 C#5:6 D5:6 F#5:3 A4:3 G4:6 E5:6 D5:6 B4:6 '+'r:6 '*8+'B4:6 C#5:6 E5:6 D5:6 C5:6 E5:6 D#5:6 E5:5 r:1',0,.34,p=.25)
    L.line('lead',flute,'B4:3 E5:2 F#5:1 E5:3 C#5:3 B4:3 G5:2 F#5:1 E5:4 C#5:2 E5:3 G5:3 D5:3 B4:3 F#5:3 E5:1 D5:2 E5:3 F#5:3 E5:3 B4:2 E5:1 C#5:3 E5:3 D5:2 G5:1 B5:3 A5:4 F#5:2 G5:3 E5:3 C5:2 E5:1 A5:3 F#5:3 D5:3 E5:6 G5:4 E5:2 F#5:2 A5:1 D5:3 G5:3 B5:3 D5:6 E5:2 G5:1 C6:3 B5:1 A5:2 F#5:3 E5:3 C5:3 D#5:3 F#5:2 A5:1 G5:3 E5:2 F#5:1 E5:3 C#5:3 G5:3 E5:2 D5:1 D5:3 B4:3 C5:2 E5:1 A5:3 G5:2 E5:1 C5:3 D#5:3 B4:3 E5:5 r:1',0,.72,p=.1)
    for b in range(0,32,2): L.put('drum',drum('low',.7 if b<16 else .95),b,0); L.put('drum',drum('frame',.5),b+1,3)
    pad(L,'choir',voices,cs,'E3','E4',.6,range(16,32),top=3)
    L.line('mid',cello,'G3:6 A3:6 B3:6 A3:6 C4:6 B3:6 A3:6 F#3:6 G3:6 E4:6 D4:6 A3:6 G3:6 C4:6 B3:6 G3:6 E4:6 D4:6 B3:6 D4:6 C4:6 A3:6 C4:6 B3:6 B3:6 C#4:6 C4:6 B3:6 A3:6 C4:6 B3:6 G3:5 r:1',0,.46,p=-.3)
    return [L.mix({'glass':(-5,-3),'harp':(-5,-5),'pad':(-6,-2),'bass':(-7,-10),'far':(-13,-1),'lead':(0,-3),'mid':(-4,-4),'drum':(-7,-3),'choir':(-7,-2)},hall(2.6,6500))]
def station():
    cs='Cm9 AbM7 Fm9 G7 Cm9 EbM7 AbM7 G7 Fm9 Bb7 EbM7 AbM7 DbM7 Fm9 Do7 G7 Cm9 AbM7 Fm9 G7 AbM7 Bb7 G7 Cm9'.split(); L=Loop(96,24); arp(L,'piano',felt,cs,'0-23-4-3',.5,'G2',.4,-.2,d=1.3); pad(L,'pad',strings,cs,'G3','G4',.42,top=4,bright=1250); low(L,'bass',bass,cs,'C2','R-----5-',.5,.42)
    al=range(24); L.hit('rail','clack','x.o.....x.o.....',al,.4,-.3,.25); L.hit('rail','tick','..o...o...o...o.',al,.3,.35,.25); L.hit('steam','hiss','..............x.',range(3,24,4),.5,.5,.25)
    L.line('far',glassy,'r:3 G5:1 r:4 r:3 C6:1 r:4 r:3 D5:.5 Eb5:.5 r:4 r:3 Eb6:1 r:4 '*3,0,.3,p=.35)
    t='G4:1.5 C5:.5 Eb5:2 D5:.5 C5:.5 G4:3 Ab4:1.5 C5:.5 F5:2 D5:2 B4:2 C5:1.5 D5:.5 Eb5:1 G5:1 F5:.5 Eb5:.5 Bb4:3 C5:1.5 Eb5:.5 Ab5:2 G5:2 F5:1 D5:1 Ab5:2 G5:1 F5:1 F5:1.5 D5:.5 Bb4:2 G5:2 F5:1 Eb5:1 Eb5:1.5 C5:.5 Ab4:2 F5:2 Eb5:1 Db5:1 C5:2 Ab4:2 D5:1 F5:1 Ab5:2 G5:3 r:1 Eb5:1.5 D5:.5 C5:1 G4:1 Ab4:1 C5:1 Eb5:2 F5:1.5 Eb5:.5 C5:2 D5:2 B4:2 C5:1.5 Bb4:.5 Ab4:2 D5:1.5 C5:.5 Bb4:2 B4:2 D5:2 C5:3 r:1'
    L.line('lead',cello,t,0,.75,tr=-12,p=-.15); L.line('horn',horn,t,0,.45,tr=-12,p=.3); pad(L,'choir',voices,cs,'C3','C4',.6,range(8,24),top=3,vow='o')
    L.hit('drum','low','X...............',range(0,24,2),.9,0,.25); L.hit('drum','taiko','..........x.x...',range(1,24,2),.6,0,.25)
    return [L.mix({'piano':(-3,-5),'pad':(-6,-2),'bass':(-7,-14),'rail':(-13,-6),'steam':(-20,-3),'far':(-14,0),'lead':(0,-4),'horn':(-6,-3),'choir':(-7,-2),'drum':(-6,-4)},hall(2.9,4600))]
sys.modules.setdefault('pieces',sys.modules[__name__])
from fights import belfry2,glass2,station2,bell,bloom,wyrm,wyrm2
ALL={'title':title,'belfry':belfry,'glass':glass,'station':station,'belfry2':belfry2,'glass2':glass2,'station2':station2,'bell':bell,'bloom':bloom,'wyrm':wyrm,'wyrm2':wyrm2}
LUFS={'title':(-18,),'belfry':(-21,),'glass':(-21,),'station':(-21,),'belfry2':(-16.5,-19),'glass2':(-16.5,-19),'station2':(-16.5,-19),'bell':(-15,-17.5),'bloom':(-15,-17.5),'wyrm':(-14.5,),'wyrm2':(-13,)}
FIGHT=('belfry2','glass2','station2','bell','bloom','wyrm','wyrm2')
PAD=int(.25*SR)
if __name__=='__main__':
    OUT.mkdir(exist_ok=True,parents=True)
    for n in sys.argv[1:] or ALL:
        ls=[master(tone(x),l,c=.96) if n in FIGHT else master(x,l,c=.96) for x,l in zip(ALL[n](),LUFS[n])]; s=sum(ls); print(n,f'{len(s)/SR:.3f}s',[round(loud(x),1) for x in ls],'together',round(loud(s),1),'peak',round(float(abs(s).max()),2),flush=True)
        for i,x in enumerate(ls):
            # a quarter second of the loop on both ends, so the decoder's own padding never lands on the seam
            y=np.concatenate([x[-PAD:],x,x[:PAD]]); f=f'/tmp/{n}-{i+1}.wav'; sf.write(f,y,SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-c:a','libmp3lame','-b:a','96k',str(OUT/f'{n}-{i+1}.mp3')],check=True)
