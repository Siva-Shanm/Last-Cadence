"""The testing section of the settings: who sees it, what every line does, what is saved, the undo."""
from playwright.sync_api import sync_playwright
from harness import setup
JS = r"""async()=>{const out=[],ok=(n,c,x='')=>out.push([n,!!c,JSON.stringify(x)]);push=async()=>{};http=async()=>{throw{status:0}};
 const seen=()=>{drawSet();return!!$('set').querySelector('[data-tools]')},saved=k=>JSON.parse(localStorage.getItem('lastcadence.u.x.1.'+k));
 mode='title';auth=null;SEAT={uid:null,n:null};META=freshMeta();ok('a guest does not see it',!seen()&&!useTool('sparks',10)&&META.sparks===0);
 auth={uid:'x',skip:false};SEAT={uid:'x',n:1};ok('nor does any other account',!seen()&&!useTool('sparks',10)&&META.sparks===0);auth.skip=true;SEAT.n=null;ok('nor yours before a slot is chosen',!seen());SEAT.n=1;ok('yours does',seen());
 META=ready(freshMeta());META.sparks=7;newRun();store.set('meta',META);saveRun();const was=[saved('meta'),saved('run')].map(x=>JSON.stringify(x));
 useTool('sparks','100');ok('sparks',META.sparks===107&&saved('meta').sparks===107&&!RUN.test);useTool('shards','1');useTool('shards','1');useTool('shards','1');useTool('shards','1');useTool('mirrors','5');ok('four shards make a Mirror',mirrors()===6&&shards()===0);
 const have=useMirror();ok('and a Mirror works',have&&hasSkin(have));useTool('heroes','all');ok('heroes bring the weapon they start with',ALL.every(i=>META.known[i]&&owns(META.known,i,GEN[i])));useTool('arms','all');ok('weapons',ALL.every(i=>DEF[i].W.every((w,k)=>owns(META.known,i,k))));
 useTool('skins','all');useTool('relics','all');useTool('relics','all');useTool('keeps','all');ok('skins, relics, Keepsakes',ALL.every(hasSkin)&&META.relics.length===Object.keys(RELIC).length&&Object.keys(KEEPS).every(k=>!keepCost(k)));
 for(const k in TOOLS)if(TOOLS[k].zero&&!TOOLS[k].run)useTool(k,'0');ok('and none of it again',!META.sparks&&!mirrors()&&!shards()&&!ALL.some(hasSkin)&&!META.relics.length&&!Object.keys(KEEPS).some(kept));
 ok('a save with everything still fits',(()=>{for(const k of['heroes','arms','skins','relics','keeps'])useTool(k,'all');return JSON.stringify(slotData(1)).length<50000})());
 const c=RUN.coins;useTool('coins','1000');useTool('mine','all');RUN.hp.vesper=5;useTool('heal','1');ok('coins, weapons and HP of the run',RUN.coins===c+1000&&saved('run').coins===c+1000&&equip('vesper',3)===undefined&&RUN.gear.vesper===3&&RUN.hp.vesper===maxHp('vesper')&&RUN.test===1,[RUN.gear,RUN.hp]);
 ok('nothing about a fight outside of one',!useTool('weak','1')&&!useTool('power','1'));const l0=(LS.get(runKey())||[]).length;onRunEnd(true,RUN);ok('a changed run is not in the history',(LS.get(runKey())||[]).length===l0);
 ok('another slot has nothing to undo',(SEAT.n=2,!before())&&(SEAT.n=1,!!before()));
 mode='battle';ok('no undo while something is running',!undoTools());mode='title';ok('the undo puts everything back',undoTools()&&JSON.stringify(saved('meta'))===was[0]&&JSON.stringify(saved('run'))===was[1]&&META.sparks===7&&!before(),[saved('meta'),was[0]]);
 /* in a fight */
 RUN=JSON.parse(was[1]);practice=false;useRun();mode='battle';RUN.lvl=13;reset({foes:['bell']});G.on=true;G.sp=0;const h=alive()[0];h.hp=3;useTool('heal','1');useTool('power','1');useTool('weak','1');ok('in a fight',h.hp===stat(h,'hp')&&h.e===DEF[h.id].maxE&&G.sp===spMax()&&G.foes[0].hp===1);G.on=false;mode='title';
 return out}"""
with sync_playwright() as p:
    b, pg = setup(p, 1280, 720); ev = pg.evaluate; ev('auto=false;mute=true;fast=true'); r = ev(JS)
    # by hand: open it, add, undo
    ev("()=>{auth={uid:'x',skip:true};SEAT={uid:'x',n:1};META=ready(freshMeta());META.sparks=1;store.set('meta',META);store.set('run',null);LS.set(at(1,'before'),null);RUN=null;toTitle();openSet()}")
    pg.click('[data-tools]'); pg.click('[data-tool=sparks][data-v="100"]'); pg.click('[data-tool=sparks][data-v="10"]'); r.append(['clicking adds', ev('META.sparks') == 111, ev('META.sparks')])
    pg.screenshot(path='/tmp/lc_tools.png'); pg.click('[data-untool]'); r.append(['the undo asks first', ev('META.sparks') == 111, '']); pg.click('[data-untool]'); r.append(['and then does it', ev('META.sparks') == 1, ev('META.sparks')]); b.close()
    for n, ok, x in r: print('ok  ' if ok else 'FAIL', n, '' if ok else str(x)[:900])
    assert not pg.errs, pg.errs; assert all(o for _, o, _ in r); print('tools ok', len(r))
