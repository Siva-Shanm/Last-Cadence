/* ---------- music: one tune for each area and boss, in one or two layers that run in step. The shop hears the calm layer, a fight adds the second. A boss starts on the first, its second half adds the other, the wyrm changes to a second tune. Written in docs/concepts/music ---------- */
/* how long one round of each tune is, in seconds. The files have a quarter second more on both ends */
const TUNES={title:[60/66*64,1],belfry:[60/82*96,2],glass:[60/188*192,2],station:[60,2],bell:[60/150*128,2],bloom:[60/196*144,2],wyrm:[60/156*128,1],wyrm2:[60/184*192,1]},BOSSTUNE={bell:'bell',perennial:'bloom',duskwyrm:'wyrm'},AREATUNE=['belfry','glass','station'];
const MUS={on:null,buf:{},wait:{},want:'',bus:null};window.MUSIC=window.MUSIC||{};
/* what should be heard right now: a tune and how loud its second layer is */
function tuneNow(){if(mode==='title'||!$('menu').hidden)return['title',0];const a=AREATUNE[clamp(RUN&&!practice?areaOf(RUN.phase==='fight'||RUN.phase==='camp'||RUN.phase==='tale'||RUN.phase==='cross'?Math.max(1,RUN.lvl):RUN.lvl):Math.min(2,place),0,2)];
 if(mode==='battle'){const b=G.boss&&BOSSTUNE[G.boss.id];if(b&&G.on){/* the wyrm has a tune of its own in the air, and nothing at all while it swallows the clock */if(b==='wyrm')return G.boss.fly?['wyrm2',0]:G.boss.cl&&G.boss.cl.n==='turn'?['',0]:[b,0];return[b,G.boss.phase>1?1:0]}return[a,G.on&&!b?1:0]}return[a,0]}
/* the tune that comes next is fetched ahead: the boss while you are in the shop before it */
const tuneNext=()=>mode==='camp'&&RUN&&kindOf(RUN.lvl+1)==='boss'?['bell','bloom','wyrm'][areaOf(RUN.lvl+1)]:mode==='battle'&&G.on&&G.boss&&G.boss.id==='duskwyrm'&&!G.boss.fly?'wyrm2':null;
function tuneLoad(n){if(!n||MUS.buf[n]||MUS.wait[n])return;MUS.wait[n]=1;const s=document.createElement('script');s.src='music/'+n+'.js';s.onerror=()=>{/* no file, or offline: asked again in a while */s.remove();setTimeout(()=>{MUS.wait[n]=0},15000)};
 s.onload=()=>{const l=window.MUSIC[n]||[];window.MUSIC[n]=null;s.remove();Promise.all(l.map(x=>ac.decodeAudioData(Uint8Array.from(atob(x),c=>c.charCodeAt(0)).buffer))).then(b=>{MUS.buf[n]=b;MUS.wait[n]=0;/* decoded music is big: only what plays, what is wanted and what is next stays */for(const k in MUS.buf)if(k!==n&&k!==(MUS.on&&MUS.on.n)&&k!==MUS.want)delete MUS.buf[k]},()=>{MUS.wait[n]=0})};document.head.append(s)}
const MUTED=.0001,fadeTo=(p,v,t)=>{const T=ac.currentTime;p.cancelScheduledValues(T);p.setTargetAtTime(Math.max(MUTED,v),T,t/3)};
function tuneStop(o,t){fadeTo(o.g.gain,0,t);for(const s of o.src)s.stop(ac.currentTime+t*2)}
function tuneStart(n,lift){const b=MUS.buf[n],g=ac.createGain(),T=ac.currentTime+.05,o={n,g,src:[],lay:[],lift:-1};g.gain.value=MUTED;g.connect(MUS.bus);b.forEach((x,i)=>{const s=ac.createBufferSource(),l=ac.createGain();s.buffer=x;s.loop=true;s.loopStart=.25;s.loopEnd=.25+TUNES[n][0];l.gain.value=i?lift||MUTED:1;s.connect(l).connect(g);s.start(T,.25);o.src.push(s);o.lay.push(l)});o.lift=lift;fadeTo(g.gain,1,n==='wyrm2'?.03:BOSSTUNE[G.boss&&G.boss.id]===n?.3:1.6);return o}
/* level: quieter under an ultimate, a little while a boss attacks, while the game is paused and after a defeat */
const musLevel=()=>mute||document.hidden?0:SET.mus*.9*(document.querySelector('dialog[open]')&&mode==='battle'?.4:G.ul?.45:G.on&&react.on&&G.boss&&BOSSTUNE[G.boss.id]?.72:/* the boss tunes are loud: room for the signal to parry */!$('over').hidden&&mode==='battle'?.5:1);
function musicTick(){if(!ac||ac.state!=='running')return;if(!MUS.bus){MUS.bus=ac.createGain();MUS.bus.gain.value=MUTED;MUS.bus.connect(out())}
 const lv=musLevel();if(Math.abs((MUS.lv??-1)-lv)>.001){fadeTo(MUS.bus.gain,lv,lv<(MUS.lv||0)?.25:.9);MUS.lv=lv}if(!SET.mus)return;
 const[n,lift]=tuneNow();if(!n){if(MUS.on){tuneStop(MUS.on,.5);MUS.on=null}tuneLoad(MUS.want='wyrm2');return}MUS.want=n;tuneLoad(n);if(MUS.buf[n])tuneLoad(tuneNext());
 const o=MUS.on;if(o&&o.n===n){if(o.lift!==lift&&o.lay[1]){fadeTo(o.lay[1].gain,lift,lift?1.2:2.6);o.lift=lift}return}
 if(o&&(MUS.buf[n]||o.n!==AREATUNE[areaOf(RUN?RUN.lvl:1)])){tuneStop(o,MUS.buf[n]?1.2:2);MUS.on=null}if(MUS.buf[n])MUS.on=tuneStart(n,lift)}
setInterval(()=>{try{musicTick()}catch(e){console.warn('music',e)}},200);
