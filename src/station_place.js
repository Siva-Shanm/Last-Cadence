/* ---------- the Violet Terminus: the big window with the clock in it, the platform, and the same place once the clock is dark ---------- */
function addPlace({bg,main,br,...o}){let m=F_MAIN;for(const[a,b]of main){if(!m.includes(a))throw Error('shader: '+a);m=m.split(a).join(b)}PLACE.push({...o,f:[COMMON+bg,m,F_BR.replace('vec3(1.,.62,.4)*.05',br)]})}
{const{S,C0,ramp,fill,line}=A3,k1=c=>[c,c,c];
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
addPlace({sun:[178,64],motes:['#ffb060','#d8b0ff'],art:()=>[gable(),platform(),pillars()],br:'vec3(1.,.66,.5)*.032',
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
main:[['vec3(.17,.07,.17),vec3(.30,.12,.22)','vec3(.085,.05,.17),vec3(.17,.10,.30)'],['min(rf,vec3(1.25,.95,.7))*fr*vec3(.86,.60,.66)','min(rf,vec3(1.35,1.,.8))*fr*vec3(.62,.50,.74)'],['vec3(1.5,.85,.45)','vec3(1.45,.9,.5)'],['vec3(1.2,.66,.42)','vec3(.95,.46,.52)'],['vec3(.98,.50,.42)','vec3(.66,.34,.62)'],['vec3(1.,.55,.32)*ray','vec3(1.,.62,.45)*ray'],['vec3(1.25,.66,.36)','vec3(1.25,.78,.46)'],['vec3(.80,.62,.80),vec3(1.02,.86,.84)','vec3(.76,.68,.92),vec3(1.03,.95,.98)'],['vec3(.95,.48,.42)','vec3(.62,.32,.62)'],['vec3(.62,.26,.36)','vec3(.34,.18,.44)'],['vec3(.045,.016,.05)','vec3(.026,.014,.055)']]});}
/* the station once the clock is gone */
{const b=PLACE[AT3],sw=(f,l)=>{for(const[a,c]of l){if(!f.includes(a))throw Error('night: '+a);f=f.split(a).join(c)}return f};PLACE.push({...b,motes:['#ff7a3c','#7a6ad0'],f:[sw(b.f[0],[['vec3(.050,.030,.16),vec3(.17,.075,.36)','vec3(.012,.012,.07),vec3(.035,.03,.16)'],['vec3(.44,.15,.50)','vec3(.09,.06,.27)'],['vec3(.95,.34,.44)','vec3(.20,.09,.34)'],['vec3(1.15,.68,.40)','vec3(.42,.16,.36)'],['vec3(.15,.06,.30),vec3(1.05,.40,.52)','vec3(.03,.02,.12),vec3(.22,.13,.38)'],['vec3(1.,.55,.28)*exp(-ds/40.)*.55','vec3(.5,.12,.10)*exp(-ds/30.)*.35'],['vec3(1.55,1.05,.55),vec3(1.8,1.5,.98)','vec3(.95,.26,.12),vec3(.075,.04,.11)'],['vec3(.30,.10,.22)','vec3(.03,.02,.10)'],['vec3(.95,.42,.48)','vec3(.20,.12,.34)'],['q.rgb*q.rgb*1.35+vec3(.02,.0,.04)','q.rgb*q.rgb*.62+vec3(.01,.0,.03)'],['vec3(1.6,.80,.30),vec3(1.9,1.45,.75)','vec3(.30,.16,.34),vec3(.42,.26,.44)']]),sw(b.f[1],[['vec3(1.45,.9,.5)','vec3(.9,.34,.2)'],['vec3(.95,.46,.52)','vec3(.24,.14,.40)'],['vec3(.66,.34,.62)','vec3(.18,.12,.36)'],['vec3(1.,.62,.45)*ray','vec3(.12,.04,.05)*ray'],['vec3(1.25,.78,.46)','vec3(.55,.46,.95)'],['vec3(.76,.68,.92),vec3(1.03,.95,.98)','vec3(.66,.60,.88),vec3(.86,.80,.98)'],['vec3(.62,.32,.62)','vec3(.22,.14,.40)']]),b.f[2]]})}
