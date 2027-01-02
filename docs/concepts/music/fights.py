"""The fights. belfry2: a storm in triplets, cellos and a low choir. glass2: a racing breakbeat under a violin. station2: an engine, four to the floor, steam and brass.
The bosses go a step further. What makes them a fight: a kit with a backbeat, guitars and a bass that push, a part that changes every eight bars, and little hall on anything low.
bell: an organ and his own bells over a march that keeps falling forward. bloom: a waltz gone vicious, violin and clapping hands. wyrm: wheels at a gallop. wyrm2: in the air, faster, a new key, everything at once"""
from band import *
import pieces as P
def power(L,cs,lo,grid,step,v=.8,bars=None,part='gtr'):
    """x palm muted, X accented, O left to ring until the next sign, digits as in low()"""
    for b,c in enumerate(cs):
        if bars is not None and b not in bars: continue
        r=P.root(c,lo); i=0
        while i<len(grid):
            k=grid[i]; j=i+1
            if k in 'xX': L.put(part,gtr(r,round(v*(1 if k=='X' else .78),2),round(step*L.b*.9,3),1),b,i*step,1,0,.002)
            elif k!='.':
                while j<len(grid) and grid[j]=='-': j+=1
                L.put(part,gtr(r,v,round((j-i)*step*L.b*.96,3)),b,i*step,1.15,0,.002)
            i=j
def kit(L,bars,kick='',sn='',hat='',ride='',v=.9,step=.25):
    bars=list(bars)
    for part,k,g,vv in(('kick','kick',kick,v),('sn','sn',sn,v),('cym','hat',hat,.6),('cym','ride',ride,.6)):
        if g: L.hit(part,k,g,bars,vv,.25 if part=='cym' else 0,step)
def fill(L,b,pat='S.SST.TTt.ttSSSS',step=.25):
    for i,c in enumerate(pat):
        if c!='.': L.put('fill',drum({'S':'sn','T':'tom','t':'tomlo','K':'kick'}[c],round(.62+.3*i/len(pat),2)),b,i*step,1,{'T':-.35,'t':.35}.get(c,0),.002)
def crash(L,bars,v=.8):
    for b in bars: L.put('air',drum('crash',v),b,0,1,.25*(-1 if b%4 else 1)); L.put('air',drum('low',.8),b,0,.9)
def rise(L,bars,v=.8):
    for b in bars: L.put('air',drum('swell',v),b,L.beats-2.2/L.b,1,-.2)
def stabs(L,part,ins,cs,lo,hi,at,d,v,bars,**kw):
    for b in bars:
        for x in at:
            t=P.tones(cs[b],lo,hi)
            for i,m in enumerate(t): L.put(part,ins(m,v,d,**kw),b,x,1,(i/(len(t)-1 or 1)-.5)*.8,.003)
def belfry2():
    cs='Gm Gm Eb F Gm Bb Cm D Gm Gm Eb F Cm Eb D D7 Bb F Gm Eb Cm Gm D D7 Eb F Gm Gm Eb Cm D D7 Gm Gm Ab Ab Gm Gm D D7 Cm Ab Eb D Gm Eb D D7'.split(); L=Loop(432,48,6); A,B,C=range(0,16),range(16,32),range(32,48); al=range(48)
    t='D4:3 G4:3 Bb4:4 A4:1 G4:1 G4:3 Bb4:3 A4:4 G4:1 F4:1 D4:3 G4:3 D5:4 C5:1 Bb4:1 C5:3 Eb5:3 D5:5 r:1 D5:3 Bb4:3 G4:2 A4:1 Bb4:3 Bb4:3 G4:3 C5:4 Bb4:1 A4:1 G4:3 C5:3 Eb5:4 D5:1 C5:1 D5:3 A4:3 F#4:3 A4:2 C5:1 '
    t+='D5:4 F5:2 C5:3 A4:3 Bb4:4 D5:2 G4:3 Bb4:3 C5:3 Eb5:2 D5:1 D5:3 Bb4:3 A4:4 F#4:2 D5:5 r:1 Eb5:4 G5:2 F5:3 C5:3 D5:3 G5:3 Bb5:4 A5:1 G5:1 G5:3 Eb5:3 C5:3 Eb5:3 D5:3 F#5:3 A5:5 r:1 '
    t+='G4:2 D4:1 G4:2 Bb4:1 D5:3 Bb4:2 A4:1 Ab4:2 Eb4:1 Ab4:2 C5:1 Eb5:3 C5:2 Bb4:1 G4:2 D4:1 G4:2 Bb4:1 D5:3 G5:3 F#5:3 D5:3 C5:2 A4:1 F#4:3 G5:4 Eb5:2 Eb5:3 C5:3 Bb4:3 G4:3 A4:3 F#4:3 D5:3 G5:3 Bb5:4 G5:2 A5:3 F#5:3 D5:5 r:1'
    L.line('lead',cello,t,0,1.,p=-.15); L.line('lead',horn,t,0,.85,tr=-12,p=.15); P.pad(L,'choir',voices,cs,'G3','G4',.8,top=3,vow='o'); P.chug(L,'chug',cs,'021021',1,'G3',.85); P.chug(L,'chug',cs,'012210',1,'G4',.6,C)
    power(L,cs,'G2','O--X.x',1,.9,A); power(L,cs,'G2','XxxXxx',1,.85,B); power(L,cs,'G2','O-xO-x',1,.95,C); P.low(L,'low',grit,cs,'G1','R.RR.R',1,.9,[*A,*C]); P.low(L,'low',grit,cs,'G1','RRRRRR',1,.85,B)
    kit(L,A,'X....x','...X..','x.xx.x',step=1); kit(L,B,'X.xx.x','...X..','x.xx.x',step=1); kit(L,C,'X.x..x','...X.o',ride='x.xx.x',step=1); L.hit('tom','taiko','X.xX.x',al,.85,.2,1); L.hit('tom','tomlo','x..xxx',range(1,48,2),.8,-.3,1)
    for b in(15,31,47): fill(L,b,'SSTTtt',1)
    for b in(7,23,39): fill(L,b,'...TtS',1)
    crash(L,(0,16,32)); crash(L,(8,24,40),.6)
    for b in(15,31,47): L.put('air',drum('swell',.8),b-2,2,1,-.2)
    for b in range(0,48,4): L.put('bell',toll(55 if b%8 else 43,.9,1),b,0,1,-.2)
    du=L.pump(); a=L.mix({'lead':(2,-6),'choir':(-5,-3),'chug':(-5,-8),'gtr':(-4,-22),'low':(-4,-30),'kick':(0,-24),'sn':(-1,-10),'cym':(-17,-16),'tom':(-4,-10),'fill':(-9,-10),'air':(-11,-7),'bell':(-9,-4)},hall(2.5,4700),du)
    L=Loop(432,48,6); stabs(L,'shout',voices,cs,'D4','G5',(0,3),.2,1.,al,a=.025,r=.14); stabs(L,'brass',blast,cs,'G1','D2',(0,),1.2,1.,range(0,48,2)); P.arp(L,'run',stac,cs,'024354',1,'G4',.9,.3); L.hit('dbl','kick','xxxxxx',al,.75,0,1); L.hit('tom','tom','..xX.x',al,.8,.3,1); P.pad(L,'top',strings,cs,'G5','G6',.8,top=2,bright=3800,a=.06)
    return [a,L.mix({'shout':(0,-5),'brass':(-2,-8),'run':(-4,-8),'dbl':(-4,-24),'tom':(-4,-11),'top':(-6,-4)},hall(2.5,5000),du)]
def glass2():
    cs='Bm G D A Bm G Em F# Bm D G A Em Bm F# F#7 G A Bm Bm G A D F# Em G Bm A G Em F# F#7'.split(); L=Loop(174,32); A,B,C,D=range(0,8),range(8,16),range(16,24),range(24,32); al=range(32)
    t='F#4:.5 B4:.5 D5:2 C#5:.5 B4:.5 D5:1.5 B4:.5 G4:2 A4:.5 D5:.5 F#5:2 E5:.5 D5:.5 E5:2 C#5:2 D5:.5 F#5:.5 B5:2 A5:.5 F#5:.5 G5:1.5 D5:.5 B4:2 G5:1 E5:1 B4:2 C#5:2 A#4:2 '
    t+='F#5:1.5 D5:.5 B4:2 A5:1.5 F#5:.5 D5:2 B5:2 G5:1 D5:1 E5:1 C#5:1 A5:2 G5:1 B5:2 G5:1 F#5:2 D5:1 B4:1 C#5:1 F#5:2 A#4:1 E5:2 C#5:1 r:1 '
    t+='B5:3 G5:1 A5:2 E5:2 F#5:1 B5:2 D6:1 B5:2 F#5:2 D6:3 B5:1 C#6:2 A5:2 A5:1 D6:2 F#5:1 A#5:2 C#6:2 '
    t+='B5:1 G5:.5 B5:.5 E5:2 D5:1 G5:.5 B5:.5 D6:2 B5:1 F#5:.5 B5:.5 D5:2 C#5:1 E5:.5 A5:.5 C#6:2 B5:1.5 A5:.5 G5:2 E5:1 G5:1 B5:2 A#5:2 F#5:2 C#5:2 E5:1 r:1'
    L.line('lead',violin,t,0,1.,p=.1); L.line('lead2',glassy,t,0,.8,p=-.25); P.pad(L,'pad',strings,cs,'B3','B4',.7,top=3,bright=2400,a=.08); P.arp(L,'harp',harp,cs,'0213243542312010',.25,'B3',.8,-.35); P.chug(L,'chug',cs,'0.01.010.01.0120',.25,'B3',.8)
    power(L,cs,'B1','O-----x.O-x.xxx.',.25,.85,[*A,*C]); power(L,cs,'B1','X.xxX.xxX.xxX.xx',.25,.85,[*B,*D]); P.low(L,'low',grit,cs,'B1','R-----R-..R-R-5-',.25,.95,[*A,*C]); P.low(L,'low',grit,cs,'B1','R.RRR.RRR.RRR.55',.25,.9,[*B,*D])
    # the broken beat
    kit(L,A,'X.x.......XX....','....X..o.o..X..o','x.x.x.x.x.x.x.x.'); kit(L,B,'X.x...x...XX..x.','....X..o.o..X.oo','xoxoxoxoxoxoxoxo'); kit(L,C,'X.x.......XX....','....X..o.o....X.',ride='x.x.x.x.x.x.x.x.'); kit(L,D,'X.x..xx...XX.xx.','....X..o.X..X.oX','xoxoxoxoxoxoxoxo'); L.hit('clap','rim','x..x..x...x.x...',al,.6,.4,.25); L.hit('clap','frame','x.....x...x.....',al,.8,-.3,.25)
    for b in(7,15,23,31): fill(L,b,'..S.S.SSTTTTttSS')
    crash(L,(0,8,16,24)); crash(L,(4,12,20,28),.5); rise(L,(7,15,23,31))
    du=L.pump(); a=L.mix({'lead':(3,-7),'lead2':(-7,-4),'pad':(-7,-4),'harp':(-5,-8),'chug':(-7,-9),'gtr':(-5,-22),'low':(-3,-30),'kick':(0,-24),'sn':(0,-10),'cym':(-16,-16),'clap':(-9,-9),'fill':(-10,-10),'air':(-11,-7)},hall(2.,6200),du)
    L=Loop(174,32); P.pad(L,'choir',voices,cs,'B3','F#5',.9,top=4); stabs(L,'shout',voices,cs,'F#4','B5',(0,1.5,2.5),.18,1.,al,a=.025,r=.14); stabs(L,'brass',blast,cs,'B1','F#2',(0,),1.1,1.,al); P.arp(L,'run',stac,cs,'0123454321234543',.25,'B4',.85,.3); L.hit('dbl','kick','xx.xxx.xxx.xxx.x',al,.75,0,.25); L.hit('tom','tomlo','X..X..X...X.X...',al,.8,-.3,.25)
    return [a,L.mix({'choir':(-2,-3),'shout':(-2,-5),'brass':(-3,-8),'run':(-5,-8),'dbl':(-4,-24),'tom':(-4,-11)},hall(2.3,5800),du)]
def station2():
    cs='F#m F#m D E F#m A Bm C# F#m D Bm C# D E C# C#7 Bm D A E Bm D C# C#7 F#m F#m G G F#m D C# C#7'.split(); L=Loop(140,32); A,B,C,D=range(0,8),range(8,16),range(16,24),range(24,32); al=range(32)
    t='C#4:1.5 F#4:.5 A4:2 G#4:.5 A4:.5 F#4:1 C#4:2 F#4:1.5 A4:.5 D5:2 B4:2 G#4:2 A4:1.5 C#5:.5 F#5:2 E5:2 C#5:2 D5:1 C#5:1 B4:2 G#4:2 F4:2 C#5:3 A4:1 D5:2 F#5:2 F#5:1.5 D5:.5 B4:2 C#5:2 G#4:2 A4:1 D5:1 F#5:2 G#5:2 E5:2 F5:3 C#5:1 B4:2 G#4:1 r:1 '
    t+='D5:1.5 F#5:.5 B5:2 A5:2 F#5:2 E5:1.5 A5:.5 C#6:2 B5:2 G#5:2 F#5:2 D5:2 A5:1 F#5:1 D5:2 F5:2 G#5:2 C#5:2 B4:1 r:1 F#4:.5 F#4:.5 A4:1 C#5:2 A4:.5 C#5:.5 F#5:3 G4:.5 G4:.5 B4:1 D5:2 B4:.5 D5:.5 G5:3 F#5:2 C#5:2 D5:2 A4:2 G#4:2 C#5:2 F5:2 B4:1 r:1'
    L.line('lead',horn,t,0,1.,p=.1); L.line('lead',blast,t,0,.6,tr=-12,p=-.1); P.pad(L,'pad',strings,cs,'F#3','F#4',.7,top=3,bright=2400,a=.08); P.chug(L,'chug',cs,'0120210201202102',.25,'F#3',.9)
    # pistons: the bass answers the drum, always between two blows
    P.low(L,'low',grit,cs,'F#1','..RR..RR..RR..R8',.25,1.,[*A,*C]); P.low(L,'low',grit,cs,'F#1','R.RRR.RRR.RRR.R8',.25,.95,[*B,*D]); power(L,cs,'F#2','X..X..X.X..X..X.',.25,.9,A); power(L,cs,'F#2','O-..O-..O-..O-xx',.25,.9,B); power(L,cs,'F#2','O-----x.O-----xx',.25,.95,C); power(L,cs,'F#2','XxxXxxXxXxxXxxXx',.25,.95,D)
    kit(L,A,'X...X...X...X.x.','....X.......X...','..x...x...x...x.'); kit(L,B,'X...X...X...X.xx','....X.......X..o','x.xxx.xxx.xxx.xx'); kit(L,C,'X...X...X...X...','....X.......X...',ride='x.x.x.x.x.x.x.x.'); kit(L,D,'X.x.X.x.X.x.X.xx','....X..o....X.oX','x.xxx.xxx.xxx.xx')
    L.hit('rail','clack','X.x...x.X.x...x.',al,.9,-.3,.25); L.hit('rail','clack','....x.......x.x.',al,.6,.4,.25); L.hit('steam','hiss','..X...X...X...X.',al,.7,.45,.25); stabs(L,'brass',blast,cs,'F#1','C#2',(0,1.5),.45,1.,[*A,*B,*D]); stabs(L,'brass',blast,cs,'F#1','C#2',(0,),1.6,1.,C)
    for b in(7,15,23,31): fill(L,b)
    for b in(3,11,19,27): fill(L,b,'............SSTt')
    crash(L,(0,8,16,24)); crash(L,(4,12,20,28),.5); rise(L,(7,15,23,31))
    du=L.pump(); a=L.mix({'lead':(2,-7),'pad':(-9,-4),'chug':(-6,-9),'low':(-2,-30),'gtr':(-4,-22),'kick':(1,-24),'sn':(-1,-11),'cym':(-16,-16),'rail':(-7,-12),'steam':(-17,-8),'brass':(-5,-9),'fill':(-10,-10),'air':(-11,-7)},hall(1.9,5200),du)
    L=Loop(140,32); P.pad(L,'choir',voices,cs,'F#3','C#5',.9,top=4); stabs(L,'shout',voices,cs,'C#4','F#5',(0,1.5,3),.18,1.,al,a=.025,r=.14); P.arp(L,'run',stac,cs,'0213243546354231',.25,'F#4',.85,.3); L.hit('dbl','kick','..xx..xx..xx..xx',al,.8,0,.25); L.hit('tom','tomlo','X..X..X.X..X..XX',al,.85,-.3,.25); L.hit('tom','taiko','X...X...X...X...',al,.9,.2,.25); L.line('top',strings,t,0,.9,bright=4200,a=.05)
    return [a,L.mix({'choir':(-3,-3),'shout':(-2,-5),'run':(-5,-8),'dbl':(-5,-24),'tom':(-3,-11),'top':(-3,-5)},hall(2.2,5200),du)]
def bell():
    cs='Dm Dm Bb C Dm Dm Gm A Dm F Bb C Gm Eb A A7 Bb C Dm Dm Bb C F A Gm Bb Eb Eb Gm Bb A A7'.split(); L=Loop(160,32); A,B,C,D=range(0,8),range(8,16),range(16,24),range(24,32)
    t='D4:1 A4:2 G4:.5 F4:.5 F4:1.5 E4:.5 D4:2 Bb3:1 F4:2 E4:.5 D4:.5 E4:2 C4:2 D4:1 A4:2 Bb4:.5 A4:.5 F4:1.5 G4:.5 A4:2 Bb4:1 A4:1 G4:2 E4:2 C#4:1 A3:1 D5:2 A4:1 F4:1 C5:2 A4:2 Bb4:1 A4:.5 G4:.5 F4:2 G4:3 E4:1 D4:1 G4:1 Bb4:2 Bb4:1.5 G4:.5 Eb4:2 C#4:1 E4:1 A4:2 G4:2 E4:2 F4:2 D4:1 F4:1 G4:2 E4:1 G4:1 A4:3 F4:1 D4:4 F4:1 Bb4:1 D5:2 C5:1.5 Bb4:.5 G4:2 A4:2 C5:2 C#5:2 A4:2 D5:1 Bb4:1 G4:2 D5:2 Bb4:2 Eb5:1 D5:.5 Bb4:.5 G4:2 Bb4:2 G4:2 Bb4:1 A4:1 G4:2 F4:1 G4:.5 F4:.5 D4:2 E4:2 A4:2 C#5:2 E5:1 r:1'
    L.line('lead',horn,t,0,.9); L.line('lead',organ,t,0,.75); P.arp(L,'organ',organ,cs,'0213243543524321',.25,'D4',.5,.2,d=.11)
    power(L,cs,'D2','O--xxxO--xxxX.xx',.25,.85,A); power(L,cs,'D2','XxxxXxxxXxxxXxxx',.25,.8,B); power(L,cs,'D2','O-----xxO-----xx',.25,.85,C); power(L,cs,'D2','XxxXxxXxxXxxXxXx',.25,.9,D)
    P.low(L,'low',grit,cs,'D1','R--RRRR--RRRR.RR',.25,.85,A); P.low(L,'low',grit,cs,'D1','RRRRRRRRRRRRRR55',.25,.8,[*B,*D]); P.low(L,'low',grit,cs,'D1','R-R-R-RRR-R-R-88',.25,.85,C)
    kit(L,A,'X..xx.X..x..X...','........X.....o.','x.x.x.x.x.x.x.x.'); kit(L,B,'X..x..X.X..x..x.','....X.......X..o','x.xxx.xxx.xxx.xx'); kit(L,C,'X.....x.X.x.....','....X.......X...',ride='x.o.x.o.x.o.x.o.'); kit(L,D,'XxX.xxX.XxX.xxXx','....X.......X.oo','x.x.x.x.x.x.x.x.')
    for b in(7,15,23,31): fill(L,b)
    crash(L,(0,8,16,24)); crash(L,(4,12,20,28),.5); rise(L,(7,15,31))
    for b in range(0,32,2): L.put('bell',toll(50,.95,1),b,0,1,-.15); L.put('bell',toll(57 if b%4 else 45,.55,1),b+1,0,1,.2)
    stabs(L,'hey',voices,cs,'D4','F5',(0,3),.18,.9,[*B,*D],a=.025,r=.14); stabs(L,'blast',blast,cs,'D2','A2',(0,),1.3,.95,(0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30)); L.hit('tom','tomlo','......X.......XX',[*A,*C],.8,-.3,.25)
    du=L.pump(); a=L.mix({'hey':(-5,-6),'blast':(-5,-9),'tom':(-8,-12),'lead':(3,-7),'organ':(-4.5,-7),'gtr':(-2.5,-22),'low':(-4,-30),'kick':(0,-24),'sn':(-1,-11),'cym':(-15,-16),'fill':(-10,-10),'air':(-10,-7),'bell':(-9,-5)},hall(2.3,4800),du)
    L=Loop(160,32); P.pad(L,'choir',voices,cs,'A3','D5',.7,top=4); stabs(L,'shout',voices,cs,'D4','F5',(0,1.5,3),.22,.9,[*A,*D],a=.025,r=.14); P.arp(L,'run',stac,cs,'0123432101234543',.25,'D4',.7,.3); stabs(L,'brass',blast,cs,'D2','A2',(0,),1.6,.9,range(0,32,2))
    L.hit('dbl','kick','xxxxxxxxxxxxxxxx',[*B,*D],.7,0,.25); L.hit('dbl','kick','x.xxx.xxx.xxx.xx',[*A,*C],.7,0,.25); L.hit('tom','tomlo','X..X..X.X..X..XX',range(32),.7,-.3,.25); L.hit('tom','tom','..x..x...x..x...',range(32),.6,.3,.25)
    L.line('top',strings,'A5:4 F5:4 D5:4 E5:4 A5:4 D6:4 Bb5:4 C#6:4 D6:4 C6:4 Bb5:4 G5:4 G5:4 Bb5:4 A5:4 E5:4 F5:4 G5:4 A5:4 F5:4 D6:4 C6:4 A5:4 A5:4 Bb5:4 D6:4 Eb6:4 G5:4 D6:4 Bb5:4 A5:4 E6:4',0,.7,bright=3600,a=.08)
    return [a,L.mix({'choir':(-2,-4),'shout':(-3,-5),'run':(-4,-9),'brass':(-4,-8),'dbl':(-3,-24),'tom':(-4,-12),'top':(-4,-5)},hall(2.6,5200),du)]
def strum(L,part,cs,at,v,bars,lo='E3'):
    """a hand across the strings, down then up"""
    for b in bars:
        t=P.tones(cs[b],lo,mid(lo)+22)
        for n,x in enumerate(at):
            for i,m in enumerate(t if n%2==0 else t[::-1][:4]): L.put(part,harp(m,round(v*(1 if n==0 else .75),2),.16),b,x+i*.012/L.b,1,-.3,.001)
def bloom():
    g='Em C Am F Em G Am B C G Am Em F C B B7 Em C Am F G Em F B7'.split(); cs=[c for c in g for _ in(0,1)]; L=Loop(208,48,3); al=range(48); A,B,C=range(0,16),range(16,32),range(32,48)
    t='E5:1 G5:.5 F#5:.5 G5:1 B5:3 C6:1 B5:.5 A5:.5 B5:1 G5:3 A5:1 B5:.5 A5:.5 E5:1 C5:3 F5:1 G5:.5 F5:.5 A5:1 C6:3 B5:1 C6:.5 B5:.5 A5:1 G5:3 D5:1 G5:.5 A5:.5 G5:1 B5:3 C6:1 B5:.5 C6:.5 B5:1 A5:3 F#5:1 G5:.5 F#5:.5 D#5:1 D#5:3 '
    t+='G5:1 E5:.5 G5:.5 E5:1 C6:2 G5:1 D5:1 G5:.5 B5:.5 B4:1 D5:3 C5:1 E5:.5 C5:.5 E5:1 A5:3 G5:1 B5:.5 G5:.5 E5:1 E5:3 A5:1 C6:.5 A5:.5 F5:1 F5:3 E5:1 G5:.5 E5:.5 G5:1 C6:3 B5:1 A5:.5 B5:.5 F#5:1 F#5:3 D#5:1 F#5:.5 A5:.5 D#5:1 B5:3 '
    t+='E6:2 D6:.5 B5:.5 B5:3 C6:2 D6:.5 C6:.5 E6:3 C6:2 B5:.5 A5:.5 A5:3 C6:1 A5:.5 C6:.5 F5:1 A5:3 B5:1 D6:.5 B5:.5 G5:1 D6:3 B5:1 G5:.5 B5:.5 E5:1 G5:3 F5:1 A5:.5 C6:.5 F6:1 C6:3 D#6:1 B5:.5 A5:.5 F#5:1 D#5:3'
    L.line('lead',violin,t,0,.9,p=.1)
    strum(L,'strum',cs,(0,1,1.5,2),.7,al); P.chug(L,'chug',cs,'012121',.5,'E3',.75); power(L,cs,'E2','O-xxxx',.5,.8,A); power(L,cs,'E2','XxxXxx',.5,.8,B); power(L,cs,'E2','O-xO-x',.5,.9,C)
    P.low(L,'low',grit,cs,'E1','R-RR.5',.5,.85); kit(L,A,'X....x','..X.x.','x.x.x.',step=.5); kit(L,B,'X..X.x','..X..o','xoxoxo',step=.5); kit(L,C,'X.xX.x','..X.X.',ride='x.x.x.',step=.5)
    L.hit('clap','clap','..X.Xx',al,.9,-.35,.5); L.hit('clap','clap','x..x..',al,.6,.4,.5); L.hit('clap','rim','xoxxox',al,.5,.5,.5)
    for b in(15,31,47): fill(L,b,'SSTTtt',.5)
    for b in(7,23,39): fill(L,b,'..TtSS',.5)
    crash(L,(0,16,32)); crash(L,(8,24,40),.5); rise(L,(15,31,47))
    stabs(L,'hey',voices,cs,'E4','G5',(0,),.18,.9,[*B,*C],a=.025,r=.14); stabs(L,'blast',blast,cs,'E2','B2',(0,),.8,.95,range(0,48,2)); L.hit('tom','tomlo','X..X..',[*B,*C],.8,-.3,.5)
    du=L.pump(); a=L.mix({'hey':(-6,-6),'blast':(-6,-9),'tom':(-7,-12),'lead':(3,-7),'strum':(-3,-10),'chug':(-6,-9),'gtr':(-5,-22),'low':(-4.5,-30),'kick':(0,-24),'sn':(-1,-11),'cym':(-16,-16),'clap':(-9,-9),'fill':(-11,-10),'air':(-11,-7)},hall(1.9,6200),du)
    L=Loop(208,48,3); P.pad(L,'choir',voices,cs,'B3','E5',.7,top=4); stabs(L,'shout',voices,cs,'E4','G5',(0,1.5),.2,.9,range(0,48,2),a=.025,r=.14)
    L.line('horn',horn,'E4:6 G4:6 E4:6 F4:6 G4:3 E4:3 D4:6 E4:6 F#4:3 D#4:3 G4:6 B4:6 A4:6 G4:6 F4:6 E4:6 D#4:6 F#4:6 B4:6 G4:6 A4:6 F4:6 D4:6 E4:6 F4:6 D#4:6',0,.92,p=-.1); P.arp(L,'run',stac,cs,'012345432101',.25,'E4',.7,.35)
    L.hit('dbl','kick','xxxxxx',al,.75,0,.5); L.hit('dbl','kick','........xxxx',range(3,48,4),.7,0,.25); L.hit('tom','tomlo','X..X.X',al,.75,-.3,.5); stabs(L,'brass',blast,cs,'E2','B2',(0,),.9,.9,range(0,48,4))
    return [a,L.mix({'choir':(-2,-4),'shout':(-5,-5),'horn':(-1,-6),'run':(-5,-9),'dbl':(-3,-24),'tom':(-4,-12),'brass':(-5,-8)},hall(2.4,5800),du)]
W1='C4:1.5 G4:.5 Eb5:2 D5:1 C5:1 G4:2 C5:1.5 Ab4:.5 Eb5:2 C5:3 Bb4:1 Ab4:1.5 C5:.5 F5:2 Eb5:1 C5:1 Ab4:2 B4:2 D5:2 G4:4 Eb5:2 D5:1 C5:1 Bb4:1.5 Eb5:.5 G5:2 Eb5:2 C5:2 F5:1 Eb5:1 Db5:2 C5:1.5 F5:.5 Ab5:2 Eb5:2 C5:1 Eb5:1 D5:3 B4:1 G4:2 r:2 C5:2 Eb5:2 D5:1.5 F5:.5 Bb4:2 Eb5:1 D5:1 C5:2 G4:4 Ab4:1 C5:1 Eb5:2 F5:2 D5:2 G5:3 Eb5:1 D5:2 B4:2 F5:1.5 Eb5:.5 C5:2 Ab4:1 Db5:1 F5:2 Eb5:2 C5:2 Bb4:2 G4:2 F5:1 Eb5:.5 Db5:.5 Ab4:2 Db5:4 B4:1 D5:1 G5:2 G5:2 r:2'
def wyrm():
    cs='Cm Cm Ab Ab Fm Fm G G7 Cm Eb Ab Db Fm Ab G G7 Ab Bb Cm Cm Ab Bb Eb G Fm Db Ab Eb Db Db G G7'.split(); L=Loop(166,32); al=range(32); A,B,C,D=range(0,8),range(8,16),range(16,24),range(24,32)
    L.line('lead',horn,W1,0,.95,p=.1); L.line('lead',horn,W1,0,.85,tr=-12,p=-.3); P.pad(L,'pad',strings,cs,'G3','G4',.6,top=3,bright=2200,a=.08); P.chug(L,'chug',cs,'0.010.020.010.21',.25,'C4',.75)
    # the gallop is the wheels: long, short short
    power(L,cs,'C2','X.xxX.xxX.xxX.xx',.25,.9,[*A,*B]); power(L,cs,'C2','O---X.xxO---X.xx',.25,.9,C); power(L,cs,'C2','X.xxX.xxO-O-X.xx',.25,.95,D)
    P.low(L,'low',grit,cs,'C1','R.RRR.RRR.RRR.55',.25,.9); kit(L,A,'X..xX..xX..xX..x','....X.......X...','x.xxx.xxx.xxx.xx'); kit(L,B,'X.xxX.xxX.xxX.xx','....X.......X..o','x.x.x.x.x.x.x.x.'); kit(L,C,'X...x.xxX...x.xx','....X.......X...',ride='x.x.x.x.x.x.x.x.'); kit(L,D,'X.xxX.xxX.xxX.xx','....X..o....X.oX','x.x.x.x.x.x.x.x.')
    L.hit('rail','clack','X.xxX.xxX.xxX.xx',al,.9,-.25,.25); L.hit('rail','hiss','..X...X...X...X.',al,.5,.45,.25)
    for b in(7,15,23,31): fill(L,b)
    for b in(3,11,19,27): fill(L,b,'............SSTt')
    crash(L,(0,8,16,24)); crash(L,(4,12,20,28),.5); rise(L,(7,15,23,31)); stabs(L,'brass',blast,cs,'C2','G2',(0,),1.3,.9,(0,2,4,6,16,18,20,22,24,26,28,30)); stabs(L,'whis',horn,cs,'C5','C6',(0,.75),.3,.8,(1,5,9,13,17,21,25,29))
    stabs(L,'hey',voices,cs,'C4','Eb5',(0,1.5,3),.18,1.,[*B,*D],a=.025,r=.14); P.pad(L,'choir',voices,cs,'C4','Ab5',.7,[*C,*D],top=4); L.hit('tom','tomlo','X..X..X.X..X..XX',[*C,*D],.8,-.3,.25)
    du=L.pump(); return [L.mix({'hey':(-6,-6),'choir':(-6,-4),'tom':(-6,-12),'lead':(1.5,-7),'pad':(-10,-5),'chug':(-7,-9),'gtr':(-2,-22),'low':(-4,-30),'kick':(0,-24),'sn':(-1,-11),'cym':(-15,-16),'rail':(-11,-14),'fill':(-10,-10),'air':(-10,-7),'brass':(-6,-9),'whis':(-9,-5)},hall(2.,5000),du)]
def wyrm2():
    cs='Ebm Ebm B Db Ebm Gb Abm Bb Ebm Ebm B Db Gb Db Abm Bb7 B Db Ebm Gb B Db Bb7 Ebm B Db Ebm Gb Abm Fo7 Bb Bb7 Ebm E Ebm E Abm B Bb Bb7 Ebm Db B Bb Ebm Gb Abm Bb7'.split(); L=Loop(194,48); al=range(48); A,B,C,D=range(0,16),range(16,32),range(32,40),range(40,48)
    t='Bb4:1.5 Eb5:.5 Gb5:2 F5:1 Eb5:1 Bb4:2 B4:1.5 Eb5:.5 Gb5:2 F5:1 Ab5:1 F5:2 Gb5:1.5 F5:.5 Eb5:2 Db5:1 Gb5:1 Bb5:2 Ab5:1.5 Gb5:.5 Eb5:1 B4:1 D5:1 F5:1 Bb4:2 Bb4:1.5 Eb5:.5 Gb5:2 Bb5:1 Ab5:.5 Gb5:.5 Eb5:2 Eb5:1.5 Gb5:.5 B5:2 Ab5:1 F5:1 Db5:2 Gb5:1.5 Ab5:.5 Bb5:2 Ab5:1 F5:1 Db5:2 Eb5:1 Ab5:1 B5:2 Bb5:3 Ab5:1 '
    t+='Eb5:3 F5:.5 Gb5:.5 Ab5:3 F5:1 Bb5:3 Ab5:.5 Gb5:.5 Bb5:2 Db6:2 B5:3 Bb5:.5 Ab5:.5 Ab5:2 F5:2 D5:1 F5:1 Ab5:2 Gb5:3 r:1 Eb5:2 Gb5:2 F5:2 Ab5:2 Gb5:2 Bb5:2 Db6:3 Bb5:1 B5:2 Ab5:2 B5:2 Ab5:1 F5:1 F5:2 Bb5:2 D6:3 r:1 '
    t+='Eb5:3 Gb5:1 E5:3 r:1 Eb5:2 Bb5:2 B5:2 Ab5:2 Ab5:2 B5:2 Eb5:2 Gb5:2 F5:2 D5:2 Ab5:2 F5:1 D5:1 Bb5:1.5 Gb5:.5 Eb5:2 F5:1.5 Ab5:.5 Db6:2 B5:1.5 Gb5:.5 Eb5:2 D5:1 F5:1 Bb5:2 Gb5:1.5 Bb5:.5 Eb6:2 Db6:2 Bb5:2 B5:1 Ab5:1 Eb5:2 F5:1 Ab5:1 D6:2'
    L.line('lead',horn,t,0,1.,tr=-12,p=.1); L.line('top',strings,t,0,.9,bright=4600,a=.04,p=-.1); L.line('top',voices,t,0,.9,tr=0); P.pad(L,'choir',voices,cs,'Bb3','F5',.8,top=5); stabs(L,'shout',voices,cs,'Eb4','Gb5',(0,1,1.5,3),.16,1.,[*A,*D],a=.025,r=.14)
    P.arp(L,'run',stac,cs,'0213243546354231',.25,'Eb4',.8,.3); power(L,cs,'Eb2','XxxxXxxxXxxxXxxx',.25,.95,A); power(L,cs,'Eb2','O-------O---O---',.25,1.,B); power(L,cs,'Eb2','O-----x.O-x.xxxx',.25,1.,C); power(L,cs,'Eb2','XxxxO-O-XxxxO-O-',.25,1.,D)
    P.low(L,'low',grit,cs,'Eb1','RRRRRRRRRRRRRRRR',.25,.9); kit(L,A,'XxxxXxxxXxxxXxxx','....X.......X...','x...x...x...x...'); kit(L,B,'XxxxXxxxXxxxXxxx','....X.......X..o',ride='x.x.x.x.x.x.x.x.'); kit(L,C,'X..x..x.X.x.x.xx','........X.......','x...x...x...x...',v=1.); kit(L,D,'XxxxXxxxXxxxXxxx','..X...X...X...X.','x...x...x...x...')
    L.hit('tom','tomlo','X..X..X.X..X..X.',[*C,*D],.8,-.3,.25); L.hit('tom','taiko','X...X...X...X.x.',al,.8,.3,.25)
    for b in(7,15,23,31,47): fill(L,b)
    for b in(39,): fill(L,b,'SSSSTTTTttttSSSS')
    for b in(3,11,19,27,43): fill(L,b,'........SSTTttSS')
    crash(L,(0,8,16,24,32,40)); crash(L,(4,12,18,20,22,28,34,36,44),.6); rise(L,(15,31,39,47)); stabs(L,'brass',blast,cs,'Eb2','Bb2',(0,),1.1,1.,[*range(0,32,2),*range(32,48)])
    du=L.pump(); return [L.mix({'lead':(1,-7),'top':(0,-6),'choir':(-7,-4),'shout':(-7,-5),'run':(-6,-9),'gtr':(-2,-22),'low':(-4,-30),'kick':(0,-26),'sn':(-1,-11),'cym':(-15,-16),'tom':(-8,-12),'fill':(-9,-10),'air':(-9,-7),'brass':(-4,-9)},hall(2.1,5400),du)]
