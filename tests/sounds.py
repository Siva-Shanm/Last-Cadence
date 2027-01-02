"""The recorded sounds: they load after the title, every one the game asks for exists, and an impact is heard when it lands."""
from playwright.sync_api import sync_playwright
from harness import setup
with sync_playwright() as p:
    b, pg = setup(p, 640, 360); pg.mouse.click(5, 5); pg.wait_for_function('packed', timeout=30000)
    # what really comes out, behind the volume and the limiter: every recording, at normal and at the fastest attack speed, then muted
    heard = pg.evaluate(r"""async()=>{const con=AudioNode.prototype.connect,bad=[],an=ac.createAnalyser();an.fftSize=32768;con.call(out(),an);
     /* the same graph in a context that runs faster than real time */
     const real=ac,peak=async(n,at)=>{const c=new OfflineAudioContext(2,44100*3,44100);ac=c;lastHit=null;SET.speed=at;const b0=G.busy;G.busy=at>1;const all=VAR[n]?VAR[n]:1;snd(n,{in:.3});const b=await c.startRendering();G.busy=b0;ac=real;let m=0;for(const v of b.getChannelData(0))m=Math.max(m,Math.abs(v));return m};
     const names=[...new Set(Object.keys(PACK).map(n=>VAR[n.replace(/-\d$/,'')]?n.replace(/-\d$/,''):n))],low={};for(const at of[1,2])for(const n of names){const m=await peak(n,at);if(!(m>.02)||m>1.01)bad.push([n,at,m]);if(at===1)low[n]=+m.toFixed(2)}
     SET.speed=1;lastHit=null;mute=true;const c=new OfflineAudioContext(2,44100,44100);ac=c;snd('heavy');const z=await c.startRendering();ac=real;mute=false;if(z.getChannelData(0).some(v=>v))bad.push('mute');
     /* and once for real */snd('turn');let m=0;const a=new Float32Array(32768);for(let i=0;i<12;i++){await new Promise(r=>setTimeout(r,50));an.getFloatTimeDomainData(a);for(const v of a)m=Math.max(m,Math.abs(v))}if(m<.02)bad.push(['live',m]);return{bad,low}}""")
    assert not heard['bad'], heard['bad']
    r = pg.evaluate("""async()=>{auto=false;const run=async(s,d)=>{for(let i=0;i<s*240&&!d.v;i++){step(1/240);for(let k=0;k<12;k++)await 0}},miss=new Set(),off=[],used=new Set();let ln=[],hits=[];
     const o=snd,h0=landed;snd=(n,a={})=>{used.add(n);if(!VAR[n]&&!PACK[n]||VAR[n]&&!Array.from({length:VAR[n]},(_,i)=>PACK[n+'-'+(i+1)]).every(Boolean))miss.add(n);if(a.in!==undefined&&!/cue|crow/.test(n))ln.push([n,now+a.in]);return o(n,a)};landed=(...a)=>{hits.push(now);return h0(...a)};
     const check=w=>{for(const[n,t]of ln)if(!/cut|dive|splash|hex|u-ocellus-(open|hold|shut|flick)|u-sagitta-(open|jump|draw|loose|split|fall)|u-harrow-(open|link|loose|hit|carry)|u-velella-(open|descend|grab|drink|clench|heal)/.test(n)){const e=Math.min(99,...hits.map(x=>Math.abs(x-t)));if(e>.04)off.push([w,n,Math.round(e*1000)])}};
     for(const id of ALL)for(const m of['basic','skill','ult']){practice=true;RUN=null;mode='battle';IDS=[id,...ALL.filter(x=>x!==id).slice(0,2)];const d0={v:0};askFn=()=>new Promise(()=>{});fight({foes:['ringer','clapper']});await run(2,d0);for(const f of G.foes)f.hp=f.max=1e6;
      const c=G.h[id];ln=[];hits=[];G.sp=5;G.ul=m==='ult'?c:null;const d={v:0};DO[id][m](c,m==='skill'?G.h[IDS[1]]:undefined).then(()=>d.v=1);await run(14,d);G.ul=null;check(id+' '+m);G.on=false;fightId++}
     fight({foes:['clapper']});const d={v:0};await run(1.5,d);const f=G.foes[0];f.hp=f.max=1e6;ln=[];hits=[];for(const j of['parry','dodge','hit','miss']){judge=()=>j;d.v=0;foeTurn(f).then(()=>d.v=1);await run(12,d)}check('counter');
     for(const n of['ui-move','ui-confirm','ui-back','ui-no','victory','defeat','restart','ultready','in-bell','end-bell','in-perennial','end-perennial','in-duskwyrm','end-duskwyrm'])if(!PACK[n])miss.add(n);
     return{n:Object.keys(PACK).length,used:used.size,miss:[...miss],off}}""")
    assert not pg.errs, pg.errs; assert not r['miss'], r['miss']; assert not r['off'], r['off']; assert r['n'] > 100 and r['used'] > 45, r
    print('sounds ok', r['n'], r['used']); b.close()
