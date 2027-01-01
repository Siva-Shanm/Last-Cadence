/* The weaving town: the moon is up, the looms are still going, and the cloth hangs between the towers like roads of light */
{const{S,C0,ramp,glow,sm,fill,blob,tube,line,feather,orb,tassel,along,bayer}=A3;
const K={ink:ramp('#0b0a1e','#15163a','#232a5c','#3d4a8c','#6f84c8'),plum:ramp('#1a0e34','#34195a','#562a84','#8448b0','#c48ae6'),rose:ramp('#3a1038','#6c1c54','#aa3068','#e05c7c','#ffaaa4'),teal:ramp('#0c2a3c','#12505c','#1f8480','#4cc0a4','#b4f4d0'),
 gold:ramp('#4a2222','#94501f','#d88c2e','#fbca5c','#fff2b4'),pale:ramp('#54477c','#9a88b8','#cfc0de','#f2e6f4','#ffffff'),silk:ramp('#7a3450','#c0586a','#f09a7c','#ffd49a','#fff4d4'),steel:ramp('#333a68','#6272a8','#a0b4dc','#dceaff','#ffffff'),
 lamp:glow('#ff7a3c','#ffae48','#ffdc84','#fffbe6'),cyan:glow('#1fb0c0','#58e0d8','#b0fff0','#f2ffff'),pink:glow('#d8347c','#ff6c9c','#ffb8c8','#fff0f4')};
const k1=c=>[c,c,c],P0=(x,y)=>(u,v)=>[x+u,y-v],put=(p,l)=>l.map(q=>p(...q));
/* woven patterns: u across, v along, both in pixels */
const WV={zig:(u,v,a)=>{const z=(v+Math.abs(((u%12)+12)%12-6))%12;return a[z<3?0:z<6?1:z<7?3:2]},diam:(u,v,a)=>{const z=Math.abs(((u%10)+10)%10-5)+Math.abs(((v%10)+10)%10-5);return a[z<2?3:z<4?1:z<5?0:2]},bar:(u,v,a)=>{const z=((v%14)+14)%14;return a[z<2?3:z<6?1:z<8?0:z<9?3:2]}};globalThis.KTN={K,k1,P0,put,WV};
/* ---------- the place ---------- */
function roofs(){const s=new Spr(LW,H);let z=4711;const r=()=>(z=z*16807%2147483647)/2147483647,L=hex('#ffce74');
 const tower=(x,wd,h,lean,I)=>{const top=152-h,f=y=>lean*((152-y)/h)**1.6;for(let y=top;y<154;y++)for(let i=0;i<wd;i++)s.px(x+i+f(y),y,I[i>wd*.68?2:i<wd*.35?0:1]);
  const rh=wd*1.9+r()*10,e=wd/2+2.5,cx=x+wd/2+f(top);for(let k=0;k<rh;k++){const q=(k/rh)**1.5*e,bx=cx+lean*.35*(1-k/rh)*1.6;for(let i=-Math.round(q);i<=q;i++)s.px(bx+i,top-rh+k,I[i>q*.4?2:0])}for(let k=0;k<5;k++)s.px(cx+lean*.56,top-rh-k,I[1]);
  for(let y=top+5;y<146;y+=9)for(let i=2;i<wd-2;i+=4)if(r()>.5)for(let k=0;k<4;k++)s.px(x+i+f(y),y+k,L);return[cx,top]};
 const A=ramp('#3f2f7c','#54408f','#7d60b0');for(let x=-4;x<LW;){const wd=7+r()*6|0,near=Math.abs(x-LO-206);tower(x,wd,(near<60?22:40)+r()*(near<60?18:46),(r()-.5)*12,A);x+=wd+r()*7}
 s.g.putImageData(s.im,0,0);return s.c}
function lanes(){const s=new Spr(LW,H),I=ramp('#17123a','#261c56','#3c2c78','#5c469e','#8a70c8'),L=hex('#ffe09a'),L2=hex('#ffb24e');let z=8123;const r=()=>(z=z*16807%2147483647)/2147483647;
 /* a crooked house: each floor wider than the one below, beams, lit windows */
 const house2=(x,w0,fl,g)=>{let y=154,cx=x,wd=w0;for(let f=0;f<fl;f++){const h=27+(f*7%3)*3;cx+=g*(f?2.4:0);const a=cx-wd/2;for(let j=0;j<h;j++)for(let i=0;i<wd;i++){const edge=i<2||i>wd-3||j<2||Math.abs((i-wd/2)-(f&1?1:-1)*(j-h/2)*.6)<1&&i>wd*.66;s.px(a+i,y-j,edge?I[i<wd/2?3:2]:I[i>wd*.7?0:1])}
   for(let i=-3;i<wd+3;i++){s.px(a+i,y-h+1,I[4]);s.px(a+i,y-h+2,I[2]);s.px(a+i,y-h+3,I[0])}
   const n=Math.max(1,Math.round(wd/15));for(let q=0;q<n;q++){const u=a+wd*(q+.5)/n-3.5,on=r()>.22;for(let j=0;j<12;j++)for(let i=0;i<8;i++){const round=j>9&&(i===0||i===7);if(round)continue;s.px(u+i,y-7-j,on?(i===3||i===4||j===6?I[2]:j>6?L:L2):I[0])}for(let i=-1;i<9;i++)s.px(u+i,y-6,I[4])}y-=h;wd+=5}
  const rh=34,e=wd/2+6;for(let k=0;k<rh;k++){const q=(k/rh)**1.35*e;for(let i=-Math.round(q);i<=q;i++)s.px(cx+g*(rh-k)*.35+i,y-rh+k+1,(k%5===0)?I[3]:I[i<-q*.2?2:i>q*.4?0:1])}for(let k=0;k<9;k++)s.px(cx+g*rh*.36,y-rh-k,I[3]);s.ell(cx+g*rh*.36,y-rh-9,1.6,1.6,k1(hex('#d8a060')));return[cx,y]};
 house2(74,34,4,-1);house2(118,22,3,1);house2(398,25,3,-1);house2(446,38,4,1);
 /* roads of cloth, hung from tower to tower */
 const road=(a,b,sag,wd,pal,pat,sd)=>{const P=[];for(let i=0;i<=60;i++){const k=i/60;P.push([lerp(a[0],b[0],k),lerp(a[1],b[1],k)+S(k*Math.PI)*sag+S(k*17+sd)*1.3])}for(const[x,y,nx,ny,k,d]of along(P,.4)){const w=wd*(1+S(d*.07+sd)*.12);for(let u=-w;u<=w;u+=.45){const e=Math.abs(u)>w-1.5,c=WV[pat](u+50,d,pal),sh=S(d*.07+sd)*.5-u/w*.4;s.px(x+nx*u,y+ny*u,e?pal[3]:sh<-.45?pal[0]:c)}if(d%5<.4)for(let q=0;q<4;q++)s.px(x+nx*(w+q),y+ny*(w+q),pal[2])}};
 const g=(...a)=>a.map(hex);road([36,34],[232,-16],38,7,g('#a8406a','#e0647c','#ffa884','#ffdc9c'),'zig',1);road([500,26],[250,-18],46,8,g('#5a3a9c','#8a58c8','#c08ae8','#ffd28c'),'diam',2);road([70,70],[134,56],10,4,g('#2a7488','#48a8a4','#90e0c0','#f4f0b0'),'bar',4);road([474,76],[394,66],12,5,g('#b04a50','#f08a5c','#ffc078','#fff0b8'),'zig',5);
 /* long banners hanging straight down */
 const drop=(x,y,l,wd,pal,pat)=>{for(let j=0;j<l;j++)for(let i=0;i<wd;i++){const o=S(j*.09+x)*1.4;s.px(x+i+o,y+j,i===0||i===wd-1?pal[3]:S(j*.09+x+i*.5)<-.75?pal[0]:WV[pat](i+50,j,pal))}for(let i=0;i<wd;i+=2)for(let q=0;q<5;q++)s.px(x+i+S(l*.09+x)*1.4,y+l+q,pal[2])};
 drop(150,-4,84,11,g('#6a3aa0','#9a58cc','#cc8cf0','#ffd890'),'diam');drop(376,-4,92,12,g('#a83a64','#e06078','#ffa080','#ffe4a4'),'bar');drop(362,-4,62,8,g('#2a7488','#48a8a4','#90e0c0','#f4f0b0'),'zig');
 s.g.putImageData(s.im,0,0);return s.c}
function eaves(){const c=document.createElement('canvas');c.width=LW;c.height=H+40;const g=c.getContext('2d');g.filter='blur(3px)';g.fillStyle='#080618';g.fillRect(0,0,24,300);g.fillRect(LW-22,0,40,300);for(const[x,d]of[[24,1],[LW-22,-1]]){g.beginPath();g.moveTo(x-d*6,26);g.lineTo(x+d*56,38);g.lineTo(x+d*50,30);g.lineTo(x+d*14,-20);g.lineTo(x-d*20,-20);g.fill();g.beginPath();g.moveTo(x,120);g.lineTo(x+d*14,118);g.lineTo(x+d*14,126);g.lineTo(x,130);g.fill()}return c}
addPlace('town',{sun:[206,84],motes:['#ffcf7a','#c0a0ff'],art:()=>[roofs(),lanes(),eaves()],br:'vec3(1.,.75,.62)*.026',
bg:`uniform sampler2D far,mid;uniform vec2 d;uniform float phase;uniform vec2 sun;
vec4 lay(sampler2D s,vec2 p){return texture2D(s,vec2((p.x+${LO}.)/${LW}.,1.-p.y/225.));}
void main(){vec2 p=floor(vec2(vUv.x*400.,(1.-vUv.y)*225.))+.5;vec2 s=p-d*.92;float y=clamp(s.y/152.,0.,1.);
 vec3 k=mix(vec3(.022,.026,.14),vec3(.06,.06,.30),smoothstep(0.,.40,y));k=mix(k,vec3(.22,.11,.46),smoothstep(.28,.66,y));k=mix(k,vec3(.56,.20,.52),smoothstep(.58,.88,y));k=mix(k,vec3(.95,.42,.48),smoothstep(.84,1.04,y));
 float st=h1(floor(s));if(st>.9935)k+=mix(vec3(.7,.8,1.2),vec3(1.2,.9,.7),fract(st*911.))*(1.-y*1.1)*(.4+.6*sin(t*1.8+s.x*3.));
 vec2 rv=vec2(s.x*.010-s.y*.006,s.y*.03+s.x*.004);float w1=fbm(vec2(rv.x*1.3+t*.012,rv.y*2.2));float band=exp(-pow((s.y-34.-sin(s.x*.018+t*.05)*14.-w1*26.)/13.,2.));k+=vec3(.16,.14,.50)*band*(.5+w1);k+=vec3(.50,.20,.45)*band*band*w1*.7;
 vec2 cp=vec2(s.x*.011+t*.007,s.y*.06);float cl=fbm(cp+fbm(cp*1.6)*1.2),cu=fbm(cp+vec2(.02,-.16));k=mix(k,mix(vec3(.10,.06,.30),vec3(.95,.55,.66),smoothstep(-.02,.14,cl-cu)),smoothstep(.54,.74,cl)*smoothstep(1.05,.45,y)*smoothstep(.15,.5,y)*.62);
 float ds=length(s-sun);k+=vec3(.95,.55,.50)*exp(-ds/44.)*.45;
 k=floor(k*16.+bay(p))/16.;
 if(ds<43.){vec2 m=(s-sun)/43.;float cr=fbm(m*2.4+7.);vec3 mo=mix(vec3(.98,.62,.48),vec3(1.30,1.04,.74),smoothstep(.60,.40,cr));mo*=.82+.26*smoothstep(1.,-.8,dot(m,vec2(.7,.6)));mo=mix(mo,vec3(1.35,.80,.56),smoothstep(.90,1.,length(m))*.6);k=mix(k,floor(mo*12.+bay(p))/12.,1.);}
 vec4 q=lay(far,p-d*.75);float lit=step(.95,q.r)*step(.7,q.g)*step(q.b,.6);k=mix(k,mix(q.rgb*q.rgb*1.25+vec3(.34,.12,.26)*y*y,vec3(1.5,.95,.42)*(.75+.25*sin(t*2.+p.x*3.)),lit),q.a);
 k=mix(k,vec3(.62,.28,.56),smoothstep(112.,152.,p.y)*.50*(.45+fbm(vec2(p.x*.02-t*.04,p.y*.06))));
 q=lay(mid,p-d*.4);lit=step(.98,q.r)*step(.6,q.g)*step(q.b,.64);float cloth=step(.55,max(q.r,q.g))*(1.-lit);float sh=.92+.14*sin(p.x*.09-t*1.6+p.y*.05);k=mix(k,mix(mix(q.rgb*q.rgb*1.3,q.rgb*q.rgb*.74*sh+vec3(.03,.01,.07),cloth),mix(vec3(1.5,.75,.28),vec3(1.7,1.25,.62),step(.8,q.g))*(.9+.1*sin(t*3.+floor(p.x*.1))),lit),q.a);
 gl_FragColor=vec4(max(k,0.),1.);}`,
main:[['vec3(.17,.07,.17),vec3(.30,.12,.22)','vec3(.05,.05,.17),vec3(.11,.10,.30)'],['min(rf,vec3(1.25,.95,.7))*fr*vec3(.86,.60,.66)','min(rf,vec3(1.25,1.,.9))*fr*vec3(.52,.50,.78)'],['vec3(1.5,.85,.45)','vec3(1.2,.9,.66)'],['vec3(1.2,.66,.42)','vec3(.66,.34,.60)'],['vec3(.98,.50,.42)','vec3(.40,.28,.66)'],['vec3(1.,.55,.32)*ray','vec3(.8,.58,.55)*ray'],['vec3(1.25,.66,.36)','vec3(1.15,.84,.66)'],['vec3(.80,.62,.80),vec3(1.02,.86,.84)','vec3(.72,.72,.96),vec3(1.02,.97,1.02)'],['vec3(.95,.48,.42)','vec3(.40,.28,.66)'],['vec3(.62,.26,.36)','vec3(.22,.16,.46)'],['vec3(.045,.016,.05)','vec3(.018,.014,.055)']]});

/* ---------- who works there ---------- */
/* the small one: a jumping spider, round as a ball of yarn, and about as soft */
CAST.spider={wide:22,glow:.6,draw(s,x,y,t){const b=Math.abs(S(t*2))*1.6,p=P0(x,y);
  const leg=(a,f,i)=>{const w=S(t*4+i*1.9)*.8;tube(s,sm(put(p,[a[0],[a[1][0],a[1][1]+b+w],a[2]].map((q,n)=>n?q:[q[0],q[1]+b])),0,8),[3.4,1.5],f?K.plum.slice(0,4):K.plum,{pat:(k,u,d)=>{const z=d%9;return z<3.2&&k>.2?(f?K.gold[1]:K.gold[u<0?3:2]):z<4&&k>.2?K.rose[f?0:1]:null}})};
  leg([[-6,14],[-19,31],[-29,0]],1,1);leg([[4,14],[3,33],[-3,0]],1,2);leg([[10,14],[24,34],[24,0]],1,3);leg([[14,14],[34,31],[37,0]],1,4);
  /* the ball: threads wound in three directions */
  const c=p(17,25+b),R0=16.5;fill(s,sm([...Array(14)].map((_,i)=>{const a=i/14*6.283;return[c[0]+C0(a)*R0*(1+S(i*5)*.02),c[1]+S(a)*R0*.95]})),(X,Y)=>{const u=(X-c[0])/R0,v=(Y-c[1])/R0,r=Math.hypot(u,v),q=Math.sqrt(Math.max(0,1-r*r)),zone=u*.8+v*.9>.42?2:u*-.7+v*.8>.35?1:0,d=zone===0?(u*.5+v*1.1)*15-q*5:zone===1?(u*1.1-v*.5)*15+q*4:(u*.3-v*1.2)*14+q*5,w=((d%3)+3)%3,m=[K.rose,K.silk,K.rose][zone],l=.62-u*.34-v*.42+(w<1?-.26:w>2?.05:.16);return m[clamp(Math.floor(l*5+(bayer(X,Y)-.5)*.4),0,4)]});
  line(s,sm([p(31,17+b),p(39,15+b),p(44,8),p(40,3),p(48,1.5),p(58,2+S(t*2))],0),K.rose[3]);
  /* furry front half */
  for(let i=0;i<20;i++){const a=i*18;feather(s,p(-7+C0(a)*3,19+b),a+S(t*2+i)*3,13.4+(i*7%3),2.6,[K.plum[0],K.plum[1],K.plum[2],K.plum[3]])}
  blob(s,put(p,[[-20,20+b],[-17,29+b],[-7,32+b],[3,28+b],[6,18+b],[-1,9+b],[-13,9+b]]),K.plum,{b:.12});
  for(const[u,v,a]of[[-15,30,-150],[-10,32,-168],[-4,32,170],[1,30,150]])feather(s,p(u,v+b-2),a,8,2,[K.plum[1],K.plum[2],K.plum[3],K.plum[4]]);
  leg([[-9,12],[-25,24],[-21,0]],0,5);leg([[2,11],[9,24],[11,0]],0,6);
  /* fangs under a soft moustache, four eyes */
  for(const u of[-13,-7])feather(s,p(u,11+b),u<-10?-8:8,8,2.3,[K.gold[1],K.gold[2],K.gold[3],K.gold[4]]);for(let i=0;i<5;i++)feather(s,p(-16+i*3,14+b),-20+i*10,6.5,2,[K.pale[1],K.pale[2],K.pale[3],K.pale[4]]);
  for(const[u,v,r]of[[-14,20,4.4],[-5,20,4.4],[-19,24,1.8],[1.4,24.4,2.2]]){s.ell(...p(u,v+b),r+1,r+1,k1(K.plum[0]));orb(s,p(u,v+b),r,r>3?[K.ink[1],hex('#1c5a7c'),K.cyan[0],K.cyan[1]]:[K.cyan[0],K.cyan[1]]);if(r>3){s.ell(...p(u-1.3,v+1.6+b),1.2,1.2,k1(K.cyan[3]));s.px(...p(u+1.6,v-1.8+b),K.cyan[2])}}},lights:[[-10,20,26,'#58e0d8',.1]]};

/* the middle one: a cloth streamer that learned to swim */
CAST.koi={wide:30,glow:.5,draw(s,x,y,t){const p=P0(x,y),w=k=>S(t*2.2-k*5.2)*(2+k*13),sp=k=>[-36+k*84,58+w(k)+S(t*.9)*3+k*k*8],P1=[...Array(25)].map((_,i)=>p(...sp(i/24))),r=k=>k<.1?10+k*58:lerp(15.8,7.2,((k-.1)/.9)**.9);
  const ribbon=(k0,a,l,wd,m,ph,n=12)=>{const o=sp(k0),C=[];for(let i=0;i<=n;i++){const k=i/n,g=a*Math.PI/180;C.push(p(o[0]+C0(g)*l*k+S(t*2.4-k*4+ph)*3*k,o[1]+S(g)*l*k+S(t*2.2-k*5+ph)*6*k))}for(const[X,Y,nx,ny,k,d]of along(C,.4)){const ww=wd*(.45+S(Math.min(1,k*1.2)*2.2)*.8)*(k>.55?1-((k-.55)/.45)**1.6*.93:1);for(let u=-ww;u<=ww;u+=.45)s.px(X+nx*u,Y+ny*u,Math.abs(u)>ww-1?m[4]:d%8<1.4?m[1]:m[u<0?3:2])}};
  /* far fins, tail streamers */
  ribbon(.28,248,30,5,K.plum,2);for(const[a,l,ph,m]of[[28,44,0,K.rose],[6,54,.8,K.gold],[-16,50,1.6,K.rose],[-38,36,2.4,K.plum]])ribbon(.97,a,l,5.4,m,ph);
  ribbon(.22,70,30,6.5,K.rose,.4);ribbon(.42,58,28,6,K.plum,1);
  /* body: every scale a stitched patch */
  for(const[X,Y,nx,ny,k,d]of along(P1,.35)){const ww=r(k);for(let u=-ww;u<=ww;u+=.4){const v=u/ww,lit=-(nx*.55+ny*.85)*v,sz=8.5,row=Math.floor(d/sz),e=d/sz-row,q=Math.asin(clamp(v,-1,1))*ww/7+(row&1?.5:0)+40,cq=Math.abs(q%1-.5)*2,edge=e>1-cq*cq*.75-.16&&e<=1-cq*cq*.75+.02,id=(Math.floor(q)+row*2)%3,belly=v>.5,T=m=>m[clamp(Math.floor((.5+lit*.52)*5+(bayer(X+nx*u|0,Y+ny*u|0)-.5)*.5),0,4)];
    let c=T(k>.62?K.plum:k>.36?K.rose:id?K.rose:K.silk);if(belly)c=T(K.silk);if(edge)c=(belly?K.silk:K.gold)[lit>.2?3:2];if(k<.2)c=K.pale[clamp(Math.floor((.62+lit*.5)*5),0,4)];if(k>.19&&k<.225||k<.035)c=K.gold[clamp(Math.floor((.6+lit*.5)*5),0,4)];s.px(X+nx*u,Y+ny*u,c)}}
  /* open mouth: a brass hoop, dark and warm inside */
  const m0=p(...sp(0));s.ell(m0[0]-.5,m0[1],4.2,10.6,K.gold.slice(1,4));s.ell(m0[0]-1,m0[1],2.7,8.6,k1(K.plum[0]));s.ell(m0[0]-1,m0[1]+2.5,1.8,4.4,[K.lamp[0],K.lamp[0],K.lamp[1]]);
  const e=p(sp(.11)[0],sp(.11)[1]+4);s.ell(...e,5.6,5.6,K.gold.slice(1,4));s.ell(...e,4.2,4.2,k1(INK));orb(s,e,3.2,K.lamp);
  for(const g of[6,-6])line(s,sm([p(-38,58+w(0)+g+S(t*.9)*3),p(-50,54+g+S(t*2)*3),p(-56,44+g+S(t*2-1)*4)],0),K.gold[3],1);
  ribbon(.3,-62,34,7,K.silk,1.4)},lights:[[-36,58,34,'#ffae48',.2]]};

/* the heavy one: a porcupine with a back full of needles */
CAST.quill={wide:36,glow:.6,draw(s,x,y,t,o){const b=S(t*1.5)*.8,p=P0(x,y),fl=(o.up||0)*.3+.5+.5*S(t*1.1),heads=[K.rose,K.gold,K.teal,K.pale,K.plum];
  /* needles, three rows, thread still through some of them */
  const need=(u,v,a,l,i,far)=>{const q=p(u,v+b),e=pt(q,a,l),m=far?K.steel.slice(0,3):K.steel.slice(1,5),h=heads[i%5],g=S(t*2+i)*.6;s.cap(...q,...pt(q,a+g,l),1.5,1,m);const z=pt(q,a+g,l);if(i%3===0){s.ell(...z,2.9,2.9,far?h.slice(0,3):h.slice(2,5))}else{/* eye of the needle */s.ell(...pt(q,a+g,l-2),2,2,m);s.px(...pt(q,a+g,l-2),INK);if(i%3===1&&!far){const c=pt(q,a+g,l-2);line(s,sm([c,[c[0]+7,c[1]+4+S(t*2+i)*2],[c[0]+10+S(t*1.5+i)*3,c[1]+13]],0),h[3])}}};
  for(let i=0;i<15;i++){const k=i/14;need(lerp(-16,36,k),lerp(42,22,k**1.8),lerp(206,98,k)+(fl-.5)*10*(k-.4),47+S(k*3.1)*9,i*2+1,1)}
  tube(s,[p(20,14),p(22,2)],[7,5],K.ink.slice(0,3));tube(s,[p(-14,14),p(-15,2)],[6,4.6],K.ink.slice(0,3));
  blob(s,put(p,[[-30,20+b],[-24,36+b],[-6,46+b],[18,44+b],[36,30+b],[38,14],[26,6],[-18,6],[-30,12]]),K.ink,{b:-.05});
  for(let i=0;i<15;i++){const k=i/14;need(lerp(-18,35,k),lerp(38,16,k**1.9),lerp(214,102,k)+(fl-.5)*14*(k-.4),39+S(k*3.1)*8,i*3+(i&1),0)}
  for(let i=0;i<12;i++){const k=i/11;need(lerp(-19,28,k),lerp(33,18,k**1.6),lerp(222,110,k)+(fl-.5)*16*(k-.4),26+S(k*3.1)*6,i*2,0)}
  /* an embroidered saddle along the side */
  blob(s,put(p,[[-19,31+b],[-4,33+b],[16,28+b],[31,16+b],[28,8],[6,7],[-16,9]]),(X,Y,fx,fy)=>fy>.9?K.gold[3]:fy<.1?K.gold[4]:WV.diam(X-x+100,Y-y+100,fx>.66?[K.plum[1],K.rose[1],K.plum[0],K.gold[2]]:[K.plum[2],K.rose[2],K.plum[1],K.gold[3]]));for(let u=-14;u<29;u+=5)tassel(s,p(u,7+b*.5),5,K.gold.slice(2,5),k1(K.gold[3]),S(t*1.5)*1);
  for(const u of[-20,14]){tube(s,[p(u,13),p(u-1,3)],[6.6,5],K.ink,{b:.1});for(let i=-1;i<2;i++)feather(s,p(u-3+i*3.4,4),-70,5,1.5,K.steel.slice(1))}
  /* face: short, blunt, pale stripe, and a ruff of fringe */
  for(let i=0;i<7;i++)feather(s,p(-23+i*.6,36-i*3+b),-165+i*24,13,3.2,[K.pale[0],K.pale[1],K.pale[2],K.pale[3]]);
  blob(s,put(p,[[-46,16+b],[-42,26+b],[-32,33+b],[-20,29+b],[-18,16+b],[-27,9+b],[-41,10+b]]),K.ink,{b:.2});blob(s,put(p,[[-46,17+b],[-41,25+b],[-32,31+b],[-28,30+b],[-36,22+b],[-41,16+b]]),K.pale,{b:.2});
  s.ell(...p(-46,16+b),3,2.6,k1(K.rose[2]));s.px(...p(-47,17+b),K.rose[4]);s.ell(...p(-22,32+b),3.6,3.6,K.ink.slice(1,4));s.ell(...p(-22.5,31.6+b),1.8,1.8,k1(K.rose[2]));
  s.ell(...p(-32,20+b),3.3,3.1,k1(INK));orb(s,p(-32,20+b),2.5,K.lamp);s.line(...p(-36,22+b),...p(-28,24.6+b),K.ink[0],2);line(s,sm(put(p,[[-43,12+b],[-36,12+b],[-31,14+b]]),0),INK)},lights:[[-32,20,24,'#ffae48',.12]]};

/* first elite: a peacock. Every feather of the fan is a woven panel, and the whole fan can change colour */
CAST.peacock={wide:26,glow:.5,draw(s,x,y,t,o){const b=S(t*1.5)*.8,p=P0(x,y),op=o.up??1,c=p(10,42+b);
  const panel=(a,l,wd,i,m,eye)=>{const ax=a*Math.PI/180,dx=S(ax),dy=C0(ax),P1=[],n=12;for(let k=0;k<=n;k++){const q=k/n,w=wd*(q<.3?q*.9+.1:.37+S((q-.3)/.7*Math.PI*.94+.02)*.5+(q-.3)*.35)*(q>.93?.62:1);P1.push([q*l,w])}const poly=[...P1.map(([d,w])=>[c[0]+dx*d+dy*w,c[1]+dy*d-dx*w]),...P1.slice().reverse().map(([d,w])=>[c[0]+dx*d-dy*w,c[1]+dy*d+dx*w])];
   fill(s,poly,(X,Y,fx)=>{const u=(X-c[0])*dy-(Y-c[1])*dx,v=(X-c[0])*dx+(Y-c[1])*dy,q=v/l,lim=P1[clamp(Math.round(q*n),0,n)][1],e=Math.abs(u)>lim-1.3;if(e||q>.965)return K.gold[q>.5?3:2];if(Math.abs(u)<.6&&q<.66)return K.gold[4];const ch=(Math.floor((v-Math.abs(u)*.9)/4)%2+2)%2,dk=u>0?0:1;return m[clamp((ch?1:2)+dk+(q>.55?0:-1)+(q>.9?-1:0),0,4)]});
   const z=pt(c,a,l*.76),R1=wd*.56;s.ell(...z,R1+1.4,R1+1.4,K.gold.slice(1,4));s.ell(...z,R1,R1,k1(m[0]));s.ell(...z,R1*.74,R1*.74,k1(eye[0]));s.ell(...pt(z,a+180,1),R1*.48,R1*.48,k1(eye[1]));s.ell(...pt(z,a+180,1.6),R1*.24,R1*.24,k1(eye[3]))};
  const sets=[[K.teal,K.cyan],[K.plum,K.pink],[K.rose,K.lamp]],N=11;
  for(let i=0;i<N-1;i++){const k=(i+.5)/(N-1);panel(lerp(262,84,k)+S(t*1.2+i*.5)*1.4,78,8,i,K.ink,[K.plum[2],K.plum[3],0,K.pink[2]])}
  for(let i=0;i<N;i++){const k=i/(N-1),q=sets[i%2?1:0];panel(lerp(258,88,k)+S(t*1.2+i*.5+1)*1.6,67,9.4,i,q[0],q[1])}
  for(let i=0;i<7;i++){const k=i/6;panel(lerp(238,104,k)+S(t*1.2+i*.5+2)*1.6,42,7.4,i,sets[2][0],sets[2][1])}
  /* legs */
  for(const[u,f]of[[6,1],[-2,0]]){tube(s,[p(u,28),p(u+3,15),p(u,2)],[2.6,1.2],f?K.gold.slice(0,3):K.gold);for(const g of[-7,-3,4])tube(s,[p(u,2),p(u+g,0)],[1.2,.7],K.gold)}
  /* folded wing, body, and a long neck */
  for(const[a,l]of[[74,26],[84,30],[94,26]])feather(s,p(8,36+b),a,l,4,K.plum);
  blob(s,put(p,[[-15,40+b],[-9,50+b],[6,50+b],[21,42+b],[24,34+b],[12,26+b],[-4,25+b],[-14,31+b]]),K.ink,{b:.1});for(let j=2;j>=0;j--)for(let i=0;i<5;i++)feather(s,p(-6+i*4+j*4,44-j*4-i*.6+b),62+i*3,13+j*3,3.4,j===1?K.teal:j?K.plum:K.ink);
  const nk=sm(put(p,[[-6,38+b],[-17,48+b],[-16,63+b],[-9,76+b],[-15,88+b]]),0);tube(s,nk,k=>lerp(9.5,4.2,k**.7),K.teal,{b:.06,pat:(k,u,d)=>{const e=(d%5)/5,cq=Math.abs(((u*2.2+(Math.floor(d/5)&1?.5:0)+9)%1)-.5);return e>1-cq*1.3?(u<0?K.teal[4]:K.teal[2]):k<.12?K.gold[u<0?4:2]:null}});
  for(let i=0;i<5;i++){const a=-60+i*24;feather(s,p(-9,42+b),a,12,3,K.gold)}
  blob(s,put(p,[[-24,88+b],[-20,94+b],[-12,94+b],[-8,88+b],[-13,82+b],[-20,83+b]]),K.teal,{b:.12});fill(s,sm(put(p,[[-22,91+b],[-37,84+b],[-33,83.4+b],[-22,85+b]]),1,4),K.gold,{b:.1});fill(s,put(p,[[-23,90+b],[-10,92+b],[-12,86+b],[-21,87+b]]),K.pale,{b:.2});s.line(...p(-22,88.6+b),...p(-12,90+b),INK,2);s.line(...p(-19,88.8+b),...p(-15,89.4+b),K.pink[2]);s.px(...p(-17,89+b),K.pink[3]);
  for(let i=0;i<6;i++){const a=212-i*17+S(t*2+i)*2,q=p(-15,93+b),e=pt(q,a,17-Math.abs(i-2)*1);line(s,[q,e],K.gold[3]);s.ell(...e,2.3,2.3,(i&1?K.pink:K.cyan).slice(1,4))}},lights:[[10,80,80,'#58e0d8',.10],[10,60,50,'#ff6c9c',.10]]};

/* second elite: two dancers on one cloth. Cut one loose and the other falls out of step */
CAST.pair={wide:40,glow:.55,draw(s,x,y,t,o){const p=P0(x,y),A=S(t*1.3);
  const cloth=(C,wd,m,ph,a=0,z=1)=>{const Q=sm(C,0,10),all=along(Q,.4);for(const[X,Y,nx,ny,k,d]of all){if(k<a||k>z)continue;const tw=S(k*9+t*1.4+ph),w=wd*(.42+Math.abs(tw)*.62);for(let u=-w;u<=w;u+=.45){const e=Math.abs(u)>w-1.2;s.px(X+nx*u,Y+ny*u,e?K.gold[3]:tw>0?WV.zig(u+40,d,[m[1],m[2],m[3],K.gold[4]]):m[u<0?1:0])}}};
  const one=(cx,by,g,m,tr,hi,mk,ph)=>{const b=S(t*1.3+ph)*1.2,f=(u,v)=>p(cx+g*u,by+v+b),sw=S(t*1.3+ph-.8)*3,F=l=>l.map(q=>f(...q));
   /* legs: standing on one, the other drawn up */
   if(hi){tube(s,sm(F([[2,30],[-9,23],[-4,10],[-7,2]]),0),[4.6,1.6],m.slice(0,4));tube(s,sm(F([[3,30],[14,26],[23,14],[30,11]]),0),[4.8,1.5],m)}else{tube(s,sm(F([[2,30],[11,20],[19,8],[25,1]]),0),[4.8,1.8],m.slice(0,4));tube(s,sm(F([[-1,30],[-10,20],[-7,8],[-10,1]]),0),[5,1.8],m)}
   /* wrapped skirt of long panels */
   for(const[u,a,l]of[[6,58,34],[4,38,35],[1,18,33],[-3,-6,30],[-5,-30,27]]){const q=f(u,36),an=(a+sw*2)*g;feather(s,q,an,l,7,[tr[0],tr[1],tr[2],tr[3]],K.gold[3],g*sw)}
   blob(s,F([[-7,54],[-8,46],[-5,38],[6,38],[7,47],[6,55]]),m,{b:.1});fill(s,F([[-7,43],[7,43],[6.4,36],[-6.4,36]]),K.gold,{b:.05});line(s,F([[-6,53],[4,44]]),tr[4],2);
   /* arms thrown wide, sleeves like wings, a fan in the front hand */
   const sl=(a,c,e,bb)=>{fill(s,sm(F([a,c,[e[0],e[1]+2],[e[0]+(e[0]<a[0]?2:-2),e[1]-13-sw],[c[0]+(e[0]<a[0]?4:-3),c[1]-7]]),1,6),tr,{b:bb});line(s,F([[e[0],e[1]+2],[e[0]+(e[0]<a[0]?2:-2),e[1]-13-sw]]),K.gold[3],2);s.ell(...f(e[0]+(e[0]<a[0]?-2:2),e[1]),2,2,K.pale.slice(1,4))};
   sl([5,53],[13,57],[25,64+sw],-.12);sl([-6,53],[-15,54],[-24,50-sw],.14);
   {const q=f(-26,50-sw),a0=-(hi?64:96)*g;for(let i=-4;i<=4;i++)feather(s,q,a0+i*13,20,3.8,i&1?[tr[0],tr[1],tr[2],tr[4]]:[K.gold[0],K.gold[1],K.gold[2],K.gold[4]],K.pale[4])}
   /* head: a long fox mask, ears, a braid that flies */
   tube(s,sm(F([[3,66],[14,70+sw*.5],[22,62+sw],[32,64+sw*2]]),0),[3.4,.8],mk?K.ink.slice(1).concat([K.cyan[2]]):K.pale,{pat:(k,u,d)=>d%7<1.4?K.gold[3]:null});tube(s,F([[0,54],[-1,60]]),[2.6,2.6],K.ink.slice(0,3));
   s.ell(...f(0,66),7,7,mk?K.ink.slice(0,3):K.pale.slice(0,3));const M=mk?K.ink.slice(1).concat([K.cyan[2]]):K.pale;for(const[u,z]of[[4.5,5],[-3.5,1.5]]){fill(s,F([[u-4,69],[u+4,67],[u+z,86]]),[M[1],M[2],M[3]]);fill(s,F([[u-1.5,70],[u+2,69.4],[u+z*.8,79]]),k1(mk?K.teal[1]:K.rose[2]));s.line(...f(u+z,86),...f(u+z*.8,81),mk?K.cyan[1]:K.ink[1],2)}
   blob(s,F([[7,69],[-1,73],[-7,69],[-19,61.6],[-18,59.6],[-7,58.4],[1,57.5],[9,63]]),M,{b:mk?.25:.22});fill(s,F([[-9,66.6],[-3,69.6],[-3.6,66.6]]),k1(INK));s.line(...f(-7.6,67),...f(-4,68.4),(mk?K.cyan:K.pink)[2]);line(s,F([[-1,66],[-5,62],[-11,61]]),mk?K.cyan[1]:K.rose[3]);s.ell(...f(-18,61.4),1.2,1,k1(INK));s.ell(...f(-1,71.6),1.2,1.2,k1(K.gold[3]))};
  const L=[p(-66,34+A*3),p(-54,60),p(-38,88+A*3),p(-12,90+A*2),p(2,66),p(-2,40),p(8,20),p(32,14),p(56,26),p(72,48),p(66,76),p(76,100+A*3),p(92,106+A*4)];
  cloth(L,6.2,K.plum,0,.0,.36);
  one(36,30,-1,K.ink.slice(1).concat([K.cyan[2]]),K.teal,1,1,2);one(-26,0,1,K.plum,K.rose,0,0,0);
  cloth(L,6.2,K.plum,0,.34,1)},lights:[[0,50,70,'#ff9ac0',.1]]};

/* the boss: whoever weaves the evening. The gown is the sky, and the hem is the last light of the day */
CAST.weaver={boss:1,wide:84,glow:.5,draw(s,x,y,t,o){const b=S(t*.9)*1.4,p=P0(x,y),hub=p(0,112+b),RR=58,rot=t*4;
  /* the great wheel, strung like a loom */
  for(let i=0;i<72;i++){const a=i*5+rot,pl=S(t*2.6+i*.7);s.line(...pt(hub,a,17),...pt(hub,a+14,RR),i%6?(pl>.8?K.silk[3]:K.plum[2]):K.gold[3])}
  for(const[R1,w,m]of[[RR,4,K.gold],[RR-6,1,K.gold],[40,1,K.plum],[28,1,K.plum]])for(let a=0;a<360;a+=.35){const q=a*Math.PI/180,l=.5+.5*C0(q+.8-Math.PI);for(let k=0;k<w;k++)s.px(hub[0]+C0(q)*(R1+k),hub[1]+S(q)*(R1+k),m[clamp(Math.floor((l*.8+(k===w-1?.3:k?0:.1))*5),w>1?1:2,4)])}
  for(let i=0;i<24;i++){const a=i*15+rot,q=pt(hub,a,RR+2);if(i%4===0){feather(s,q,a,15,3.6,K.gold,K.silk[4]);orb(s,q,3.2,i%8?K.pink:K.cyan,K.gold.slice(1,4))}else{s.cap(...q,...pt(q,a,5),1.5,.6,K.gold.slice(1,4))}}
  /* sleeves and arms: three on each side */
  const hand=(e,a,m)=>{for(let i=-1;i<=2;i++)tube(s,[e,pt(pt(e,a+i*16,4),a+i*22,4.4)],[1.3,.6],m);s.ell(...e,2.6,2.4,m.slice(1,4))};
  const arm=(sh,el,ha,g,a,far,i)=>{const sw=S(t*1.1+i)*2,S1=p(sh[0],sh[1]+b),E1=p(el[0],el[1]+b+sw*.5),H1=p(ha[0],ha[1]+b+sw),m=far?[K.ink,K.plum][i&1]:K.plum;
   /* threads from the fingers to the wheel */
   for(let q=-1;q<2;q++)i>1?line(s,sm([pt(H1,a+q*16,7),p(ha[0]+g*(9+q*3),ha[1]*.5+6),p(ha[0]*.82+g*(i>3?-4:14)+q*6,i>3?20:12)],0),q?K.silk[2]:K.silk[4]):line(s,[pt(H1,a+q*14,7),pt(hub,Math.atan2(H1[0]-hub[0],H1[1]-hub[1])*57.3+q*13,RR)],q?K.silk[3]:K.lamp[2]);
   const L1=sm([S1,E1,H1],0,10);tube(s,L1,k=>lerp(7,3.4,k),m,{b:far?-.12:.1});
   /* a long open sleeve hanging from the forearm */
   const d=[p(el[0]*.8+ha[0]*.2,el[1]-4+b),p(ha[0]-g*-1,ha[1]+3+b+sw),p(ha[0]+g*3,ha[1]-9+b),p(ha[0]-g*1+sw,ha[1]-30+b),p(ha[0]-g*9+sw,ha[1]-25+b),p(el[0]*.9,el[1]-12+b)];fill(s,sm(d,1,7),(X,Y,fx,fy)=>{const u=g<0?fx:1-fx;if(u<.11)return K.gold[3];const v=1-fx*.6-fy*.5+S(X*.55+Y*.12)*.1;if(h1(X,Y)>.985)return K.pale[4];return m[clamp(Math.floor(v*5+(bayer(X,Y)-.5)*.6),0,4)]});
   tube(s,[p(ha[0]-g*6,lerp(el[1],ha[1],.8)+b+sw),H1],[2.3,1.8],K.pale);for(const q of[0,3])s.ell(...p(ha[0]-g*(3+q),lerp(ha[1],el[1],.1+q*.03)+b+sw),2.5,2.5,K.gold.slice(2,5));hand(H1,a,K.pale)};
  const h1=(X,Y)=>{const v=S(X*127.1+Y*311.7)*43758.5;return v-Math.floor(v)};
  arm([12,92],[38,108],[56,136],1,160,1,0);arm([-12,92],[-38,110],[-58,138],-1,-160,1,1);arm([13,88],[48,90],[76,104],1,120,1,2);arm([-13,88],[-48,92],[-78,108],-1,-118,0,3);
  /* long hair falling behind */
  for(let i=0;i<11;i++){const k=i/10-.5;feather(s,p(k*12,120+b),k*70+S(t*1.2+i)*3,62-Math.abs(k)*18,5,[K.ink[0],K.ink[1],K.ink[1],K.ink[3]],0,k*26)}
  /* the gown: night at the shoulder, evening at the hem */
  const sky=ramp('#0e1030','#1a1c52','#33267a','#5a318f','#8c3f98','#c4508c','#ee7478','#ffa468','#ffd27c'),gown=sm(put(p,[[-9,98+b],[9,98+b],[18,90+b],[20,74],[17,60],[28,42],[52,22],[86,8],[96,0],[50,-3],[0,-4],[-52,-3],[-100,0],[-88,8],[-54,23],[-29,42],[-17,60],[-20,74],[-18,90+b]]),1,8);
  fill(s,gown,(X,Y,fx,fy)=>{const u=X-x,v=y-Y,wv=S(u*.05+t*.5)*3+S(u*.13)*1.6,q=clamp((92-v+wv)/92,0,1),ang=u/(14+Math.max(0,62-v)*1.15),fold=S(ang*7.5+S(v*.06)*.4);if(v<3.4&&v>1.2)return K.gold[4];if(v<=1.2)return K.gold[2];
   if(v<12&&v>=3.4){const z=(Math.abs(((u+200)%12)-6)+(v-3.4)*.9);if(z<4.4)return K.ink[1];if(z<5.6)return K.gold[3]}
   const st=h1(X,Y);if(q<.62&&st>.984-.0*q)return st>.993?K.pale[4]:K.pale[2];let n=q**1.15*8.4+fold*.75+(fx<.3?.35:fx>.75?-.45:0)+(bayer(X,Y)-.5)*.9;return sky[clamp(Math.round(n),0,8)]});
  /* constellations sewn on with gold */
  for(const C of[[[-12,70],[-18,56],[-8,48],[-22,38],[-38,32]],[[8,66],[15,50],[28,44],[22,32],[44,26]],[[-4,42],[4,34],[-3,26]]]){for(let i=1;i<C.length;i++)line(s,[p(...C[i-1]),p(...C[i])],K.silk[2]);for(const c of C){const q=p(...c),z=S(t*2+c[0])>.2?2:1;s.px(...q,K.lamp[3]);for(let k=1;k<=z;k++)for(const[a,d]of[[k,0],[-k,0],[0,k],[0,-k]])s.px(q[0]+a,q[1]+d,K.lamp[2])}}
  /* moon clasp, collar, sash */
  fill(s,sm(put(p,[[-17,64],[17,64],[17,57],[0,54],[-17,57]]),1,5),K.gold,{b:.08});{const q=p(0,60);orb(s,q,4.6,K.cyan,K.gold.slice(2,5))}for(const[u,l]of[[-5,34],[5,30]]){const C=sm(put(p,[[u*.4,56],[u,44],[u*1.8+S(t*1.1)*2,56-l]]),0);tube(s,C,[2,3],K.rose,{pat:(k,w,d)=>d%8<1.4?K.gold[3]:null});tassel(s,C[C.length-1],8,K.gold.slice(2,5),k1(K.gold[4]))}
  for(const g of[-1,1]){fill(s,sm(put(p,[[g*2,98+b],[g*13,100+b],[g*30,108+b],[g*24,94+b],[g*16,84+b],[g*5,86+b]]),1,6),K.rose,{b:g<0?.15:-.1});line(s,sm(put(p,[[g*2,98+b],[g*13,100+b],[g*30,108+b],[g*24,94+b],[g*16,84+b],[g*5,86+b]]),1,6),K.gold[3])}
  for(const c of[[0,88,5],[-7,91,2.6],[7,91,2.6]])orb(s,p(c[0],c[1]+b),c[2],c[2]>3?K.lamp:K.pink,K.gold.slice(1,4));
  /* near arms: cross in front, holding the shuttle */
  arm([14,84],[40,70],[58,76],1,100,0,4);arm([-14,84],[-40,70],[-62,78],-1,-96,0,5);
  /* neck and head: a still, pale face with its eyes almost shut */
  const la=S(t*.7)*2.2*Math.PI/180,h=(u,v)=>p(u*C0(la)-v*S(la),114+b+v*C0(la)+u*S(la));tube(s,[p(0,96+b),h(0,-6)],[3.4,3.2],K.pale,{b:-.2});
  /* crown: crescent and pins */
  for(let i=-5;i<=5;i++){const a=180+i*17,q=h(0,8),l=30-Math.abs(i)*1.6+(i%2?-6:0);s.cap(...q,...pt(q,a,l),1.3,.8,K.gold.slice(1,4));const e=pt(q,a,l);i%2?s.ell(...e,2,2,K.rose.slice(2,5)):feather(s,pt(e,a+180,2),a,9,2.3,K.gold)}
  blob(s,[h(-11,2),h(-12,12),h(-6,19),h(6,19),h(12,12),h(11,2),h(8,-8),h(-8,-8)],K.ink,{b:-.05});
  for(const g of[-1,1]){tube(s,sm([h(g*3,15),h(g*14,18),h(g*22,28),h(g*19,40)],0),[3.6,.8],K.gold,{b:g<0?.15:0});for(const[v,l]of[[2,13],[6,9]]){const q=h(g*(12+(v===6?3:0)),v);line(s,[q,[q[0]+S(t*1.4)*1.2,q[1]+l]],K.gold[3]);s.ell(q[0]+S(t*1.4)*1.2,q[1]+l,1.5,2,K.cyan.slice(0,3))}}
  blob(s,[h(-8,11),h(0,14),h(8,11),h(8.4,3),h(5,-6),h(0,-10),h(-5,-6),h(-8.4,3)],K.pale,{b:.24});
  fill(s,[h(-8,12),h(0,8),h(8,12),h(5,16),h(-5,16)],K.ink,{b:.1});orb(s,h(0,11.4),2.6,K.cyan,K.gold.slice(2,5));
  for(const g of[-1,1]){line(s,sm([h(g*6.4,3.6),h(g*4,2),h(g*1.8,3)],0,4),K.ink[0],2);line(s,[h(g*5.4,2.4),h(g*2.6,1.9)],K.lamp[2]);s.px(...h(g*4,-.8),K.lamp[1]);s.px(...h(g*4,-2.4),K.lamp[1])}s.line(...h(-1,-5),...h(1,-5),K.rose[2]);s.px(...h(0,-6),K.rose[3]);s.px(...h(0,-1.4),K.pale[1]);
  /* loose thread of light on the floor */
  for(let i=0;i<14;i++){const k=(t*.16+i*.071)%1,q=p(-100+i*14.5+S(i*5)*6,2+k*70);s.px(...q,K.lamp[i%3+1])}},lights:[[0,112,90,'#ffb878',.16],[0,20,90,'#ff9a6a',.14]]};
}
