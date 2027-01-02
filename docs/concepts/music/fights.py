"""The boss tunes. What makes them a fight: a kit with a backbeat, guitars and a bass that push, a part that changes every eight bars, and little hall on anything low.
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
def bell():
    cs='Dm Dm Bb C Dm Dm Gm A Dm F Bb C Gm Eb A A7 Bb C Dm Dm Bb C F A Gm Bb Eb Eb Gm Bb A A7'.split(); L=Loop(150,32); A,B,C,D=range(0,8),range(8,16),range(16,24),range(24,32)
    t='D4:1 A4:2 G4:.5 F4:.5 F4:1.5 E4:.5 D4:2 Bb3:1 F4:2 E4:.5 D4:.5 E4:2 C4:2 D4:1 A4:2 Bb4:.5 A4:.5 F4:1.5 G4:.5 A4:2 Bb4:1 A4:1 G4:2 E4:2 C#4:1 A3:1 D5:2 A4:1 F4:1 C5:2 A4:2 Bb4:1 A4:.5 G4:.5 F4:2 G4:3 E4:1 D4:1 G4:1 Bb4:2 Bb4:1.5 G4:.5 Eb4:2 C#4:1 E4:1 A4:2 G4:2 E4:2 F4:2 D4:1 F4:1 G4:2 E4:1 G4:1 A4:3 F4:1 D4:4 F4:1 Bb4:1 D5:2 C5:1.5 Bb4:.5 G4:2 A4:2 C5:2 C#5:2 A4:2 D5:1 Bb4:1 G4:2 D5:2 Bb4:2 Eb5:1 D5:.5 Bb4:.5 G4:2 Bb4:2 G4:2 Bb4:1 A4:1 G4:2 F4:1 G4:.5 F4:.5 D4:2 E4:2 A4:2 C#5:2 E5:1 r:1'
    L.line('lead',horn,t,0,.9); L.line('lead',organ,t,0,.75); P.arp(L,'organ',organ,cs,'0213243543524321',.25,'D4',.5,.2,d=.11)
    power(L,cs,'D2','O--xxxO--xxxX.xx',.25,.85,A); power(L,cs,'D2','XxxxXxxxXxxxXxxx',.25,.8,B); power(L,cs,'D2','O-----xxO-----xx',.25,.85,C); power(L,cs,'D2','XxxXxxXxxXxxXxXx',.25,.9,D)
    P.low(L,'low',grit,cs,'D1','R--RRRR--RRRR.RR',.25,.85,A); P.low(L,'low',grit,cs,'D1','RRRRRRRRRRRRRR55',.25,.8,[*B,*D]); P.low(L,'low',grit,cs,'D1','R-R-R-RRR-R-R-88',.25,.85,C)
    kit(L,A,'X..xx.X..x..X...','........X.....o.','x.x.x.x.x.x.x.x.'); kit(L,B,'X..x..X.X..x..x.','....X.......X..o','x.xxx.xxx.xxx.xx'); kit(L,C,'X.....x.X.x.....','....X.......X...',ride='x.o.x.o.x.o.x.o.'); kit(L,D,'XxX.xxX.XxX.xxXx','....X.......X.oo','x.x.x.x.x.x.x.x.')
    for b in(7,15,23,31): fill(L,b)
    crash(L,(0,8,16,24)); crash(L,(4,12,20,28),.5); rise(L,(7,15,31))
    for b in range(0,32,2): L.put('bell',toll(50,.95,1),b,0,1,-.15); L.put('bell',toll(57 if b%4 else 45,.55,1),b+1,0,1,.2)
    du=L.pump(); a=L.mix({'lead':(3,-7),'organ':(-4.5,-7),'gtr':(-2.5,-22),'low':(-4,-30),'kick':(0,-24),'sn':(-1,-11),'cym':(-15,-16),'fill':(-10,-10),'air':(-10,-7),'bell':(-9,-5)},hall(2.3,4800),du)
    L=Loop(150,32); P.pad(L,'choir',voices,cs,'A3','D5',.7,top=4); stabs(L,'shout',voices,cs,'D4','F5',(0,1.5,3),.22,.9,[*A,*D]); P.arp(L,'run',stac,cs,'0123432101234543',.25,'D4',.7,.3); stabs(L,'brass',blast,cs,'D2','A2',(0,),1.6,.9,range(0,32,2))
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
    g='Em C Am F Em G Am B C G Am Em F C B B7 Em C Am F G Em F B7'.split(); cs=[c for c in g for _ in(0,1)]; L=Loop(196,48,3); al=range(48); A,B,C=range(0,16),range(16,32),range(32,48)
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
    du=L.pump(); a=L.mix({'lead':(3,-7),'strum':(-3,-10),'chug':(-6,-9),'gtr':(-5,-22),'low':(-4.5,-30),'kick':(0,-24),'sn':(-1,-11),'cym':(-16,-16),'clap':(-9,-9),'fill':(-11,-10),'air':(-11,-7)},hall(1.9,6200),du)
    L=Loop(196,48,3); P.pad(L,'choir',voices,cs,'B3','E5',.7,top=4); stabs(L,'shout',voices,cs,'E4','G5',(0,1.5),.2,.9,range(0,48,2))
    L.line('horn',horn,'E4:6 G4:6 E4:6 F4:6 G4:3 E4:3 D4:6 E4:6 F#4:3 D#4:3 G4:6 B4:6 A4:6 G4:6 F4:6 E4:6 D#4:6 F#4:6 B4:6 G4:6 A4:6 F4:6 D4:6 E4:6 F4:6 D#4:6',0,.92,p=-.1); P.arp(L,'run',stac,cs,'012345432101',.25,'E4',.7,.35)
    L.hit('dbl','kick','xxxxxx',al,.75,0,.5); L.hit('dbl','kick','........xxxx',range(3,48,4),.7,0,.25); L.hit('tom','tomlo','X..X.X',al,.75,-.3,.5); stabs(L,'brass',blast,cs,'E2','B2',(0,),.9,.9,range(0,48,4))
    return [a,L.mix({'choir':(-2,-4),'shout':(-5,-5),'horn':(-1,-6),'run':(-5,-9),'dbl':(-3,-24),'tom':(-4,-12),'brass':(-5,-8)},hall(2.4,5800),du)]
W1='C4:1.5 G4:.5 Eb5:2 D5:1 C5:1 G4:2 C5:1.5 Ab4:.5 Eb5:2 C5:3 Bb4:1 Ab4:1.5 C5:.5 F5:2 Eb5:1 C5:1 Ab4:2 B4:2 D5:2 G4:4 Eb5:2 D5:1 C5:1 Bb4:1.5 Eb5:.5 G5:2 Eb5:2 C5:2 F5:1 Eb5:1 Db5:2 C5:1.5 F5:.5 Ab5:2 Eb5:2 C5:1 Eb5:1 D5:3 B4:1 G4:2 r:2 C5:2 Eb5:2 D5:1.5 F5:.5 Bb4:2 Eb5:1 D5:1 C5:2 G4:4 Ab4:1 C5:1 Eb5:2 F5:2 D5:2 G5:3 Eb5:1 D5:2 B4:2 F5:1.5 Eb5:.5 C5:2 Ab4:1 Db5:1 F5:2 Eb5:2 C5:2 Bb4:2 G4:2 F5:1 Eb5:.5 Db5:.5 Ab4:2 Db5:4 B4:1 D5:1 G5:2 G5:2 r:2'
def wyrm():
    cs='Cm Cm Ab Ab Fm Fm G G7 Cm Eb Ab Db Fm Ab G G7 Ab Bb Cm Cm Ab Bb Eb G Fm Db Ab Eb Db Db G G7'.split(); L=Loop(156,32); al=range(32); A,B,C,D=range(0,8),range(8,16),range(16,24),range(24,32)
    L.line('lead',horn,W1,0,.95,p=.1); L.line('lead',horn,W1,0,.85,tr=-12,p=-.3); P.pad(L,'pad',strings,cs,'G3','G4',.6,top=3,bright=2200,a=.08); P.chug(L,'chug',cs,'0.010.020.010.21',.25,'C4',.75)
    # the gallop is the wheels: long, short short
    power(L,cs,'C2','X.xxX.xxX.xxX.xx',.25,.9,[*A,*B]); power(L,cs,'C2','O---X.xxO---X.xx',.25,.9,C); power(L,cs,'C2','X.xxX.xxO-O-X.xx',.25,.95,D)
    P.low(L,'low',grit,cs,'C1','R.RRR.RRR.RRR.55',.25,.9); kit(L,A,'X..xX..xX..xX..x','....X.......X...','x.xxx.xxx.xxx.xx'); kit(L,B,'X.xxX.xxX.xxX.xx','....X.......X..o','x.x.x.x.x.x.x.x.'); kit(L,C,'X...x.xxX...x.xx','....X.......X...',ride='x.x.x.x.x.x.x.x.'); kit(L,D,'X.xxX.xxX.xxX.xx','....X..o....X.oX','x.x.x.x.x.x.x.x.')
    L.hit('rail','clack','X.xxX.xxX.xxX.xx',al,.9,-.25,.25); L.hit('rail','hiss','..X...X...X...X.',al,.5,.45,.25)
    for b in(7,15,23,31): fill(L,b)
    for b in(3,11,19,27): fill(L,b,'............SSTt')
    crash(L,(0,8,16,24)); crash(L,(4,12,20,28),.5); rise(L,(7,15,23,31)); stabs(L,'brass',blast,cs,'C2','G2',(0,),1.3,.9,(0,2,4,6,16,18,20,22,24,26,28,30)); stabs(L,'whis',horn,cs,'C5','C6',(0,.75),.3,.8,(1,5,9,13,17,21,25,29))
    du=L.pump(); return [L.mix({'lead':(1.5,-7),'pad':(-10,-5),'chug':(-7,-9),'gtr':(-2,-22),'low':(-4,-30),'kick':(0,-24),'sn':(-1,-11),'cym':(-15,-16),'rail':(-11,-14),'fill':(-10,-10),'air':(-10,-7),'brass':(-6,-9),'whis':(-9,-5)},hall(2.,5000),du)]
def wyrm2():
    cs='Ebm Ebm B Db Ebm Gb Abm Bb Ebm Ebm B Db Gb Db Abm Bb7 B Db Ebm Gb B Db Bb7 Ebm B Db Ebm Gb Abm Fo7 Bb Bb7 Ebm E Ebm E Abm B Bb Bb7 Ebm Db B Bb Ebm Gb Abm Bb7'.split(); L=Loop(184,48); al=range(48); A,B,C,D=range(0,16),range(16,32),range(32,40),range(40,48)
    t='Bb4:1.5 Eb5:.5 Gb5:2 F5:1 Eb5:1 Bb4:2 B4:1.5 Eb5:.5 Gb5:2 F5:1 Ab5:1 F5:2 Gb5:1.5 F5:.5 Eb5:2 Db5:1 Gb5:1 Bb5:2 Ab5:1.5 Gb5:.5 Eb5:1 B4:1 D5:1 F5:1 Bb4:2 Bb4:1.5 Eb5:.5 Gb5:2 Bb5:1 Ab5:.5 Gb5:.5 Eb5:2 Eb5:1.5 Gb5:.5 B5:2 Ab5:1 F5:1 Db5:2 Gb5:1.5 Ab5:.5 Bb5:2 Ab5:1 F5:1 Db5:2 Eb5:1 Ab5:1 B5:2 Bb5:3 Ab5:1 '
    t+='Eb5:3 F5:.5 Gb5:.5 Ab5:3 F5:1 Bb5:3 Ab5:.5 Gb5:.5 Bb5:2 Db6:2 B5:3 Bb5:.5 Ab5:.5 Ab5:2 F5:2 D5:1 F5:1 Ab5:2 Gb5:3 r:1 Eb5:2 Gb5:2 F5:2 Ab5:2 Gb5:2 Bb5:2 Db6:3 Bb5:1 B5:2 Ab5:2 B5:2 Ab5:1 F5:1 F5:2 Bb5:2 D6:3 r:1 '
    t+='Eb5:3 Gb5:1 E5:3 r:1 Eb5:2 Bb5:2 B5:2 Ab5:2 Ab5:2 B5:2 Eb5:2 Gb5:2 F5:2 D5:2 Ab5:2 F5:1 D5:1 Bb5:1.5 Gb5:.5 Eb5:2 F5:1.5 Ab5:.5 Db6:2 B5:1.5 Gb5:.5 Eb5:2 D5:1 F5:1 Bb5:2 Gb5:1.5 Bb5:.5 Eb6:2 Db6:2 Bb5:2 B5:1 Ab5:1 Eb5:2 F5:1 Ab5:1 D6:2'
    L.line('lead',horn,t,0,1.,tr=-12,p=.1); L.line('top',strings,t,0,.9,bright=4600,a=.04,p=-.1); L.line('top',voices,t,0,.9,tr=0); P.pad(L,'choir',voices,cs,'Bb3','F5',.8,top=5); stabs(L,'shout',voices,cs,'Eb4','Gb5',(0,1,1.5,3),.16,1.,[*A,*D])
    P.arp(L,'run',stac,cs,'0213243546354231',.25,'Eb4',.8,.3); power(L,cs,'Eb2','XxxxXxxxXxxxXxxx',.25,.95,A); power(L,cs,'Eb2','O-------O---O---',.25,1.,B); power(L,cs,'Eb2','O-----x.O-x.xxxx',.25,1.,C); power(L,cs,'Eb2','XxxxO-O-XxxxO-O-',.25,1.,D)
    P.low(L,'low',grit,cs,'Eb1','RRRRRRRRRRRRRRRR',.25,.9); kit(L,A,'XxxxXxxxXxxxXxxx','....X.......X...','x...x...x...x...'); kit(L,B,'XxxxXxxxXxxxXxxx','....X.......X..o',ride='x.x.x.x.x.x.x.x.'); kit(L,C,'X..x..x.X.x.x.xx','........X.......','x...x...x...x...',v=1.); kit(L,D,'XxxxXxxxXxxxXxxx','..X...X...X...X.','x...x...x...x...')
    L.hit('tom','tomlo','X..X..X.X..X..X.',[*C,*D],.8,-.3,.25); L.hit('tom','taiko','X...X...X...X.x.',al,.8,.3,.25)
    for b in(7,15,23,31,47): fill(L,b)
    for b in(39,): fill(L,b,'SSSSTTTTttttSSSS')
    for b in(3,11,19,27,43): fill(L,b,'........SSTTttSS')
    crash(L,(0,8,16,24,32,40)); crash(L,(4,12,18,20,22,28,34,36,44),.6); rise(L,(15,31,39,47)); stabs(L,'brass',blast,cs,'Eb2','Bb2',(0,),1.1,1.,[*range(0,32,2),*range(32,48)])
    du=L.pump(); return [L.mix({'lead':(1,-7),'top':(0,-6),'choir':(-7,-4),'shout':(-7,-5),'run':(-6,-9),'gtr':(-2,-22),'low':(-4,-30),'kick':(0,-26),'sn':(-1,-11),'cym':(-15,-16),'tom':(-8,-12),'fill':(-9,-10),'air':(-9,-7),'brass':(-4,-9)},hall(2.1,5400),du)]
