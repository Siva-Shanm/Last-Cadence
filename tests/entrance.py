"""How a boss arrives and how it goes: it starts out of sight, no buttons and no music meanwhile, everything is back in place for the fight, its own sound plays, and a restart skips it."""
from playwright.sync_api import sync_playwright
from harness import setup, HELP
with sync_playwright() as p:
    b, pg = setup(p, 640, 360); pg.mouse.click(5, 5); pg.wait_for_function('packed', timeout=30000); pg.evaluate(HELP)
    r = pg.evaluate("""async()=>{const bad=[],ok=(n,c,x)=>{if(!c)bad.push(n+' '+JSON.stringify(x))},o=snd;let heard=[];snd=(n,a)=>{heard.push(n);return o(n,a)};$('menu').hidden=true;mode='battle';practice=true;IDS=['vesper','bastion','hex'];grand=true;
     /* how much of the boss is on the stage */const seen=()=>{render(1/20);let n=0;for(const c of bspr.d)if(c)n++;return n};
     for(const[id,pl]of[['bell',0],['perennial',1],['duskwyrm',2]]){for(const won of[0,1]){let turn=0,ended=null;onEnd=w=>{ended=w};heard=[];askFn=()=>{turn++;if(!won)return new Promise(()=>{});G.boss.hp=1;G.boss.def=0;return Promise.resolve({k:'basic'})};judge=()=>'parry';
       const done=fight({foes:[id],place:pl,intro:'x'});await run(.05);const a=seen();ok(id+' starts out of sight',a<400,a);ok(id+' hides the buttons and the music',G.still&&document.body.classList.contains('still')&&tuneNow()[0]==='',tuneNow());await run(2);ok(id+' takes its time',!turn&&G.still,turn);for(let i=0;i<13;i++){await run(.2);render(1/20)}ok(id+' then the fight is on',!won?turn||react.on||G.boss.turns||!G.still:1,[turn,G.still]);ok(id+' entrance sound',heard.includes('in-'+id),heard);
       if(!won){const k=seen();ok(id+' is there',k>4000,k);ok(id+' stands as always',id==='bell'?B.dy===0&&!B.shut&&B.dim===1&&Math.abs(B.lean)<.01:id==='perennial'?N.rise===0&&N.pet.every(p=>p.o===1)&&Math.abs(N.slump)<.01:G.boss.x===291,[B.dy,B.dim,N.rise,N.slump]);ok(id+' buttons are back',!document.body.classList.contains('still'));G.on=false;fightId++;continue}
       for(let i=0;i<60&&ended===null;i++)await run(.5);ok(id+' is beaten',ended===true,ended);ok(id+' has an end of its own',heard.includes('end-'+id)&&heard.indexOf('victory')>heard.indexOf('end-'+id),heard);ok(id+' is gone',G.boss.gone&&!G.still&&!(G.boss.po.die<1),[G.boss.gone,G.still,G.boss.po.die])}
      askFn=()=>new Promise(()=>{});heard=[];fight({foes:[id],place:pl,intro:'x',short:true});await run(.1);ok(id+' restart',!G.still&&!heard.includes('in-'+id)&&seen()>4000,heard);G.on=false;fightId++;reset({foes:['clapper']});ok('left in the middle',!G.still&&!document.body.classList.contains('still'))}
     return bad}""")
    assert not r, r; assert not pg.errs, pg.errs; print('entrance ok'); b.close()
