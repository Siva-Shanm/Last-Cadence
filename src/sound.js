/* ---------- recorded sounds. sounds.js brings them after the title is up; until then, or without that file, the plain tones in core.js play ---------- */
/* LEAD: where the impact sits inside a sound, in seconds. It starts that much earlier, or without its first part when there is no time left. VAR: how many versions take turns */
const PACK={},LEAD={'wyrm-rails':6,'wyrm-dark':1.4,'blade-razor':.1,'crit-snap':.2,heavy:.06,counter:.34,crow:.52,lion:.7,dodge:.09,cue:.304,'u-vesper-cut':.045,'u-vesper-end':.05,'u-bastion-end':.2,'u-hex-end':.1,'u-tallow-hit':.13,'u-fathom-dive':.12,'u-fathom-end':.17,'u-ode-wave':.02,'u-ode-end':.03,'u-vigil-lamp':.01,'u-vigil-end':.02,'u-maul-blow':.02,'u-maul-bite':.1,'u-ocellus-open':.34,'u-ocellus-cut':.04,'u-sagitta-open':.12,'u-sagitta-fall':.07,'u-sagitta-end':.14,'u-harrow-open':.04,'u-velella-grab':.07},
 VAR={'blade-razor':3,heavy:3,'parry-s':4,dodge:3,hurtlow:3,shieldhit:2,clunk:2,glass:2,lunge:2},
 /* these make room for each other: a new one turns the last one down */HITS=/^(blade|crit|heavy|counter|parry|hurt|lion|u-)/;
let packed=false,played=0,lastHit=null;const turnOf={};
const haste=()=>speed===1&&SET.speed>1&&G.busy&&!react.on?SET.speed:1;
/* n: a name, without its number if it has versions. in: game seconds until the impact. g: dB. Returns false while there is no recording */
function snd(n,o={}){if(!packed)return false;played++;if(!ac||mute)return true;const base=n.replace(/-(\d+|white|red|gold)$/,'');if(VAR[n]){turnOf[n]=(turnOf[n]||0)%VAR[n]+1;n+='-'+turnOf[n]}const b=PACK[n];if(!b)return true;
 const T=ac.currentTime,s=haste(),l=LEAD[base]||0,hit=T+Math.max(0,o.in||0)/s;let at=hit-l,off=0;if(at<T){off=T-at;at=T}if(off>=b.duration)return true;
 const src=ac.createBufferSource(),g=ac.createGain(),v=10**((o.g||0)/20);src.buffer=b;src.connect(g);if(off){g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(v,at+.004)}else g.gain.setValueAtTime(v,at);
 /* faster attacks: the pitch stays, only what rings on after the impact gets shorter */if(s>1)g.gain.setTargetAtTime(0,Math.max(at+.005,hit+.08),.4/(s-1));
 let last=g;if(HITS.test(n)){const d=ac.createGain();g.connect(d);last=d;if(lastHit&&hit-lastHit.t>.15){const q=lastHit.d.gain;q.setValueAtTime(1,Math.max(T,hit-.03));q.linearRampToValueAtTime(.447,Math.max(T,hit-.03)+.03)}if(!lastHit||hit>lastHit.t)lastHit={d,t:hit}}
 last.connect(out());src.start(at,off);return true}
/* the recordings arrive as text, are turned into sound once the browser allows any, and take over when all of them are ready */
let unpacking=null;function unpack(){if(!ac||!window.SOUNDS||unpacking)return unpacking;const l=Object.entries(window.SOUNDS);return unpacking=Promise.all(l.map(([n,s])=>ac.decodeAudioData(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer).then(b=>{PACK[n]=b}))).then(()=>{packed=true;window.SOUNDS=null},()=>{})}
addEventListener('load',()=>setTimeout(()=>{const s=document.createElement('script');s.src='sounds.js';s.onload=unpack;document.head.append(s)},400));
/* what each moment sounds like. While an ultimate runs, its own pieces speak and the small sounds keep quiet */
{const O={...SFX},own=()=>packed&&!!G.ul,use=(k,f)=>{SFX[k]=(...a)=>{if(own())return;f(...a)||(O[k]||(()=>{}))(...a)}};
 use('coin',()=>snd('buy'));use('chest',()=>snd('chest'));use('pick',()=>snd('pick'));use('whoosh',()=>snd('lunge',{g:1}));use('cast',()=>snd('cast'));use('bell',()=>snd('turn',{g:1}));use('sing',()=>snd('cast',{g:-3}));use('parry',()=>snd('glass',{g:-1}));use('heavy',()=>snd('heavy',{g:-1}));use('hit',()=>snd('heavy',{g:-5}));use('caw',()=>snd('crow',{in:.29,g:react.on?-6:-2}));
 SFX.gold=()=>{snd('medal')||O.gold()};SFX.falter=()=>{snd('falter',{g:-1.5})||O.falter()};SFX.kill=()=>{snd('kill',{g:-2})||O.falter()};
 /* the warning: a glint, and a rising note that stops at the impact */SFX.warn=(type,T)=>{const c=['white','red','gold'][type];if(snd('flash-'+c,{g:-2}))snd('cue-'+c,{in:T,g:1.5});else O[['glint','red','gold'][type]]()};
 SFX.block=(type,streak)=>{if(!snd('parry-s',{g:type===2?.5:-1}))return O.parry();if(streak>1)snd('streak-'+Math.min(5,streak),{g:2})};SFX.dodge=()=>{snd('dodge',{g:2})||O.whoosh()};
 SFX.ouch=(kind,team)=>{if(!packed)return O[team?'heavy':'hit']();snd(kind==='shield'?'shieldhit':'hurtlow');if(kind==='miss')snd('clunk',{g:-2})};
 SFX.boom=()=>{snd('phase')||(O.bell(),O.heavy())};SFX.note=n=>snd('note-'+clamp(Math.ceil(n/2),1,5),{g:-7});SFX.charge=n=>{snd('charge-'+n)||O.cast()}}
/* one hit of a hero: the crit is rolled before the swing, so its sound can start in time. T: game seconds until it lands */
const BLUNT=['bastion','tallow','harrow'],SOFT1=['hex','ode','vigil'];
function swing(c,f,T,o={}){if(!packed||mute||G.ul)return;c.roll=Math.random()*100;const crit=c.roll<critOf(c,o)[0];hitSound(c,crit,T);c.cued=1}
const hitSound=(c,crit,T=0)=>crit?snd('crit-snap',{in:T,g:-.5}):BLUNT.includes(c.id)?snd('heavy',{in:T,g:c.id==='bastion'?-1:-3}):SOFT1.includes(c.id)?snd('heavy',{in:T,g:-5}):snd('blade-razor',{in:T,g:-1});
/* called by every hit that lands */
let soundAt=-1,patter=-1;function landed(c,crit,o){if(!packed)return SFX[o.big?'heavy':'hit']();const again=now-soundAt<.02;soundAt=now;if(c.cued){c.cued=0;return}if(o.crow||o.mute||G.ul===c)return;/* many small arrows are one patter, not a wall */if(o.quick){if(now-patter>.07){patter=now;snd('heavy',{g:-8})}return}if(again)return void snd('heavy',{in:.03,g:-9});hitSound(c,crit)}
/* a piece of an ultimate */
const uls=(c,p,o)=>snd(`u-${c.id}-${p}`,o);
/* menus: every button answers, unless what it does has a sound of its own */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b||b.disabled||!packed)return;const p=played,back=/^(kx|dx|hx|setx|sback|chok|quit|cquit|tquit|gt)$/.test(b.id)||'x'in b.dataset;setTimeout(()=>{if(played===p&&(!G.on||document.querySelector('dialog[open]')||back))snd(back?'ui-back':'ui-confirm',{g:-4})})},true);
