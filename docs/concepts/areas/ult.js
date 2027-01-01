/* The train's ultimate, staged like a turn-based RPG's: the fight stops, the camera leaves, the move gets its name, and only then the hit.
   Shots: the clock (0), the eye (1.5), the line (3.2), the name (5.2), the gold signal (6), dark frame and impact (6.5), back in the station (7.3) */
(()=>{const{S,C0,ramp,fill,line,feather,sm,bayer}=A3,hot=A4.hot,PI=Math.PI,K=A4.K,INK2=hex('#07040f'),E=A4.E;
const T1=1.5,T2=3.2,T3=5.2,TG=6.0,TH=6.5,TB=7.3,LEN=9.2;
const coal=[hex('#3a0a20'),hex('#7c1428'),hex('#c02c2a'),hot[0],hot[1]],iron=ramp('#07050f','#140f26','#261d40','#48386a','#a08ac8'),sky=ramp('#060414','#0d0826','#1b1040','#35195c','#602468','#a03460','#e0603c','#ffb04a');
const hs=i=>{const v=S(i*127.1+3.7)*43758.5453;return v-Math.floor(v)},ease=k=>{k=clamp(k,0,1);return k*k*(3-2*k)};
const full=(s,f)=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++)s.px(x,y,f(x,y))};
/* ---- the eye: a carriage window, and behind it the clock it swallowed ---- */
function eye(s,u){const k=u-T1,cx=206,cy=116,op=ease(k/.32)*(1+.02*S(u*9)),tick=k>1.12,z=1+k*.05,jx=tick?S(u*120)*1.6*Math.max(0,1-(k-1.12)*3):0;
 const lid=(X,up)=>{const q=clamp((X-cx)/(158*z),-1,1),b=Math.sqrt(1-q*q);return up?cy-(b*62-q*16)*op*z:cy+(b*44+q*12)*op*z};
 const LP=[];for(let i=0;i<=190;i++){const X=cx-157.9*z*C0(i/190*PI);LP.push(X,lid(X,1),X,lid(X,0))}
 full(s,(x,y)=>{const X=x-jx,a=X-cx,b=y-cy,u1=lid(X,1),u2=lid(X,0),inl=Math.abs(a)<158*z&&y>u1&&y<u2;
  if(inl){const r=Math.hypot(a,b),e=Math.min(y-u1,u2-y),n=bayer(x,y)-.5;if(e<5)return INK2;
   if(r<66*z){const A=Math.atan2(a,-b),m=((A/(2*PI)*12)%1+1)%1,mk=Math.min(m,1-m)*r/12*6.28;
    if(r>61*z)return iron[1];if(r>56*z)return hot[1];if(r>46*z&&mk<(Math.round(A/(2*PI)*12+12)%3?1.2:2.4))return INK2;
    const ha=tick?0:-PI/30*(1-.15*S(Math.max(0,k-.9)*40)),hd=(ang,l,w)=>{const c=C0(ang),d=S(ang),al=a*d-b*c,ac=Math.abs(a*c+b*d);return al>-9&&al<l&&ac<w*(1-al/l*.6)};
    if(hd(ha,45*z,3.4)||hd(0,30*z,5)||r<5)return INK2;
    return hot[clamp(Math.floor(3.9-r/(66*z)*1.9+n*.8-(tick?0:.55)),1,3)]}
   const v=5.2-(r-66)/26+n*.9;return[iron[1],coal[0],coal[1],coal[2],coal[3],coal[4]][clamp(Math.floor(v),0,5)]}
  /* iron round the eye: overlapping plates, lit from inside */
  let d=1e9;for(let i=0;i<LP.length;i+=2){const g=X-LP[i],h=y-LP[i+1],e=g*g+h*h;if(e<d)d=e}d=Math.sqrt(d);if(d<4)return hot[1];if(d<7)return INK2;
  const w0=d*.95+S(Math.atan2(b,a)*3)*4,st=Math.floor(w0/21),fr=w0/21-st,g=Math.max(0,1-d/90)*2.2*op,n=bayer(x,y)-.5;if(fr<.07)return INK2;if(fr<.13&&st<4)return hot[st<2?0:0];
  const rv=((X*.9+st*17)%44+44)%44;if(Math.hypot(rv-22,(fr-.55)*21)<2.6)return iron[4];return(g+n*.6>1.3-fr*.5?coal:iron)[clamp(Math.floor((1-fr)*2.6+g*.7+n*.7),0,3)]});
 /* the brow comes down over it */
 const by=-26+ease(k/.4)*18-(tick?0:0);fill(s,sm([[6,70+by],[90,16+by],[210,4+by],[330,26+by],[400,76+by],[400,46+by],[330,-20],[90,-20],[0,20+by]].map(([a,b])=>[a+jx,b+S(a*.01)*4]),1,8),iron,{b:.12});line(s,sm([[6,70+by],[90,16+by],[210,4+by],[330,26+by],[400,76+by]],0,8),hot[1],2);
 /* mullions of the window */
 if(tick){const q=(k-1.12)/.45;E.ring(s,[cx,cy],190,q,1)}}
/* ---- the line: rails of light through nothing at all ---- */
const VP=[262,78],B0=[-34,178];
function voidBG(s,t,near){full(s,(x,y)=>{const a=x-VP[0],b=y-VP[1],r=Math.hypot(a,b*1.25),n=bayer(x,y)-.5;
  if(b>1){const k=b/(H-VP[1]),xl=VP[0]+(B0[0]-VP[0])*k,xr=VP[0]+(B0[1]-VP[0])*k,w=xr-xl,c=(x-xl)/w;
   if(c>-.16&&c<1.16){const de=1/(k+.012),sl=((de*1.05+t*5.5)%1+1)%1,rw=.022;if(Math.abs(c)<rw||Math.abs(c-1)<rw)return hot[k>.5?3:2];if(Math.abs(c)<rw*2.1||Math.abs(c-1)<rw*2.1)return coal[2];
    if(sl<.36)return c<-.1||c>1.1?iron[1]:[iron[1],iron[2],coal[0],coal[1],coal[2]][clamp(Math.floor(1.2+near*1.6+(.5-Math.abs(c-.5))*2+n),0,4)]}}
  return sky[clamp(Math.floor(5.6+near*1.6-r/(26+near*26)+n*.9),0,7)]});
 for(let i=0;i<46;i++){const x=hs(i)*W,y=hs(i+90)*H*.7;if(S(t*3+i)>-.3)s.px(x,y,K.steam[3])}
 for(let i=0;i<64;i++){const a=hs(i+7)*2*PI,q=(hs(i+31)+t*(.7+hs(i)*.7))%1,r=14+q*q*330;if(S(a)>.15&&Math.abs(C0(a))<.9&&i%3)continue;s.line(VP[0]+C0(a)*r,VP[1]+S(a)*r*.8,VP[0]+C0(a)*r*(1.07+q*.1),VP[1]+S(a)*r*.8*(1.07+q*.1),i%3?sky[5]:hot[1])}
 /* the arches of the station, one after another */
 for(let i=0;i<5;i++){const q=(i/5+t*.55)%1,z=q*q*q;if(z<.004)continue;const X=lerp(VP[0],72,z),Y=lerp(VP[1],H+20,z),R1=250*z;for(let a=0;a<=PI;a+=.5/Math.max(10,R1))for(let w=0;w<Math.max(1,15*z);w++)s.px(X+C0(a)*(R1-w),Y-S(a)*(R1-w)*1.1,w<1+z*3?hot[1]:iron[w>10*z?1:2])}}
/* ---- head on ---- */
function front(s,cx,cy,z,t,o={}){const op=o.open??1,P=(u,v)=>[cx+u*z,cy-v*z],both=f=>{f(-1);f(1)};if(z<.06){A3.orb(s,[cx,cy],Math.max(1.5,z*60),hot);return}
 const br=S(t*9)*2;
 /* mane */
 for(let ring=0;ring<3;ring++)for(let i=0;i<22;i++){const a=180+(i-10.5)*15.4+ring*7,g=S(t*8+i*1.9+ring)*6,d=[62,50,42][ring],q=P(S(a*PI/180)*d,-C0(a*PI/180)*d*.9+12);if(a>322||a<38)continue;feather(s,q,a+g,([88,64,42][ring]+S(i*2.7+t*6)*10)*z,[13,11,8][ring]*z,ring===0?[iron[0],K.wine[1],K.wine[2],K.red[0]]:ring===1?[K.wine[1],K.red[0],K.red[1],hot[1]]:[K.red[0],hot[0],hot[1],hot[3]],0,g*z)}
 /* horns */
 both(f=>A3.tube(s,sm([P(f*40,50),P(f*66,72),P(f*82,104),P(f*72,140)],0,7),k=>lerp(11,1.2,k)*z,iron,{b:.16,pat:(k,u,d)=>(d/z)%13<2.2?iron[4]:null}));
 /* the back of the mouth, all furnace */
 const jaw=34+op*52;fill(s,sm([P(-50,6),P(50,6),P(50,-30),P(34,-jaw-14),P(0,-jaw-24),P(-34,-jaw-14),P(-50,-30)],1,6),(X,Y)=>{const r=Math.hypot(X-cx,(Y-cy-38*z)*.95)/z;return[INK2,coal[0],coal[1],coal[2],hot[0],hot[1],hot[2]][clamp(Math.floor(6.3-r/8.5+(bayer(X,Y)-.5)*.9),0,6)]});
 if(o.fire)for(let i=0;i<14;i++){const r=(t*2.2+i*.29)%1;s.ell(cx+S(i*4)*r*38*z,cy+(38+C0(i*3)*r*28)*z,5*(1-r)*z,5*(1-r)*z,[hot[0],hot[1],hot[2]])}
 /* lower jaw: the plough at the front of an engine */
 const jy=-jaw;fill(s,[P(-56,jy+34),P(-40,jy+12),P(0,jy+2),P(40,jy+12),P(56,jy+34),P(50,jy-4),P(26,jy-30),P(0,jy-42),P(-26,jy-30),P(-50,jy-4)],coal,{b:-.05});for(let i=-5;i<=5;i++)s.cap(...P(i*8.4,jy+4+Math.abs(i)*3.4),...P(i*4.4,jy-37+Math.abs(i)*4.4),1.7*z,1.5*z,iron);line(s,[P(-56,jy+34),P(-40,jy+12),P(0,jy+2),P(40,jy+12),P(56,jy+34)],iron[4],Math.max(1,2*z));
 for(const[u,l]of[[-46,24],[-33,16],[-20,12],[-7,10],[7,10],[20,12],[33,16],[46,24]]){const b=jy+4+Math.abs(u)*.42;fill(s,[P(u-7,b-1),P(u+7,b-1),P(u*.96,b+l+5)],[INK2]);fill(s,[P(u-5,b),P(u+5,b),P(u*.96,b+l)],K.cream.slice(2))}
 /* cheeks, layered plates */
 both(f=>{for(let i=3;i>=0;i--)fill(s,[P(f*(40+i*9),44-i*7),P(f*(66+i*11),30-i*13),P(f*(80+i*9),-2-i*13),P(f*(58+i*8),-16-i*10),P(f*(44+i*5),-4-i*8)],i%2?iron:coal,{b:.02-i*.07})});
 /* skull and boiler front */
 fill(s,sm([P(-52,30),P(-40,62),P(0,76),P(40,62),P(52,30),P(46,2),P(-46,2)],1,6),coal,{b:-.02});fill(s,[P(-9,76),P(9,76),P(13,40),P(-13,40)],iron,{b:.1});
 /* upper teeth */
 for(const[u,l]of[[-42,34],[-30,20],[-19,15],[-8,12],[8,12],[19,15],[30,20],[42,34]]){fill(s,[P(u-8,-6),P(u+8,-6),P(u*.97,-13-l)],[INK2]);fill(s,[P(u-6,-8),P(u+6,-8),P(u*.97,-8-l)],K.cream.slice(2))}
 const c=P(0,16);for(const[r,m]of[[37,[INK2,INK2,INK2]],[35,iron.slice(1,4)],[30,[INK2,INK2,INK2]],[28.5,coal.slice(1,4)]])s.ell(...c,r*z,r*z*.94,m);for(let i=0;i<14;i++){const a=i*PI/7;s.ell(c[0]+C0(a)*32.4*z,c[1]+S(a)*30.6*z,1.9*z,1.9*z,[iron[3],iron[4],iron[4]])}
 /* headlamp */
 const lr=(17+(o.lamp||0)*9+S(t*30)*.6)*z;for(let i=0;i<8;i++){const a=i*PI/4+t*.5,l=lr*(1.4+(o.lamp||0)*1.6+(i&1)*.5);fill(s,[[c[0]+C0(a)*l,c[1]+S(a)*l],[c[0]+C0(a+1.57)*3*z,c[1]+S(a+1.57)*3*z],[c[0]-C0(a+1.57)*3*z,c[1]-S(a+1.57)*3*z]],[hot[2]])}s.ell(...c,lr+3*z,lr+3*z,[INK2,INK2,INK2]);A3.orb(s,c,lr,hot);
 /* eyes: two lit windows under heavy brows */
 both(f=>{fill(s,[P(f*17,43),P(f*50,62),P(f*56,47),P(f*40,36),P(f*24,34)],[INK2]);fill(s,[P(f*21,43),P(f*48,58),P(f*52,48),P(f*39,39),P(f*25,37)],(X,Y,a,b)=>hot[b<.45?2:3]);s.cap(...P(f*37,54),...P(f*39,38),1.5*z,1.5*z,[INK2,INK2,INK2]);
  fill(s,[P(f*10,44),P(f*52,73),P(f*72,70),P(f*58,58),P(f*16,38)],iron,{b:.2});line(s,[P(f*10,44),P(f*52,73),P(f*72,70)],iron[4],Math.max(1,1.6*z))});
 /* chimney, and it is angry */
 fill(s,[P(-10,74),P(10,74),P(13,94),P(-13,94)],coal);fill(s,[P(-17,93),P(17,93),P(17,99),P(-17,99)],iron,{b:.25});for(let i=0;i<5;i++)feather(s,P(-10+i*5,98),180+(i-2)*12+S(t*14+i)*8,(34+S(t*11+i*2)*9)*z,6*z,[K.red[0],hot[0],hot[1],hot[3]])}
/* the team, black against the light */
const HC={};function team(g,gl,t,k,dx){light(VP[0],VP[1]+20,260,'#ff8a3c',.3+k*.12);light(90,190,120,'#ffb060',.5+k*.9);const al=1;IDS.forEach((i,n)=>{const s=HC[i]||(HC[i]=new Spr(W,H));const X=[112,76,40][n]+dx,Y=[203,212,200][n],d=dimOf(i);s.clear();HERO[i](s,G.h[i].po,t+n*3);s.done();const a=s.g;a.save();a.globalCompositeOperation='source-atop';a.fillStyle='rgba(16,6,30,.62)';a.fillRect(0,0,W,H);a.restore();
  const q=HC.rim||(HC.rim=mk(W,H)),r=q.getContext('2d');r.clearRect(0,0,W,H);r.globalCompositeOperation='source-over';r.drawImage(s.c,0,0);r.globalCompositeOperation='source-in';r.fillStyle='#ffb648';r.fillRect(0,0,W,H);for(const[a,b]of[[1,-1],[1,0],[0,-1]])g.drawImage(q,X-d[2]+a,Y-d[3]+b);gl.globalAlpha=.35+k*.5;gl.drawImage(q,X-d[2]+1,Y-d[3]-1);gl.globalCompositeOperation='destination-out';gl.globalAlpha=1;gl.drawImage(s.c,X-d[2],Y-d[3]);gl.globalCompositeOperation='source-over';g.drawImage(s.c,X-d[2],Y-d[3]);g.globalAlpha=1})}
/* ---- its side, going past a hand's width away ---- */
function pass(s,u){const t=u-TH-.1,sh=S(u*90)*2,X0=t*1500;full(s,(x,y)=>{const Y=y+sh,n=bayer(x,y)-.5,xx=x+X0,m=((xx%150)+150)%150,i=Math.floor(xx/150),f=clamp(3-t*2,0,3);
  if(Y<22||Y>196){const q=hs(Math.floor(Y/3)+i*7);return q>.72?hot[q>.9?1:0]:INK2}if(Y<30||Y>188)return iron[Y<25||Y>193?4:2];if(Y>150&&Y<156)return hot[1];
  if(Y>54&&Y<128&&m>18&&m<132){if(Y<58||Y>124||m<22||m>128||Math.abs(m-75)<2.5)return iron[1];/* somebody at every window */const px1=m<75?48:102,hd=Math.hypot(m-px1,(Y-84)*.9),bd=Math.hypot((m-px1)*.9,Math.max(0,118-Y)*.75);if(hd<11||(Y>96&&bd<19))return coal[0];return hot[clamp(Math.floor(3.3-Math.abs(Y-88)/40+n*.7),1,3)]}
  return coal[clamp(Math.floor(2.1-(Y-30)/80+n*.8+(m<4?-2:0)),0,3)]});
 for(let i=0;i<34;i++){const y=hs(i+5)*H,l=60+hs(i)*150,x=W+200-((hs(i+50)*700+t*2600)%800);s.line(x,y,x+l,y,i%3?hot[2]:hot[3],1)}}
/* the one frame where everything stops: black, and only the light is left */
function dark1(s,u){full(s,(x,y)=>{const a=x-150,b=y-116,A=Math.atan2(b,a),r=Math.hypot(a,b),w=hs(Math.floor((A+PI)*15));return r>46+w*120&&w>.52?(w>.82?hot[2]:K.red[0]):INK2});const C=[150,112];for(const d of[0,1]){const a=.5+d*1.57;fill(s,[[C[0]+C0(a)*250,C[1]+S(a)*250],[C[0]+C0(a+1.57)*(d?7:16),C[1]+S(a+1.57)*(d?7:16)],[C[0]-C0(a)*250,C[1]-S(a)*250],[C[0]-C0(a+1.57)*(d?7:16),C[1]-S(a+1.57)*(d?7:16)]],[hot[3]])}A3.orb(s,C,30,hot)}
const bars=(s,k)=>{if(k<=0)return;const z=cam.z,hw=200/z,hh=112.5/z,x0=clamp(cam.x,hw,W-hw)-hw,y0=clamp(cam.y,hh,H-hh)-hh,h=Math.ceil(19*k/z);for(let y=0;y<h;y++)for(let x=Math.floor(x0)-1;x<=x0+hw*2+1;x++){s.px(x,y0+y,INK2);s.px(x,y0+hh*2-y,INK2)}};
const SHOT=u=>u>=T1&&u<TB-.06;
const title=(g,gl,u)=>{const k=clamp((u-T3)/.16,0,1),e=clamp((TH-.06-u)/.1,0,1);if(k<=0||e<=0)return;const y=187,X=lerp(-420,0,1-(1-k)**3);g.save();g.globalAlpha=e;g.fillStyle='rgba(7,4,15,.86)';g.beginPath();g.moveTo(X-20,y-25);g.lineTo(X+420,y-33);g.lineTo(X+420,y+10);g.lineTo(X-20,y+18);g.fill();g.fillStyle='#ffb648';for(const[a,b]of[[-25,-33],[17,9]]){g.beginPath();g.moveTo(X-20,y+a);g.lineTo(X+420,y+b);g.lineTo(X+420,y+b+1.6);g.lineTo(X-20,y+a+1.6);g.fill()}g.textAlign='left';g.font='400 38px "Jersey 20"';const sl=lerp(40,0,k)+(u-T3)*-7;
 for(const[c,G1]of[[g,0],[gl,1]]){c.save();c.textAlign='left';c.font='400 38px "Jersey 20"';c.setTransform(1,-.02,0,1,0,0);c.globalAlpha=e*(G1?.5:1);if(!G1){c.fillStyle='#7a1428';c.fillText(ULTNAME,26-sl+2,y+10)}c.fillStyle='#fff2cc';c.fillText(ULTNAME,24-sl,y+8);c.restore()}g.restore()};
globalThis.ULTNAME='The Last Departure';
/* the gold diamond: this one can be parried */
const gold=(s,u)=>{const k=(u-TG)/.36;if(k<=0||k>=1)return;const c=[196,76],r=S(k*PI)**.5*66;for(const[q,m]of[[1.04,INK2],[1,hot[2]],[.95,hot[3]],[.9,INK2]])for(let a=0;a<4;a++){const A=a*PI/2,B=A+PI/2,p=j=>[c[0]+C0(j)*r*q,c[1]+S(j)*r*q*1.15];line(s,[p(A),p(B)],m,3)}s.line(c[0]-r*2.6,c[1],c[0]+r*2.6,c[1],hot[3],2);s.line(c[0],c[1]-r*1.7,c[0],c[1]+r*1.7,hot[3],2)};
M.fly.ult={t:'Ultimate',len:LEN,shot:SHOT,
 k:{up:[[0,0],[.25,-10],[.75,300,'i'],[7.3,300],[8.1,-8,'o'],[8.5,0]],op:[[0,0],[.3,.7],[.7,.8],[7.3,0]],pit:[[0,0],[.3,-26],[.7,-34],[7.3,0]],wing:[[0,0],[.25,1.6],[.7,-1.5,'i'],[7.3,1],[8.1,-.8],[8.6,0]],shade:[[0,0],[.5,.5],[1.5,.7],[7.2,.7],[7.5,0]]},
 ev:[[.02,()=>quake(6)],[.55,()=>look(178,64,1.5,.85)],[T1-.02,()=>Object.assign(cam,{x:200,y:112,z:1})],[T1+.02,()=>{tweens=tweens.filter(z=>z.o!==cam);Object.assign(cam,{x:200,y:112,z:1})}],[TB-.04,()=>{A4.hit([0,1,2],2.4);quake(15)}],[8.05,()=>quake(6)]],
 fx(s,u,o){if(u<T1){/* something is looking out of the dead clock */const k=ease((u-.95)/.4);if(k>0){/* the background follows the camera: 92% sideways, about 65% up and down */const hw=200/cam.z,hh=112.5/cam.z,c=[178+(clamp(cam.x,hw,W-hw)-200)*.92,64+(clamp(cam.y,hh,H-hh)-112)*.65],w=27,h=k*9;for(let x=-w;x<=w;x++){const b=Math.sqrt(Math.max(0,1-(x/w)**2))*h;for(let y=-b;y<=b;y++){const r=Math.hypot(x,y);s.px(c[0]+x,c[1]+y,r<2.6?INK2:hot[clamp(Math.floor(3.8-r/9),0,3)])}}}bars(s,ease(u/.5));return}
  if(u<T2)eye(s,u);
  else if(u<TH){const t=u-T2,k=clamp(t/2.5,0,1),z=.02+k**3.2*.84+Math.max(0,u-T3-.5)*.09,ch=clamp((u-T3-.3)/1,0,1);voidBG(s,u<T3+.5?t*.75:(T3+.5-T2)*.75+(u-T3-.5)*.12,k**2);front(s,lerp(VP[0],196,k**2)+S(u*50)*k*1.4,lerp(VP[1],90,k**2),z,u,{open:k<.8?.25:clamp((k-.8)*6,.25,1.1),fire:k>.85,lamp:ch});gold(s,u)}
  else if(u<TH+.1)dark1(s,u);else if(u<TB-.06)pass(s,u);
  else{const q=u-TB;for(let j=0;j<5;j++)E.wave(s,230-j*9,0,190+j*5-10,(q+.02-j*.05)/.9,40);for(let i=0;i<4;i++)E.ring(s,[90,196],210,(q-i*.11)/.7,.22);E.steam(s,[80,180],q/1.1,20,80)}
  bars(s,u<8.2?1:1-ease((u-8.2)/.5))},
 post(g,gl,u){if(u>=T2&&u<TH)team(g,gl,now,clamp((u-T2)/2.5,0,1)**2,-260*ease((u-T3+.3)/.35));if(u<TH)title(g,gl,u);}};
/* while a shot is on, nothing of the fight shines through */
FXD.stage=()=>{for(const o of onStage)if(o.clip&&o.clip.fx){const u=o.u,sh=o.clip.shot&&o.clip.shot(u);FX.clear();o.clip.fx(FX,u,o);FX.g.putImageData(FX.im,0,0);if(sh){lights.length=0;q.clearRect(0,0,W,H)}w.drawImage(FX.c,0,0);q.globalAlpha=sh?.16:.45;q.drawImage(FX.c,0,0);q.globalAlpha=1;if(o.clip.post)o.clip.post(w,q,u)}};})();
