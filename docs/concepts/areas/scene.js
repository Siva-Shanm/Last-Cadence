/* Puts a concept place and its creatures into the real fight view: same shaders, heroes, glow and reflections */
const CAST={},CP={};/* creatures: id -> {draw(s,t), x, y} ; places: id -> index in PLACE */
function addPlace(id,{bg,main,br,...o}){let m=F_MAIN;for(const[a,b]of main){if(!m.includes(a))throw Error('shader: '+a);m=m.split(a).join(b)}PLACE.push({...o,f:[COMMON+bg,m,F_BR.replace('vec3(1.,.62,.4)*.05',br)]});CP[id]=PLACE.length-1}
const CS=new Spr(W,H);let onStage=[];
drawBehind=function(){for(const o of onStage){CS.clear();CAST[o.id].draw(CS,o.x,o.y,now+(o.s||0),o);CS.done();
 m2.save();m2.translate(0,o.y*2+3);m2.scale(1,-1);m2.drawImage(CS.c,0,0);m2.restore();
 if(!o.fly){const r=CAST[o.id].wide||22;w.globalAlpha=.45;w.fillStyle='#120818';w.fillRect(o.x-r,o.y,r*2,2);w.fillRect(o.x-r*.6,o.y+2,r*1.2,1);w.globalAlpha=1}
 w.drawImage(CS.c,0,0);q.globalAlpha=CAST[o.id].glow??.8;q.drawImage(CS.e,0,0);q.globalAlpha=1;for(const l of CAST[o.id].lights||[])light(o.x+l[0],o.y-l[1],l[2],l[3],l[4])}};
function stage(place,list,ids=['vesper','bastion','hex']){$('menu').hidden=true;document.body.classList.remove('title');mode='fight';IDS=ids;practice=true;for(const i of ids)gear[i]=SIG[i];build();askFn=()=>new Promise(()=>{});G.on=false;fight({foes:['clapper'],intro:''}).catch(()=>{});setPlace(CP[place]);for(const f of G.foes){f.alive=false;f.po.die=1}onStage=list}
