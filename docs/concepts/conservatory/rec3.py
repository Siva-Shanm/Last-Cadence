import sys,os; sys.path.insert(0,'tests')
from playwright.sync_api import sync_playwright
from harness import setup, HELP
S='/tmp/concepts/'; grp,mv,T,fps,vw=sys.argv[1],sys.argv[2],float(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5])
foes={'BM':['perennial']}.get(grp) or {'topiary':['topiary'],'headgardener':['shearbill','headgardener'],'ult':['shearbill','douser','glazier']}.get(mv,['shearbill','douser','glazier'])
D=f'{S}g_{grp}_{mv}/'; os.makedirs(D,exist_ok=True); [os.remove(D+x) for x in os.listdir(D)]
with sync_playwright() as p:
    b,pg=setup(p,vw,vw*9//16); ev=pg.evaluate; ev(HELP); ev("()=>{fast=true;mute=true;practiceTeam=['vesper','bastion','hex']}")
    pg.keyboard.press('x'); pg.click('#mp'); pg.wait_for_function('G.on',timeout=40000); ev('auto=false')
    for f in('heroes','lion','moves','noon','foes2','boss','moves3'): pg.add_script_tag(path=S+f+'.js')
    pg.add_style_tag(content='#hud,#foes,#boss,#say,#tools,#over,#bet,#streak,#load{display:none!important}')
    ev("noon()")
    ev("""([l,m,m2])=>{let s=9;Math.random=()=>(s=s*16807%2147483647)/2147483647;G.on=false;IDS=m2==='WV'?['vigil','maul','bastion']:['maul','vigil','bastion'];gear.bastion=0;askFn=()=>new Promise(()=>{});encounter={foes:l,mood:0};reset({foes:l,intro:'',mood:0});for(const f of G.foes){f.hp=f.max=99999;f.cad=f.maxCad=1e6;if(f.id==='glazier'){f.x=f.hx=336}if(f.id==='topiary'){f.x=f.hx=300;f.y=f.hy=186}if(f.id==='headgardener'){f.x=f.hx=312}}
     if(m==='headgardener'){const o=G.foes[0];o.x=o.hx=232;o.alive=false;o.po.die=1}VIS.vigil.lit=5;size();window.run2=async n=>{for(let i=0;i<n;i++){step(1/60);for(let k=0;k<14;k++)await 0}}}""",[foes,mv,grp])
    ev('run2(20)'); pg.wait_for_timeout(200)
    ev("""([g,m])=>{window.DONE=false;window.ERR='';const F=g==='MV'?()=>MV[m](G.h.maul):g==='WV'?()=>WV[m](G.h.vigil):g==='EVT'?()=>EVT[m](G.foes.find(f=>f.id===m)):()=>BM[m]();F().then(()=>DONE=true,e=>ERR=''+e.stack)}""",[grp,mv])
    i=0
    while i<T*fps:
        ev(f'run2({60//fps})'); ev('()=>{pops.length=0;whiteout=Math.max(0,whiteout-%f);render()}'%(4/fps)); pg.screenshot(path=f'{D}{i:03d}.png',**({'type':'png'})); i+=1
        if ev('DONE') and i%2==0: break
    print(grp,mv,i/fps,ev('DONE'),ev('ERR'),pg.errs[:3],flush=True); b.close()
