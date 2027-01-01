/* The last station: violet dusk, amber lamps, a platform where everybody still waits for a train that never left */
{const{S,C0,ramp,glow,sm,fill,blob,tube,line,feather,orb,tassel,rim,along,bayer}=A3;
const K={coal:ramp('#0d0a18','#1a1530','#2c2448','#453a66','#6d5f92'),vio:ramp('#1d1236','#33205a','#50358a','#7a58b8','#b096e6'),wine:ramp('#260a22','#4a1236','#7a2048','#b23c5c','#ee7e84'),
 cream:ramp('#6a4c6e','#a5839a','#d8b9b4','#f6e2cc','#fffaf0'),brass:ramp('#4a2420','#8a4a26','#cf8632','#f6c45c','#fff0b0'),fur:ramp('#4a3a6c','#7a6a9c','#a99ac6','#d6cae2','#fff8f2'),hair:ramp('#1e1428','#3a2440','#5e3c58','#8a5f6c','#c8988a'),teal:ramp('#10283c','#1c4a5c','#2f7a80','#5cb4a4','#b8ecd0'),
 amber:glow('#ff8a2c','#ffb648','#ffe08a','#fffbe4'),red:glow('#c81e30','#ff4a3c','#ffa078','#fff0dc'),steam:ramp('#4a3a78','#7460a4','#a892cc','#d8c8ea','#fdf6ff')};
const k1=c=>[c,c,c];
const P0=(x,y)=>(u,v)=>{const a=QP.lean*Math.PI/180,c=C0(a),z=S(a);u*=1+QP.sq*.35;v*=1-QP.sq;return[x+u*c-v*z,y-v*c-u*z]},put=(p,l)=>l.map(q=>p(...q));globalThis.KST={K,k1,P0,put};
/* ---------- the place ---------- */
function gable(){const s=new Spr(LW,H),c=[LO+178,64],I=ramp('#231640','#3a2462','#5c3c88'),L=hex('#ffd27a');
 /* hills and a far town with its lights still on */
 for(let x=0;x<LW;x++){const h=14+S(x*.021)*7+S(x*.057+2)*4+S(x*.13)*1.5;for(let y=152-h;y<154;y++)s.px(x,y,hex('#5b3474'));}
 let z=77;const r=()=>(z=z*16807%2147483647)/2147483647;for(let i=0;i<60;i++){const x=r()*LW|0;s.px(x,147-r()*12|0,L)}
 for(let x=10;x<LW;x+=9+r()*16){const wd=3+r()*4|0,h=18+r()*16|0;for(let y=152-h;y<154;y++)for(let i=0;i<wd;i++)s.px(x+i,y,hex('#4a2a68'));{const e=wd/2+1,rh=r()>.72?13:5;for(let k=0;k<rh;k++)for(let i=-Math.round(e*k/rh);i<=e*k/rh;i++)s.px(x+wd/2-.5+i,152-h-rh+k,hex('#43245f'))}if(r()>.4)s.px(x+1,152-h+4,L);if(r()>.5)s.px(x+2,152-h+9,L)}
 /* the great fan window, every bar running out from the clock */
 const arc=(R0,R1,c0,w)=>{for(let a=-8;a<=188;a+=.16){const q=a*Math.PI/180,X=c[0]+C0(q)*R0,Y=c[1]+34-S(q)*R1;for(let k=0;k<w;k++)s.px(X+C0(q)*k,Y-S(q)*k,c0[k===0?2:k===w-1?0:1])}};
 for(let i=0;i<=24;i++){const q=(i*7.5)*Math.PI/180,a=[c[0]+C0(q)*33,c[1]-S(q)*33],b=[c[0]+C0(q)*216,c[1]+34-S(q)*150];s.line(...a,...b,I[i%3?0:1],i%3?1:2)}
 arc(92,66,I,2);arc(142,100,I,2);arc(206,146,I,7);arc(222,156,[I[0],I[0],I[1]],3);
 for(let i=0;i<=40;i++){const q=i*4.5*Math.PI/180;s.ell(c[0]+C0(q)*214,c[1]+34-S(q)*151.5,1.3,1.3,k1(hex('#8a60b0')))}
 for(const g of[-1,1])for(let y=92;y<154;y++)for(let k=0;k<12;k++)s.px(c[0]+g*210+k-6,y,I[k<3?2:k>8?0:1]);
 /* the clock: a second before twelve */
 for(let a=0;a<360;a+=.5){const q=a*Math.PI/180;for(let k=29;k<36;k++)s.px(c[0]+C0(q)*k,c[1]-S(q)*k,hex(k<31?'#c88a4a':k<33?'#5c3060':k<35?'#3a1e4c':'#8a5a80'))}
 const ink=hex('#4a2038');for(let i=0;i<12;i++){const q=i*30*Math.PI/180,o=i%3?25:22;s.line(c[0]+S(q)*o,c[1]-C0(q)*o,c[0]+S(q)*28,c[1]-C0(q)*28,ink,i%3?1:2)}
 s.line(c[0],c[1]+3,c[0]-1,c[1]-15,ink,2);s.line(c[0]+1,c[1]+3,c[0]-1,c[1]-15,ink,2);s.line(c[0],c[1]+5,c[0]-2,c[1]-24,ink,1);s.ell(...c,2.5,2.5,k1(ink));
 s.g.putImageData(s.im,0,0);return s.c}
function platform(){const s=new Spr(LW,H),I=ramp('#150c2a','#241442','#3c2464','#5e3f8c','#8d68b4'),L=hex('#ffdc8c'),L2=hex('#ffb04c');let z=991;const r=()=>(z=z*16807%2147483647)/2147483647;
 const box=(x,y,wd,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<wd;i++)s.px(x+i,y+j,typeof c==='function'?c(i,j):c)};
 /* a sleeping train along the far platform */
 const car=(x,wd)=>{box(x,112,wd,36,(i,j)=>j<2?I[3]:j<5?I[2]:j>32?I[0]:j===22||j===24?hex('#8a5a5c'):I[1]);box(x+2,108,wd-4,4,I[2]);box(x+6,106,wd-12,2,I[1]);for(let i=6;i<wd-9;i+=12){const on=r()>.16;box(x+i,118,7,12,on?L2:I[0]);if(on){box(x+i,118,7,5,L);s.px(x+i+3,122,L2)}box(x+i-1,117,9,1,I[3]);box(x+i+3,118,1,12,I[1]);if(on&&r()>.45){s.ell(x+i+3,127,2,3,k1(I[1]));s.ell(x+i+3,123,1.4,1.4,k1(I[1]))}}for(let i=8;i<wd-4;i+=wd/4.2)s.ell(x+i,149,4,4,[I[0],I[0],I[2]])};
 car(20,70);car(92,64);car(324,76);car(402,100);
 /* columns with iron lace */
 const col=x=>{for(let y=0;y<154;y++)for(let i=-3;i<=3;i++)s.px(x+i,y,I[i<-1?3:i>1?0:1]);for(const[y,h,k]of[[142,12,6],[138,4,4],[46,3,5],[20,4,6],[92,2,4]])for(let j=0;j<h;j++)for(let i=-k;i<=k;i++)s.px(x+i,y+j,I[j===0?4:i<0?2:1]);
  for(const g of[-1,1]){const A=[];for(let i=0;i<=14;i++){const q=i/14*Math.PI/2;A.push([x+g*(4+(1-C0(q))*40),44-S(q)*32])}line(s,A,I[2],2);line(s,A.map(([a,b])=>[a,b-1]),I[3]);for(const[a,b,R1]of[[14,24,7],[26,16,4.5],[9,36,3.5]])for(let q=0;q<7;q+=.12)s.px(x+g*a+C0(q)*R1,b+S(q)*R1,I[2])}};
 /* the roof edge: scalloped boards */
 box(0,0,LW,9,(i,j)=>I[j>7?0:j<2?0:1]);for(let x=0;x<LW;x++){const h=5*Math.abs(S(x*Math.PI/12));for(let j=0;j<h+2;j++)s.px(x,9+j,j>h?I[3]:I[1])}
 for(const x of[40,132,388,484])col(x);
 /* lamps */
 for(const[x,y]of[[86,40],[436,40],[338,26]]){line(s,[[x,8],[x,y-9]],I[3]);fill(s,[[x-8,y],[x+8,y],[x+3,y-7],[x-3,y-7]],I);s.ell(x,y+3,5,5,[L2,L,L])}
 /* benches, cases nobody came back for, a signal */
 for(const[x,wd]of[[152,38],[300,30]]){box(x,138,wd,3,I[3]);box(x,129,wd,2,I[3]);box(x,133,wd,1,I[2]);for(const i of[2,wd-4]){box(x+i,128,2,25,I[1])}}
 for(const[x,y,a,b,c]of[[200,144,16,9,0],[203,137,10,7,1],[372,141,14,12,1],[60,140,18,13,0],[64,133,11,7,1]]){box(x,y,a,b,(i,j)=>j===0?I[4]:i===0?I[3]:c?hex('#4c2446'):I[2]);box(x+3,y,1,b,I[0]);box(x+a-4,y,1,b,I[0]);box(x+a/2-2|0,y-2,4,1,I[3])}
 s.g.putImageData(s.im,0,0);return s.c}
function pillars(){const c=document.createElement('canvas');c.width=LW;c.height=H+40;const g=c.getContext('2d');g.filter='blur(3px)';g.fillStyle='#0c0618';g.fillRect(0,0,26,300);g.fillRect(0,18,40,10);g.fillRect(LW-24,0,40,300);g.fillRect(LW-40,18,50,10);g.fillRect(0,-10,LW,18);g.beginPath();g.moveTo(26,70);g.quadraticCurveTo(30,20,90,8);g.lineTo(26,8);g.fill();g.beginPath();g.moveTo(LW-24,70);g.quadraticCurveTo(LW-30,20,LW-90,8);g.lineTo(LW-24,8);g.fill();return c}
addPlace('station',{sun:[178,64],motes:['#ffb060','#d8b0ff'],art:()=>[gable(),platform(),pillars()],br:'vec3(1.,.66,.5)*.032',
bg:`uniform sampler2D far,mid;uniform vec2 d;uniform float phase;uniform vec2 sun;
vec4 lay(sampler2D s,vec2 p){return texture2D(s,vec2((p.x+${LO}.)/${LW}.,1.-p.y/225.));}
void main(){vec2 p=floor(vec2(vUv.x*400.,(1.-vUv.y)*225.))+.5;vec2 s=p-d*.92;float y=clamp(s.y/152.,0.,1.);
 vec3 k=mix(vec3(.050,.030,.16),vec3(.17,.075,.36),smoothstep(0.,.36,y));k=mix(k,vec3(.44,.15,.50),smoothstep(.25,.62,y));k=mix(k,vec3(.95,.34,.44),smoothstep(.55,.84,y));k=mix(k,vec3(1.15,.68,.40),smoothstep(.80,1.02,y));
 if(s.y<96.&&h1(floor(s))>.9945)k+=vec3(.9,.85,1.1)*(1.-y*1.4)*(.45+.55*sin(t*2.+s.x*3.));
 vec2 cp=vec2(s.x*.010+t*.008,s.y*.055);float cl=fbm(cp+fbm(cp*1.6+t*.01)*1.2),cu=fbm(cp+vec2(.04,.18));float m=smoothstep(.50,.72,cl)*smoothstep(1.1,.3,y)*smoothstep(.05,.3,y);k=mix(k,mix(vec3(.15,.06,.30),vec3(1.05,.40,.52),smoothstep(-.03,.14,cl-cu)),m*.72);
 float ds=length(s-sun);k+=vec3(1.,.55,.28)*exp(-ds/40.)*.55;
 k=floor(k*16.+bay(p))/16.;
 vec2 fs=p-d*.75;float fd=length(fs-sun);k=mix(k,mix(vec3(1.55,1.05,.55),vec3(1.8,1.5,.98),step(fd,24.)),step(fd,30.));
 vec4 q=lay(far,fs);float lit=step(.95,q.r)*step(.7,q.g)*step(q.b,.6);k=mix(k,mix(q.rgb*q.rgb*1.5+vec3(.30,.10,.22)*y*y,vec3(1.5,.95,.45)*(.7+.3*sin(t*2.+p.x*3.)),lit),q.a);
 k=mix(k,vec3(.95,.42,.48),smoothstep(112.,152.,p.y)*.46*(.45+fbm(vec2(p.x*.02-t*.04,p.y*.06))));
 q=lay(mid,p-d*.4);lit=step(.95,q.r)*step(.6,q.g)*step(q.b,.62);k=mix(k,mix(q.rgb*q.rgb*1.35+vec3(.02,.0,.04),mix(vec3(1.6,.80,.30),vec3(1.9,1.45,.75),step(.8,q.g))*(.88+.12*sin(t*3.+floor(p.x*.1))),lit),q.a);
 gl_FragColor=vec4(max(k,0.),1.);}`,
main:[['vec3(.17,.07,.17),vec3(.30,.12,.22)','vec3(.085,.05,.17),vec3(.17,.10,.30)'],['min(rf,vec3(1.25,.95,.7))*fr*vec3(.86,.60,.66)','min(rf,vec3(1.35,1.,.8))*fr*vec3(.62,.50,.74)'],['vec3(1.5,.85,.45)','vec3(1.45,.9,.5)'],['vec3(1.2,.66,.42)','vec3(.95,.46,.52)'],['vec3(.98,.50,.42)','vec3(.66,.34,.62)'],['vec3(1.,.55,.32)*ray','vec3(1.,.62,.45)*ray'],['vec3(1.25,.66,.36)','vec3(1.25,.78,.46)'],['vec3(.80,.62,.80),vec3(1.02,.86,.84)','vec3(.76,.68,.92),vec3(1.03,.95,.98)'],['vec3(.95,.48,.42)','vec3(.62,.32,.62)'],['vec3(.62,.26,.36)','vec3(.34,.18,.44)'],['vec3(.045,.016,.05)','vec3(.026,.014,.055)']]});

/* ---------- who waits there ---------- */
/* the small one: a hare whose ears are two endless strips of tickets */
CAST.hare={wide:20,draw(s,x,y,t,o){const b=S(t*2.2)*.8,p=P0(x,y),j=QV(o,'leap'),ear=(p0,ph,far)=>{const C=[p0],wh=QV(o,far?'w2':'w1');for(let i=1;i<=9;i++){const k=i/9;C.push(far?[p0[0]+k*34,p0[1]-S(k*2.1+.2)*43+k*6+S(t*2.4-k*4+ph)*4*k]:[p0[0]+k*54,p0[1]-S(k*2.6+.2)*23+k*13+S(t*2.4-k*4+ph)*4.5*k]);if(wh){const L=C[i],W1=[p0[0]-k*(54+wh*26),p0[1]-S(k*3.1)*(far?26:12)*(1.3-wh)+k*10];C[i]=[lerp(L[0],W1[0],Math.min(1,wh)),lerp(L[1],W1[1],Math.min(1,wh))-S(Math.min(1,wh)*Math.PI)*k*40]}}
  const Q=sm(C,0,5),m=far?ramp('#7a4a3a','#b87848','#dca060'):ramp('#c8823c','#f2bc62','#ffe6a6');for(const[a,c,nx,ny,k,d]of along(Q)){const wd=1.6+S(Math.min(1,k*2.2)*1.57)*3.6;for(let o=-wd;o<=wd;o+=.5){const u=o/wd,e=Math.abs(u)>.72,dd=d%9;if(k>.955&&Math.abs(u)<(k-.955)*18)continue;const hole=Math.hypot(dd-4.5,o)<1.35,perf=dd<.6;s.px(a+nx*o,c+ny*o,hole?(far?m[0]:hex('#5a2e4a')):perf?m[0]:e?m[Math.floor(d/1.5)%2?0:1]:m[far?1:2])}}};
  ear(p(-11,40),1.2,1);
  /* tail: a bundle of stubs */
  for(const[a,l]of[[62,15],[84,17],[108,14]])feather(s,p(15,18),a+S(t*2+a)*5,l,3.2,K.brass);
  /* far legs */
  tube(s,[p(-5,17),p(-3-j*6,9+j*5),p(-5-j*15,1+j*10)],[3,1.8],K.fur,{b:-.3});tube(s,[p(13,12),p(9+j*9,4+j*3),p(1+j*26,1+j*3)],[4,2],K.fur,{b:-.3});
  blob(s,put(p,[[-15,19],[-14,29+b],[-5,32+b],[6,31+b],[16,25],[19,15],[14,7],[2,8],[-9,11]]),K.fur);
  /* haunch and long foot */
  blob(s,put(p,[[2,13],[5,22],[13,23],[18,14],[14,6],[5,5]]),K.fur,{b:.06});line(s,sm(put(p,[[2,12],[4,20],[10,23]]),0),K.fur[1]);tube(s,[p(13,5),p(5+j*15,2.2-j*1),p(-3+j*36,1.4-j*2)],[3,1.9],K.fur);
  tube(s,[p(-11,18),p(-12.5-j*8,9+j*5),p(-15-j*16,1.4+j*12)],[3.4,1.9],K.fur);
  /* chest ruff, conductor's collar */
  blob(s,put(p,[[-19,25+b],[-17,18],[-11,14],[-7,20],[-8,29+b]]),K.fur,{b:.25});
  /* head */
  blob(s,put(p,[[-29,33+b],[-26,39+b],[-19,43+b],[-12,41+b],[-9,35+b],[-13,30+b],[-22,29+b]]),K.fur,{b:.06});s.ell(...p(-14,34+b),3.4,3,k1(K.fur[2]));
  tube(s,sm(put(p,[[-19,28+b],[-13,27+b],[-7,31+b]]),0),[2.2,2.2],K.wine);s.ell(...p(-17,26+b),2,2,K.brass.slice(1,4));
  s.ell(...p(-21,37+b),2.9,2.9,k1(INK));s.ell(...p(-21,37+b),2.1,2.1,[K.amber[0],K.amber[1],K.amber[2]]);s.px(...p(-21.5,38+b),K.amber[3]);s.px(...p(-29,34+b),K.wine[3]);s.line(...p(-27,31+b),...p(-24,31+b),K.fur[0]);
  /* star punched in the forehead */
  for(const[a,c]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])s.px(...p(-16+a,39.5+c+b),K.amber[2]);
  ear(p(-14,41+b),0,0)},lights:[[-18,36,26,'#ffb04c',.12]],glow:.6};

/* the middle one: an owl whose eyes are signal lamps and whose wings are signal arms */
CAST.owl={wide:16,draw(s,x,y,t,o){const f=S(t*1.7),b=f*1.2,p=P0(x,y),up=o.up??.5+.5*S(t*.9);
  const wing=(sh,base,dir,n,len,lift,far)=>{for(let i=n-1;i>=0;i--){const k=i/(n-1),a=base+dir*(k*64)+f*2,l=len*(1-k*.4);feather(s,pt(sh,a,2),a,l,5.2-k,far?[K.vio[0],K.vio[0],K.vio[1],K.vio[2]]:[K.vio[0],K.vio[1],K.vio[2],K.vio[4]],far?K.cream[1]:K.cream[3],-dir*3)}
   for(let i=5;i>=0;i--){const k=i/5,a=base+dir*(k*58)+f*2;feather(s,sh,a,len*.56*(1-k*.4),4.6,[K.coal[1],K.coal[2],K.coal[3],K.vio[3]],0,-dir*2)}
   /* leading edge: the arm of the signal */
   const a=base-dir*3+f*2,e=pt(sh,a,len+9),n1=q=>pt(q,a+90,3.4),n2=q=>pt(q,a-90,3.4);fill(s,[n1(pt(sh,a,7)),n1(e),pt(e,a+180,4),n2(e),n2(pt(sh,a,7))],(X,Y)=>{const d=Math.hypot(X-sh[0],Y-sh[1]);return d>len-5&&d<len?K.cream[4]:far?K.wine[2]:K.wine[3]});line(s,[n1(pt(sh,a,7)),n1(e)],K.wine[4]);s.ell(...pt(sh,a,5),3.4,3.4,K.brass.slice(1,4))};
  wing(p(11,66+b),lerp(112,146,up),-1,10,50,0,0);
  /* tail fan and legs */
  for(const a of[-16,16,-8,8,0])feather(s,p(3,34+b),a+4,33,5.4,[K.vio[0],K.vio[0],K.vio[1],K.vio[3]],K.cream[2]);
  for(const u of[-7,5]){tube(s,[p(u,28+b),p(u-1,6)],[4,1.5],K.brass);for(const g of[-6,-2,3])tube(s,[p(u-1,5),p(u-1+g,.5)],[1.5,.9],K.brass)}
  /* body: feathers laid like slates */
  blob(s,put(p,[[-3,76+b],[-15,68+b],[-18,52+b],[-13,34+b],[-2,23+b],[10,32+b],[16,50+b],[14,67+b]]),(X,Y,fx,fy)=>{const r=Math.floor(fy*9),c=(X-x+(r&1?3:0)+60)%6,d=Math.abs(c-3)/3,e=(fy*9)%1,ed=e>1-d*.55-.12;const v=1-fx*.8-fy*.25;return ed?K.vio[v>.6?2:v>.3?1:0]:(fx<.62&&fx>.1?K.cream:K.vio)[clamp(Math.floor(v*5+(bayer(X,Y)-.5)*.6),0,4)]});
  wing(p(-12,65+b),-96-up*10,1,10,50,0,1);
  /* head */
  blob(s,put(p,[[-20,76+b],[-20,88+b],[-9,95+b],[7,95+b],[15,87+b],[14,75+b],[2,69+b],[-11,69+b]]),K.vio,{b:.05});
  for(const[u,a]of[[-15,-152],[9,152]]){feather(s,p(u,90+b),a,19,4.4,[K.brass[0],K.brass[1],K.brass[3],K.brass[4]]);feather(s,p(u+(u<0?4:-4),92+b),a*1.04,11,3,[K.vio[0],K.vio[1],K.vio[3],K.vio[4]])}
  for(const u of[3,-11]){for(let i=0;i<14;i++){const a=i*360/14;feather(s,p(u,81+b),a,9.4,1.9,[K.cream[1],K.cream[1+(u<0)],K.cream[2+(u<0)],K.cream[3]])}s.ell(...p(u,81+b),6.4,6.4,K.brass.slice(1,4));s.ell(...p(u,81+b),5,5,k1(INK))}
  orb(s,p(3,81+b),4.2,K.red);orb(s,p(-11,81+b),4.4,K.amber);for(const u of[3,-11])s.line(...p(u-5,86.4+b),...p(u+5,(u<0?84.6:87.4)+b),K.vio[1],2);
  fill(s,put(p,[[-7,78+b],[-2,78+b],[-5,70+b]]),K.brass);s.line(...p(-15,66+b),...p(8,66+b),K.brass[3],2);s.ell(...p(-4,64+b),3,3,K.brass.slice(2,5))},lights:[[-11,81,36,'#ffb04c',.14],[3,81,30,'#ff4a3c',.12]],glow:.5};

/* the heavy one: a shaggy ox that carries what everybody left behind */
CAST.ox={wide:40,draw(s,x,y,t){const b=S(t*1.3)*.9,p=P0(x,y),sw=S(t*1.3-.6)*1.4;
  const hairy=(P,base,len,seed)=>{/* hair: long locks with their own light */const Q=sm(P);fill(s,Q,(X,Y,fx,fy)=>{const wv=S(Y*.12+X*.21+seed)*2.2,l=(X+wv+200)%5.5/5.5,v=.86-fx*.42-fy*.5+(l<.22?-.3:l>.6?.1:0)+S(X*.9)*.04;return K.hair[clamp(Math.floor(v*5+(bayer(X,Y)-.5)*.5),0,4)]})};
  for(const[u,f]of[[-20,1],[20,1],[-28,0],[30,0]])fill(s,put(p,[[u-5,12],[u+5,12],[u+5.5,0],[u-6.5,0]]),f?k1(K.coal[0]):K.coal);
  /* luggage, straps, a lamp on a hook */
  const lean=S(t*1.3-.9)*.8,L=(u,v)=>p(u+lean*(v-60)*.04,v+b);
  const caseAt=(a,c,d,e,m,st,r=0)=>{const q=(u,v)=>L(u+(v-c)*r,v+(u-a)*-r*.6);fill(s,[q(a,c),q(d,c),q(d,e),q(a,e)],m,{v:(fx,fy)=>1-fx*.6-fy*.5});line(s,[q(a,e),q(d,e)],m[4]);line(s,[q(a,e),q(a,c)],m[3]);for(const k of st){const u=lerp(a,d,k);fill(s,[q(u-1.2,c),q(u+1.2,c),q(u+1.2,e),q(u-1.2,e)],[K.brass[1],K.brass[2]]);s.px(...q(u,(c+e)/2),K.brass[4])}for(const[u,v]of[[a,c],[d,c],[a,e],[d,e]])s.ell(...q(u,v),1.4,1.4,K.brass.slice(1,4))};
  caseAt(-12,62,36,80,K.wine,[.2,.8]);caseAt(-7,81,26,93,K.teal,[.25,.75],.02);
  {const q=L(8,101);s.ell(q[0],q[1]+6,13,3.4,K.cream.slice(0,3));fill(s,[L(-5,94),L(21,94),L(21,106),L(-5,106)],(X,Y,fx)=>Math.floor(fx*9)%2?K.cream[fx>.6?2:3]:K.vio[fx>.6?2:3]);s.ell(...L(8,106),14,3.6,K.cream.slice(2,5));line(s,[L(-6,103),L(22,103)],K.wine[3],2);s.ell(...L(8,109),3.4,1.8,K.wine.slice(2,5))}
  tube(s,sm([L(30,62),L(37,90),L(30,106)],0),[1.4,1.1],K.brass);{const q=L(30,98+S(t*2)*.5),g=S(t*1.6)*1.5;line(s,[L(30,106),[q[0]+g,q[1]-3]],K.brass[3]);fill(s,[[q[0]+g-4,q[1]],[q[0]+g+4,q[1]],[q[0]+g+1,q[1]-4],[q[0]+g-1,q[1]-4]],K.brass);orb(s,[q[0]+g,q[1]+4],4,K.amber);fill(s,[[q[0]+g-4,q[1]+9],[q[0]+g+4,q[1]+9],[q[0]+g+3,q[1]+7],[q[0]+g-3,q[1]+7]],K.brass)}
  /* far horn */
  tube(s,sm(put(p,[[-26,52+b],[-20,60+b],[-20,70+b],[-28,79+b]]),0),[4,.8],K.cream,{b:-.25});
  hairy(put(p,[[-32,46+b],[-24,62+b],[-6,69+b],[16,68+b],[36,58+b],[43,38+b],[42,14],[30,7],[0,6],[-28,8],[-37,26+b]]),0,0,0);
  /* fringe along the bottom */
  for(let i=0;i<22;i++){const u=-34+i*3.6,l=13+(i*7%5)*1.6,g=sw*(1+(i%3)*.3);feather(s,p(u,17+(i*5%4)),g*3-3,l,2.6,[K.hair[0],K.hair[1+(i%2)],K.hair[2+(i%2)],K.hair[i<12?4:3]])}
  /* a woven blanket under the load */
  blob(s,put(p,[[-16,66+b],[10,70+b],[36,61+b],[38,46+b],[10,48+b],[-15,48+b]]),(X,Y,fx,fy)=>{const a=(X-x+80)%8-4,z=Math.abs(a)+Math.abs((fy*3%1)*8-4);return fy>.9||fy<.1?K.brass[3]:z<2?K.amber[1]&&K.brass[4]:z<4?K.wine[3]:K.wine[fx>.6?1:2]});for(let u=-13;u<38;u+=6)tassel(s,p(u,47+b-(u>26?1:0)),6,K.brass.slice(2,5),k1(K.brass[3]),sw);
  /* head hangs low: dark face, pale muzzle, lamp eyes under a parted fringe */
  hairy(put(p,[[-52,26+b],[-52,40+b],[-42,53+b],[-27,54+b],[-20,40+b],[-24,22+b],[-36,12+b],[-48,14+b]]),0,0,2);
  blob(s,put(p,[[-51,38+b],[-44,43+b],[-34,42+b],[-31,30+b],[-35,16+b],[-44,10+b],[-54,13+b],[-56,22+b]]),K.coal.slice(0,4),{b:.12});
  blob(s,put(p,[[-57,19+b],[-54,24+b],[-44,24+b],[-38,18+b],[-40,10+b],[-48,7+b],[-56,11+b]]),K.fur,{b:-.04});
  for(const u of[-54,-46])s.ell(...p(u,18+b),1.5,1.2,k1(K.coal[0]));line(s,sm(put(p,[[-55,12+b],[-49,10.5+b],[-42,12+b]]),0),K.fur[0]);
  {const q=p(-50,14+b);for(let g=-.5;g<3.7;g+=.15)s.ell(q[0]+C0(g)*4,q[1]+S(g)*5,.8,.8,k1(K.brass[3]))}
  for(const u of[-49,-38]){s.ell(...p(u,32+b),3.2,2.6,k1(INK));s.ell(...p(u,32+b),2.3,1.8,[K.amber[1],K.amber[2],K.amber[3]]);s.line(...p(u-3.4,(u<-45?33.6:35)+b),...p(u+3.4,(u<-45?35:33.6)+b),K.coal[1],2)}
  for(let i=0;i<10;i++){const c=Math.abs(i-4.2);feather(s,p(-51+i*3,50+b-Math.abs(i-4)*.9),(i-4.2)*9+sw*2,11+c*3.1,2.5,[K.hair[0],K.hair[2],K.hair[3],K.hair[4]])}
  blob(s,put(p,[[-24,45+b],[-14,42+b],[-10,36+b],[-18,35+b],[-24,39+b]]),K.hair);
  /* near horn: one big curve, capped in brass */
  const H1=sm(put(p,[[-40,50+b],[-52,52+b],[-63,60+b],[-65,74+b],[-57,84+b]]),0);tube(s,H1,[5.4,1],K.cream,{pat:(k,u,d)=>k>.8?K.brass[u<-.3?4:u<.3?3:2]:k<.14?K.brass[u<-.3?4:u<.3?2:1]:d%7<1?K.cream[1]:null})},lights:[[30,96,40,'#ffb04c',.25]],glow:.55};

/* first elite: an engine in the shape of a warhorse. Shoulder and haunch are its driving wheels */
CAST.courser={wide:40,draw(s,x,y,t,o){const b=S(t*1.8)*.9,p=P0(x,y),hot=K.amber,arch=S(t*.9)*1.5;
  const fl0=QV(o,'fl'),flame=(q,a,l,w,i)=>{const g=S(t*(4+fl0*3)+i*1.3)*7;l*=1+fl0*.5;w*=1+fl0*.15;feather(s,q,a+g,l,w,[K.coal[1],K.coal[2],K.vio[2],K.vio[3]],0,S(t*3+i)*3);feather(s,q,a+g,l*.66,w*.66,[K.wine[1],K.wine[2],K.wine[3],K.red[1]],0,2);feather(s,q,a+g,l*.38,w*.5,[K.red[0],K.red[1],hot[1],hot[2]])};
  /* tail */
  for(let i=0;i<7;i++)flame(p(32,60+b-i),62+i*13,48-Math.abs(i-3)*4,5,i);
  let li=0;const run=QV(o,'run'),rph=QV(o,'rp'),leg=(P,r,m,bb,hoof)=>{const i=li++,fr=i===1||i===3,w=rph+[0,Math.PI,.7,Math.PI+.7][i],dx=S(w)*run*24,dy=Math.max(0,C0(w))*run*12+(fr?QV(o,'rear')*(i===1?22:12):0);P=P.map(([a,c],n)=>{const k=n/(P.length-1);return[a+dx*k*k-(fr?QV(o,'rear')*k*10:0),c+dy*k]});tube(s,sm(put(p,P),0,6),k=>lerp(r[0],r[1],Math.min(1,k*1.5)),m,{b:bb});const e=P[P.length-1];fill(s,put(p,[[e[0]-5,e[1]-3.4],[e[0]+4,e[1]-3.4],[e[0]+3,e[1]+3],[e[0]-2.6,e[1]+3]]),K.brass,{b:bb});const k=P[P.length-2];s.ell(...p(...k),r[1]+1.4,r[1]+1.4,K.brass.slice(1,4))};
  leg([[30,56+b],[30,40],[39,25],[35,9],[32,3.4]],[9,2.5],K.coal,-.28);leg([[-20,52+b],[-36,45],[-45,34],[-40,20],[-45,13]],[7.5,2.3],K.coal,-.28);
  /* barrel */
  const body=sm(put(p,[[-27,48+b],[-28,58+b],[-18,69+b],[-2,67+b],[14,65+b],[27,68+b],[36,58+b],[33,47+b],[20,43],[2,39],[-16,41]]));fill(s,body,K.coal,{b:.02});
  /* the fire behind its ribs */
  for(let i=0;i<6;i++){const u=-8+i*5,k=.5+.5*S(t*5+i*.9),Q=sm(put(p,[[u+1,61+b],[u-1.6,52+b],[u+.6,44]]),0);tube(s,Q,k2=>2.1*S(k2*Math.PI*.9+.2)+.3,[INK,INK,INK],{flat:1});tube(s,Q,k2=>1.5*S(k2*Math.PI*.9+.2),[hot[0],hot[0],hot[k>.5?2:1]],{flat:1})}
  line(s,sm(put(p,[[-16,67+b],[2,64+b],[24,66+b]]),0),K.brass[3],2);line(s,sm(put(p,[[-16,42.5],[2,40.5],[20,44]]),0),K.brass[2]);
  /* near legs */
  leg([[27,54+b],[21,40],[30,25],[26,9],[23,3.4]],[10,2.8],K.coal,.04);leg([[-20,50+b],[-22,36],[-23,24],[-22,9],[-24,3.4]],[8,2.7],K.coal,.04);
  /* mane first, then the arched neck over it */
  for(let i=0;i<10;i++){const k=i/9,q=p(lerp(-31,-5,k**1.15),lerp(101,70,k**1.5)+b+arch*(1-k)+S(k*3.1)*4);flame(q,150-k*48,37-Math.abs(k-.45)*16,4.6,i+4)}
  blob(s,put(p,[[-29,50+b],[-35,64+b],[-42,80+b+arch],[-40,92+b+arch],[-32,101+b+arch],[-22,97+b+arch],[-12,84+b+arch*.5],[-4,69+b],[-14,55+b]]),K.coal,{b:.05});
  /* plates down the neck */
  for(let i=0;i<5;i++){const k=i/4,a=[lerp(-41,-29,k),lerp(88,60,k)+b+arch*(1-k)],c=[lerp(-22,-6,k),lerp(95,70,k)+b+arch*(1-k)],Q=sm(put(p,[a,[lerp(a[0],c[0],.5)-1,lerp(a[1],c[1],.5)-4],c]),0);line(s,Q,K.brass[2]);line(s,Q.map(([u,v])=>[u,v-1]),K.coal[4])}
  /* driving wheels and the rod between them */
  const W1=p(-19,54+b),W2=p(26,54+b),wa=t*1.4+QV(o,'ws'),wheel=(c,r)=>{s.ell(...c,r+1.4,r+1.4,k1(INK));s.ell(...c,r,r,K.brass.slice(1,4));s.ell(...c,r-2.2,r-2.2,k1(K.wine[1]));for(let i=0;i<8;i++){const a=i*Math.PI/4+wa;s.line(...c,c[0]+C0(a)*(r-2),c[1]+S(a)*(r-2),K.brass[3])}s.ell(...c,3,3,K.brass.slice(2,5))};wheel(W1,11);wheel(W2,12);const e1=[W1[0]+C0(wa)*6.5,W1[1]+S(wa)*6.5],e2=[W2[0]+C0(wa)*6.5,W2[1]+S(wa)*6.5];s.cap(...e1,...e2,3.2,3.2,k1(INK));s.cap(...e1,...e2,2,2,[K.cream[1],K.cream[2],K.cream[4]]);for(const e of[e1,e2])s.ell(...e,2.6,2.6,K.brass.slice(2,5));
  /* head */
  const hv=b+arch*1.2,h=(u,v)=>p(u,v+hv);for(const[u,a]of[[-29,172],[-34,186]])feather(s,h(u,99),a,13,3.4,K.coal);
  blob(s,[h(-31,101),h(-40,101),h(-49,91),h(-58,79),h(-61,72),h(-57,68),h(-51,71),h(-44,78),h(-36,83),h(-29,91)],K.coal,{b:.1});
  fill(s,sm([h(-36,102),h(-42,100),h(-51,89),h(-60,76),h(-57,76),h(-49,86),h(-40,95)]),K.brass,{b:.1});line(s,[h(-58,70),h(-52,73)],INK);s.ell(...h(-58,75),1.2,1.2,k1(K.red[1]));
  s.ell(...h(-41,91),2.6,2,k1(INK));fill(s,[h(-44,90),h(-38,93),h(-39,90)],[K.red[1],hot[1],hot[2]]);
  orb(s,h(-43,100),4.6,hot,K.brass.slice(1,4));
  /* breath */
  for(let i=0;i<4;i++){const k=(t*.6+i*.25)%1;if(k<.8)s.ell(...h(-63-k*17,70+k*10+S(i*2)*3),.8+k*2,.8+k*1.6,K.steam.slice(2,5))}},lights:[[4,52,46,'#ff8a2c',.22],[-43,100,44,'#ffd07a',.22]],glow:.5};

/* second elite: whoever calls the trains. The cape is a departure board, and the letters blow off it */
CAST.master={wide:24,glow:.55,draw(s,x,y,t,o){const b=S(t*1.4)*.8,p=P0(x,y),sw=S(t*1.3)*3,sw2=S(t*1.3-1)*3;
  /* cape, blown out behind: wine lining, then the board */
  const flap=P=>fill(s,sm(P),(X,Y,fx,fy)=>{const dx=X-x,dy=y-Y,u=dx*.94-dy*-.34,v=dy*.94-dx*.34,row=Math.floor((v+200)/7),ry=(v+200)%7,cx=Math.floor((u+200)/5),rx=(u+200)%5,id=((cx*7+row*13)%23+23)%23,turn=(t*1.5+id*.37)%6<.25;if(ry<1||rx<.9)return K.coal[0];const hit=(row*5)%3===1&&(cx+row*2)%7<4;if(hit&&!turn&&rx>1.4&&ry>1.8&&ry<5.9&&((Math.floor(rx)*3+Math.floor(ry)*5+id)%4))return K.amber[fx>.6?0:1];return turn?K.cream[2]:K.coal[clamp(Math.floor((1.1-fx*.75)*3.2+(ry>3.6?.9:.2)),1,4)]});
  const cs=QV(o,'cs'),hem=[[60+sw,24+sw2],[52+sw,14],[45+sw*.8,19],[38+sw2,6],[30+sw*.6,11],[22+sw2*.5,2],[14,8]].map(([u,v],i)=>[u+cs*(26-i*3),v+cs*(44-i*6)+S(t*9+i)*cs*3]);
  blob(s,put(p,[[-4,94+b],[10,92+b],[20,78],[34+sw*.5+cs*14,52+sw2*.5+cs*26],...hem.map(([u,v])=>[u-4,v-3]),[2,40]]),K.wine,{b:-.1});
  flap(put(p,[[0,94+b],[12,92+b],[22+cs*3,79+cs*6],[38+sw*.5+cs*14,54+sw2*.5+cs*26],...hem,[9,34],[4,66]]));line(s,sm(put(p,[[12,92+b],[22+cs*3,79+cs*6],[38+sw*.5+cs*14,54+sw2*.5+cs*26],hem[0]]),0),K.brass[3],2);
  for(let i=0;i<9;i++){const k=(t*.22+i*.113)%1,q=p(50+k*34+S(i*4)*8,24+i*4+S(k*6+i)*6+k*12),c=Math.abs(C0(t*3+i))*2.6+.6;fill(s,[[q[0]-c,q[1]-2],[q[0]+c,q[1]-3],[q[0]+c,q[1]+2],[q[0]-c,q[1]+3]],i%3?k1(K.coal[3]):k1(K.amber[1]))}
  /* long legs, one in front of the other */
  const boot=(a,z)=>{const m=z?K.coal:K.coal.slice(0,3);tube(s,sm(put(p,a),0),[5.2,2.6],m,{b:z?.1:0});const e=a[a.length-1];fill(s,sm(put(p,[[e[0]+3,e[1]+5],[e[0]+3.4,0],[e[0]-3,1],[e[0]-11,0],[e[0]-10,2.6],[e[0]-3,7]]),1,4),m);line(s,put(p,[[a[1][0]-3.6,a[1][1]+1],[a[1][0]+4,a[1][1]+2]]),K.brass[3],2)};
  boot([[3,46],[8,25],[9,5]],0);boot([[-4,46],[-7,25],[-10,5]],1);
  /* coat: narrow waist, tails that flick */
  blob(s,put(p,[[3,60],[10,48],[17+sw*.6,26],[23+sw,11],[13+sw*.7,15],[6,30],[0,42]]),K.vio,{b:-.2});
  blob(s,put(p,[[-10,60],[-14,46],[-19-sw*.3,26],[-22-sw*.4,12],[-13,17],[-6,30],[0,44],[4,58]]),K.vio,{b:.1});line(s,sm(put(p,[[-22-sw*.4,12],[-13,17],[-6,30],[0,44]]),0),K.brass[3],2);
  blob(s,put(p,[[-13,90+b],[-12,76+b],[-7.5,62],[-10,52],[9,52],[7.5,62],[12,78+b],[11,91+b],[0,94+b]]),K.vio,{b:.12});
  fill(s,sm(put(p,[[-10,88+b],[-5,62],[1,62],[5,89+b],[-2,93+b]]),1,4),K.wine,{b:.1});for(let i=0;i<4;i++)for(const g of[-1,1])s.ell(...p(-2+g*(4-i*.7),84-i*6+b*.6),1.2,1.2,k1(K.brass[4]));
  tube(s,[p(-9,58),p(8,58)],[2.6,2.6],K.brass);s.ell(...p(-3,58),3,3,K.brass.slice(2,5));{const q=p(-9,46+S(t*2)*.5);line(s,sm([p(-3,57),p(-9,50),p(-11,56)],0),K.brass[4]);s.ell(...q,3,3,K.brass.slice(1,4));s.ell(...q,1.8,1.8,k1(K.cream[4]))}
  /* staff: a signal lamp inside a broken ring */
  const hx=-38+QV(o,'sx'),tl=.05+QV(o,'st'),su=QV(o,'su'),st=(v,u=0)=>p(hx+u-(v-70)*tl-3.5,v+su+b*.6);s.cap(...st(0),...st(98),1.6,1.6,K.brass.slice(1,4));for(const v of[22,48,80,90])s.ell(...st(v),2.8,1.6,K.brass.slice(2,5));{const c=st(109);if(o)o.tip=c;for(let a=.6;a<5.7;a+=.04){const z=2.4-Math.abs(a-3.14)*.62;s.ell(c[0]+C0(a-1.57)*13,c[1]+S(a-1.57)*13,z*.7+.7,z*.7+.7,K.brass.slice(2,5))}for(const a of[-118,118])feather(s,pt(c,a*.35,13),a,15,3.4,K.brass.slice(0,4));orb(s,c,7.4,K.amber,K.brass.slice(1,4))}
  /* arm on the staff */
  tube(s,sm([p(-12,86+b),p(-22,72+b),p(hx-1,70+su+b*.6)],0),[5,3],K.vio,{b:.12});fill(s,sm([p(hx+9,76+su),p(hx+11,67+su),p(hx+3,65+su),p(hx+3,75+su)],1,4),K.wine);line(s,[p(hx+3,75+su),p(hx+3,65+su)],K.brass[4],2);s.ell(...p(hx-2,70+su+b*.6),3.4,3.2,K.cream.slice(2,5));
  /* shoulders and collar */
  blob(s,put(p,[[-10,92+b],[-19,90+b],[-19,84+b],[-11,82+b],[-6,88+b]]),K.brass,{b:.05});for(let i=0;i<4;i++)tassel(s,p(-18+i*3,83+b),6,K.brass.slice(2,5),k1(K.brass[3]),sw*.3);
  blob(s,put(p,[[6,92+b],[16,90+b],[17,84+b],[9,83+b]]),K.brass,{b:-.1});for(let i=0;i<4;i++)tassel(s,p(8+i*3,83+b),6,K.brass.slice(1,4),k1(K.brass[3]),sw*.3);
  const la=S(t*.8)*2,h=(u,v)=>{const q=la*Math.PI/180;u*=1.12;v*=1.12;return p(-4+u*C0(q)-v*S(q),99+b+v*C0(q)+u*S(q))};
  fill(s,sm(put(p,[[2,90+b],[9,92+b],[17,110+b],[9,106+b],[2,98+b]]),1,5),K.vio,{b:-.1});
  /* white mask, long lit eyes */
  blob(s,[h(8,12),h(9,4),h(5,-4),h(-3,-10),h(-7,-4),h(-9.5,3),h(-10,12)],K.cream,{b:.28});
  fill(s,[h(-8.6,5.4),h(-3,2.2),h(-3.4,4.4),h(-8,7)],k1(INK));fill(s,[h(6.4,5.8),h(.8,2.2),h(1.4,4.6),h(5.8,7.2)],k1(INK));s.line(...h(-7.6,5.6),...h(-4,3.6),K.amber[2]);s.line(...h(5.4,5.8),...h(2,3.6),K.amber[2]);fill(s,[h(-9.6,9),h(-2,9),h(-3,4),h(-9,6.4)],[K.cream[1]]);fill(s,[h(8.6,9),h(-1,9),h(1,4),h(7,7)],[K.cream[1]]);fill(s,[h(-8.8,5.6),h(-3,2.2),h(-3.4,4.8),h(-8,7.6)],k1(INK));fill(s,[h(6.6,6),h(.8,2.2),h(1.4,5),h(5.8,7.8)],k1(INK));s.line(...h(-7.4,6),...h(-4,4),K.amber[2]);s.line(...h(5.2,6.2),...h(2,4),K.amber[2]);line(s,[h(-2,1),h(-3.4,-2.4),h(-2,-3)],K.cream[1]);line(s,[h(-4,-5.6),h(-.6,-5.6)],K.wine[3]);
  fill(s,sm(put(p,[[-2,86+b],[-11,92+b],[-17,108+b],[-10,102+b],[-4,90+b]]),1,5),K.vio,{b:.2});line(s,sm(put(p,[[-3,88+b],[-10,98+b],[-17,108+b]]),0),K.brass[3]);line(s,sm(put(p,[[3,91+b],[9,100+b],[17,110+b]]),0),K.brass[3]);
  /* cap: tall crown, sharp peak, wings */
  fill(s,sm([h(-11,11),h(9,11),h(13.5,19.5),h(5,23),h(-12,23),h(-15,19)],1,6),K.vio,{b:.12});fill(s,[h(-11.6,15.5),h(10.4,15.5),h(9.4,10.4),h(-11,10.4)],K.wine,{b:.1});line(s,[h(-12,16),h(11,16)],K.brass[4]);line(s,sm([h(-15,19),h(-12,23),h(5,23),h(13.5,19.5)],0),K.brass[3]);
  fill(s,sm([h(-22,4.5),h(-12,11.5),h(5,11.5),h(-1,8),h(-11,7)],1,5),K.coal,{b:.3});for(const a of[-112,112])feather(s,h(-4,18),a,8,2,K.brass.slice(1));orb(s,h(-4,18),2.6,[K.brass[2],K.brass[3],K.brass[4]])},lights:[[-43,109,40,'#ffc060',.13]]};

/* the boss: the train. It finally left */
CAST.train={boss:1,wide:60,draw(s,x,y,t,o){const br=S(t*.9),p=P0(x,y),hot=K.amber,open=o.open??.55+.2*S(t*1.1);
  const C=sm(put(p,[[122,30],[88,14],[40,11],[2,20],[-9,42],[10,60+br],[48,68+br],[74,86+br*2],[72,116+br*2],[50,136+br*3],[18,138+br*3],[-8,127+br*3]]),0,14),Q=along(C,.5);
  /* carriages: one piece at a time, far end first, so each lies over the one behind it */
  const T=Q[Q.length-1][5],cl=33,paint=[K.wine,K.vio],R0=d=>lerp(11,16.5,clamp(d/T,0,1));let N=Math.ceil(T/cl);
  const plume=(q,a,l,w,i)=>{const g=S(t*2.3+i*.8)*8;feather(s,q,a+g,l,w,[K.steam[0],K.steam[1],K.steam[2],K.steam[3]],0,S(t*1.7+i)*4);feather(s,q,a+g,l*.5,w*.6,[K.wine[3],K.wine[4],K.cream[3],K.cream[4]])};
  for(let n=0;n<N;n++){const a=n*cl,z=(n+1)*cl,m=paint[n&1],seg=Q.filter(q=>q[5]>=a-1&&q[5]<z+1);if(!seg.length)continue;
   for(const q of seg){const w=R0(q[5])+1.4;for(let u=-w;u<=w;u+=.5)s.px(q[0]+q[2]*u,q[1]+q[3]*u,INK)}
   /* wheels on the belly */
   for(const q of seg)if(Math.abs((q[5]-a)%11-6)<.26){const w=R0(q[5]),c=[q[0]-q[2]*(w+1.5),q[1]-q[3]*(w+1.5)];s.ell(...c,4.6,4.6,k1(INK));s.ell(...c,3.6,3.6,K.brass.slice(1,4));s.ell(...c,1.6,1.6,k1(K.coal[1]));const an=t*3+q[5];s.line(c[0]-C0(an)*3,c[1]-S(an)*3,c[0]+C0(an)*3,c[1]+S(an)*3,K.brass[4])}
   for(const[X,Y,nx,ny,,d]of seg){const w=R0(d),e=d-a;for(let u=-w;u<=w;u+=.5){const v=u/w,lit=-(nx*.72+ny*.7)*v;let c;const tone=mm=>mm[clamp(Math.floor((.5+lit*.5)*5+(bayer(X+nx*u|0,Y+ny*u|0)-.5)*.6),0,4)];
     if(e<3.2)c=tone(K.coal);else if(v>.66)c=tone(K.coal);else if(v>.58||v<-.62&&v>-.72)c=tone(K.brass);else if(v>-.1&&v<.42){const g=(e-5)%7.6,win=e>5&&e<cl-3&&g>1&&g<6;c=win?(v>.34?hot[2]:((n*5+((e-5)/7.6|0)*3)%7===0?K.coal[1]:hot[v>.15?1:0])):tone(m)}else if(v<-.72)c=tone(K.coal);else c=tone(m);s.px(X+nx*u,Y+ny*u,c)}}
   /* roof vents */
   if(n>2)for(const q of seg)if(Math.abs(q[5]-a-cl/2)<.26){const w=R0(q[5]);s.ell(q[0]+q[2]*(w+.6),q[1]+q[3]*(w+.6),4.4,3,K.brass.slice(1,4))}}
  /* steam mane on the last stretch of neck */
  for(let i=0;i<13;i++){const q=Q[Math.floor(Q.length*(.70+i*.0235))],w=R0(q[5]);plume([q[0]+q[2]*w*.7,q[1]+q[3]*w*.7],lerp(140,188,i/12)-10,30+S(i*1.7)*7+i*.8,7,i)}
  /* the head: a boiler for a skull */
  const ang=(-15+br*2)*Math.PI/180,o0=p(-5,119+br*3),h=(a,c)=>[o0[0]-a*C0(ang)+c*S(ang)*-1*-1,o0[1]-a*S(ang)*1-c*C0(ang)];
  const Jo=open*22*Math.PI/180,j0=h(8,-9),J=(a,c)=>{const A=ang-Jo;return[j0[0]-a*C0(A)+c*S(A),j0[1]-a*S(A)-c*C0(A)]};
  /* brass frill behind the skull */
  for(let i=8;i>=0;i--){const a=180+52-i*25;feather(s,h(0,4),a+S(t*1.3+i)*2,34-Math.abs(i-3)*1.6,6.4,[K.brass[0],K.brass[1],K.brass[2],K.brass[3]],K.wine[3])}
  /* horns */
  for(const[c,l,bb]of[[17,0,-.25],[13,5,.05]])tube(s,sm([h(26+l,c),h(14+l,c+14),h(-6+l,c+22),h(-26+l,c+37)],0),[5.4,.9],K.brass,{b:bb,pat:(k,u,d)=>d%8<1.2&&k<.75?K.brass[0]:null});
  /* furnace in the throat */
  fill(s,[h(2,-4),h(56,-6),J(52,-2),J(4,-4)],(X,Y,fx,fy)=>{const v=fx*.75+(.5-Math.abs(fy-.5))*.7+S(X*.5+t*7+Y*.3)*.09;return v>.86?hot[3]:v>.66?hot[2]:v>.46?hot[1]:v>.28?K.red[1]:K.wine[1]});
  /* lower jaw: the cowcatcher */
  fill(s,[J(-4,2),J(10,-1),J(58,-1),J(68,-5),J(54,-15),J(20,-16),J(-4,-9)],K.coal,{b:.1});for(let i=0;i<9;i++)s.cap(...J(16+i*5.4,-1),...J(10+i*6.2,-15),1.2,1.2,K.brass.slice(1+(i>3),4+(i>3)));s.cap(...J(6,-15.5),...J(56,-14.5),1.5,1.5,K.brass.slice(2,5));s.cap(...J(10,-1),...J(66,-4),1.7,1.7,K.brass.slice(2,5));for(const[i,l]of[[0,3],[1,4],[2,5],[3,6],[4,10]])fill(s,[J(18+i*9,-1),J(24+i*9,-1),J(22+i*9.6,l)],K.cream,{b:.3});
  /* boiler */
  const bo=[h(-10,-9),h(-12,8),h(-6,20),h(8,24),h(58,21),h(64,10),h(62,-4),h(54,-10),h(20,-10)];fill(s,bo,(X,Y)=>{const dx=X-o0[0],dy=Y-o0[1],c=-(dy*C0(ang)+ -dx*S(ang)*-1*-1),v=clamp((c+10)/34,0,1),q=v>.72&&v<.82?1.15:v*.95;return K.coal[clamp(Math.floor(q*5+(bayer(X,Y)-.5)*.7),0,4)]});
  for(const a of[6,24,42])for(let c=-9;c<=(a<10?23:22);c+=.5)for(let i=0;i<2.6;i+=.6){const q=h(a+i,c);s.px(...q,K.brass[clamp(Math.floor((c+9)/32*5),0,4)])}
  s.cap(...h(-6,3),...h(58,2),1.3,1.3,K.brass.slice(2,5));
  for(const[i,l]of[[0,4],[1,5],[2,6],[3,7],[4,13]])fill(s,[h(15+i*9.4,-9),h(21.5+i*9.4,-9),h(18+i*9.8,-9-l)],K.cream,{b:.3});
  /* eye: a slit in the plating */
  fill(s,[h(25,9),h(40,13),h(38,6),h(29,4)],k1(INK));fill(s,[h(27,8.4),h(39,11.6),h(37,7),h(30,5.6)],[hot[1],hot[2],hot[3]]);fill(s,[h(33,10.5),h(35,11),h(34.4,6),h(33,6)],k1(K.wine[0]));fill(s,[h(22,12),h(42,17),h(43,13.6),h(24,8.6)],K.brass,{b:.1});
  /* dome, chimney, smoke */
  s.ell(...h(16,24),7,6,K.brass.slice(2,5));fill(s,[h(46,20),h(57,20),h(57,32),h(61,37),h(42,37),h(46,32)],K.coal,{b:.1});s.cap(...h(42,37),...h(61,37),1.6,1.6,K.brass.slice(2,5));
  {const pf=[];for(let i=0;i<16;i++){const k=i/16+(t*.12)%(1/16);pf.push([...h(51-k*74+S(i*2.4)*5*k,43+S(Math.min(1,k*1.15)*2.4)*19+C0(i*3.1)*7*k),(2.6+S(k*2.8)*9*(.75+.25*S(i*1.7)))*(k>.85?(1-k)/.15:1),k])}
   for(const[q,o,sc]of[[0,0,1],[1,-1.6,.8],[2,-3,.52]])for(const[X,Y,z,k]of pf)s.ell(X+o*.6,Y+o*z*.13,Math.max(.5,z*sc),Math.max(.5,z*sc*.82),k1((k<.13?[K.wine[2],K.wine[3],K.wine[4]]:k<.3?[K.steam[1],K.wine[4],K.cream[3]]:[K.steam[1],K.steam[2],K.steam[3]])[q]))}
  /* the face: smokebox door and headlamp */
  const fc=h(62,7);s.ell(fc[0],fc[1],8.4,15.6,k1(INK));s.ell(fc[0],fc[1],7.4,14.4,K.brass.slice(1,4));s.ell(fc[0]-.6,fc[1],5.8,12.2,K.coal.slice(1,4));for(let i=0;i<10;i++){const a=i*.628;s.px(fc[0]+C0(a)*6.6,fc[1]+S(a)*13.3,K.brass[4])}orb(s,[fc[0]-2.5,fc[1]-.5],7.4,hot,K.brass.slice(1,4));
  /* sparks */
  for(let i=0;i<16;i++){const k=(t*.7+i*.137)%1,q=h(40+k*50+S(i*9)*8,-12-S(k*3)*10+i%5*4-k*12);s.px(...q,hot[i%4]);if(i%3===0)s.px(q[0]+1,q[1],hot[2])}},glow:.5,lights:[[-74,104,70,'#ffc060',.35],[-30,96,50,'#ff6a2c',.3],[60,40,60,'#ff9a3c',.16]]};
}
