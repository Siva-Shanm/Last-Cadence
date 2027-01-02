"""The music: every tune loads, is as long as its loop says, is heard, changes with the fight, and can be turned off."""
from playwright.sync_api import sync_playwright
from harness import setup
with sync_playwright() as p:
    b, pg = setup(p, 640, 360); ev = pg.evaluate; pg.mouse.click(5, 5); ev('audio()'); pg.wait_for_function("MUS.on&&MUS.on.n==='title'", timeout=20000)
    r = ev("""async()=>{const bad=[];for(const n in TUNES){await new Promise(r=>{const s=document.createElement('script');s.src='music/'+n+'.js';s.onload=r;s.onerror=()=>{bad.push(n+' is missing');r()};document.head.append(s)});const l=await Promise.all((window.MUSIC[n]||[]).map(x=>ac.decodeAudioData(Uint8Array.from(atob(x),c=>c.charCodeAt(0)).buffer)));window.MUSIC[n]=null;if(l.length!==TUNES[n][1])bad.push(n+' layers '+l.length);
     l.forEach((x,i)=>{if(x.duration<TUNES[n][0]+.45||x.duration>TUNES[n][0]+.6)bad.push([n,x.duration]);const d=x.getChannelData(0),a=Math.round(.25*x.sampleRate),z=a+Math.round(TUNES[n][0]*x.sampleRate);let q=0,m=0,s=0;for(let k=a;k<z;k++){s+=d[k]*d[k];m=Math.max(m,Math.abs(d[k]))}const rms=Math.sqrt(s/(z-a));/* the loop point: both sides of it are the same piece of music */for(let k=-400;k<400;k++)q+=(d[a+k]-d[z+k])**2;if(rms<.02||m>.99)bad.push([n,i,rms,m]);if(Math.sqrt(q/800)>rms*.5)bad.push([n,i,'seam',Math.sqrt(q/800)/rms])})}return bad}""")
    assert not r, r
    def want(js, n, lift):
        ev(js); pg.wait_for_function('([n,l])=>MUS.on&&MUS.on.n===n&&MUS.on.lift===l', arg=[n, lift], timeout=20000)
    F = "fightId++;G.on=false;$('menu').hidden=true;mode='battle';practice=true;IDS=['vesper','bastion','hex'];askFn=()=>new Promise(()=>{});fight({foes:['%s'],place:%d,intro:''}).catch(()=>{});0"
    want(F % ('hare', 2), 'station2', 0); want(F % ('precentor', 0), 'belfry2', 1); pg.wait_for_function('MUS.buf.belfry', timeout=20000); want('G.on=false', 'belfry', 0); want(F % ('bell', 0), 'bell', 0); want('G.boss.phase=2', 'bell', 1)
    want(F % ('duskwyrm', 2), 'wyrm', 0); pg.wait_for_function("MUS.buf.wyrm2", timeout=20000); ev("playClip(G.boss,'turn')"); pg.wait_for_function('!MUS.on', timeout=5000)
    ev("G.boss.cl=null;G.boss.phase=2;G.boss.fly=1"); pg.wait_for_function("MUS.on&&MUS.on.n==='wyrm2'", timeout=1500)
    assert ev('Object.keys(MUS.buf).length') <= 3; ev('SET.mus=0'); pg.wait_for_timeout(1600); assert ev('MUS.bus.gain.value') < .01
    assert not pg.errs, pg.errs; print('music ok'); b.close()
