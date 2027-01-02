/* ---------- the boss: a hung bell with two chained fists ---------- */
const B={x:305,sway:0,lean:0,flash:0,f:[{x:264,y:158},{x:346,y:158}],glow:.4,gl:[0,0],/* for its entrance and its end: how far it hangs above its place, eye shut, chain broken, light */dy:0,shut:0,cut:0,dim:1};
const REST=[{x:264,y:158},{x:346,y:158}];
/* whichever boss is up */
const drawBoss=(s,t,id=G.boss.id)=>{id==='duskwyrm'?drawWyrm(s,t):id==='perennial'?drawPerennial(s,t):drawBell(s,t);if(id!=='duskwyrm')bossCut(s)};
function drawBell(s,t){const live=s===bspr&&mode==='battle',top=58+(live?B.dy:0),h=92,shut=live&&B.shut,hang=G.boss.falter?14:Math.sin(t*1.1)*2,cx=y=>B.x+B.sway+Math.sin(t*(G.boss.falter?5:1.3))*(G.boss.falter?.05:.018)*(y-top)+B.lean*(y-top)/h;
 const chain=(x0,y0,x1,y1,sag)=>{const n=Math.max(3,Math.hypot(x1-x0,y1-y0)/5|0);for(let i=0;i<=n;i++){const k=i/n,x=lerp(x0,x1,k),y=lerp(y0,y1,k)+Math.sin(k*Math.PI)*sag;i%2?s.ell(x,y,1.6,2.6,C.iron):s.ell(x,y,2.8,1.6,C.iron)}};
 const T=top+hang*.4,sh=[[cx(T+34)-27,T+36],[cx(T+34)+27,T+36]];
if(!(live&&B.cut))chain(B.x+B.sway*.4,Math.min(0,T-30),cx(T),T-6,0);chain(...sh[1],B.f[1].x,B.f[1].y,G.busy?0:10);
 const cl=cx(T+h)+Math.sin(t*2)*9;s.cap(cx(T+h),T+h-6,cl,T+h+9,2,2,C.iron);s.ell(cl,T+h+12,5.5,5.5,C.brass);
 s.ell(cx(T)-0,T-4,6,6,C.bell.slice(1));s.ell(cx(T),T-4,2.6,2.6,[INK,INK,INK]);
 for(let y=0;y<=h;y++){const f=y/h,w=f<.16?Math.sqrt(1-(1-f/.16)**2)*21:21+9*(f-.16)+15*Math.max(0,(f-.62)/.38)**2.2,c=cx(T+y);
  for(let x=-Math.floor(w);x<=w;x++){let k=x/w,v=1.5+k*1.9-(k>.78?1.3:0)-f*.35+((x+y)&1?.22:-.22);if((y>20&&y<23)||(y>58&&y<62)||y>h-3)v-=1.2;if(y===23||y===62||y===h-6)v+=1;s.px(Math.round(c+x),Math.round(T+y),C.bell[clamp(Math.round(v),0,4)])}}
 for(let i=-2;i<=2;i++)s.ell(cx(T+40)+i*9.5,T+72,2.2,3.2,C.bell);
 const ph=G.boss.phase,hot=C.hot[(Math.sin(t*(4+ph*3))>0?1:0)+(B.glow>.7?1:0)];
 const cr=[[-4,8],[3,18],[-3,27],[5,36],[0,46],[8,56],[3,66],[11,76],[7,91]].slice(0,[0,5,7,9][ph]);for(let i=1;i<cr.length;i++){s.line(cx(T+cr[i-1][1])+cr[i-1][0],T+cr[i-1][1],cx(T+cr[i][1])+cr[i][0],T+cr[i][1],hot,1+ph);if(ph>1&&i%2)s.line(cx(T+cr[i][1])+cr[i][0],T+cr[i][1],cx(T)+cr[i][0]-9,T+cr[i][1]+6,hot)}
 const ex=cx(T+40)-9,ey=T+40;if(G.boss.falter||shut){s.line(ex-6,ey-1,ex+5,ey+1,INK,2)}else{s.ell(ex,ey,7.5,ph>1?5.5:4,[INK,INK,INK]);s.ell(ex-2,ey,2.6,ph>1?3.6:2.6,C.hot)}
 for(const i of[1,0]){if(i===0)chain(...sh[0],B.f[0].x,B.f[0].y,G.busy?0:10);const f=B.f[i],m=B.gl[i]?(B.gl[i]===3?GOLD:B.gl[i]===2?RED:WHT):C.bell.slice(1,4);
  s.ell(f.x+6,f.y-3,6,6,C.iron);s.ell(f.x,f.y,10,9,m);for(let k=0;k<4;k++)s.cap(f.x-9+(k===0||k===3?1:0),f.y-6+k*4,f.x-3,f.y-6+k*4,2.2,2.2,m);s.ell(...sh[i],4,4,C.brass)}}
