/* ---------- the Duskwyrm: the train that never left ----------
   o.form 3 is the second half, in the air. o.rage 1 sets every window on fire */
{const{S,C0,ramp,glow,sm,fill,blob,tube,line,feather,orb,tassel,along,bayer}=A3,{K,k1,P0,put}=KST,hot=K.amber,PI=Math.PI;
/* second half: it swallowed the clock. The shell is molten, the trim is black, and it no longer needs rails */
const MOLT={...K,coal:['#4a0c22','#a01c2c','#e8482c',,].map(c=>c&&hex(c)),brass:ramp('#07050f','#120e22','#241c3c','#43335e','#9a80c0'),wine:ramp('#0d0816','#1a0f24','#2c1630','#4a2040','#7e3650'),vio:ramp('#0b0918','#161230','#241c48','#382c66','#6a54a0')};MOLT.coal[3]=hot[0];MOLT.coal[4]=hot[2];const KN=K;
CAST.duskwyrm={boss:1,wide:64,glow:.5,draw(s,x,y,t,o){const fly=o.form===3,K=fly?MOLT:KN,rg=fly?1:o.rage||0,br=S(t*.9),p=P0(x,y),open=.62+.1*S(t*1.1)+rg*.42+QV(o,'op'),HZ=1.14,X9=QV(o,'hx'),Y9=QV(o,'hy');
  const flame=(q,a,l,w,i,deep)=>{const g=S(t*(3+rg*2)+i*1.3)*7,bd=S(t*2.6+i)*4,f=(z,m)=>feather(s,q,a+g,l*z,w*(.55+z*.45),m,0,bd*z);if(deep){f(1,[K.coal[0],K.coal[1],K.coal[2],K.vio[2]]);f(.6,[K.coal[1],K.wine[1],K.wine[2],K.wine[3]]);return}
   f(1,rg?[K.wine[0],K.wine[1],K.wine[2],K.red[1]]:[K.coal[1],K.coal[2],K.vio[2],K.vio[4]]);f(.7,rg?[K.wine[2],K.red[0],K.red[1],hot[1]]:[K.wine[1],K.wine[2],K.wine[3],K.red[1]]);f(.42,[K.red[0],K.red[1],hot[1],hot[2]])};
  const wv=(k,a)=>S(t*1.5-k*4.5)*a,C=sm(put(p,fly?[[-345,128+wv(0,5)],[-262,158+wv(.15,6)],[-170,172+wv(.3,6)],[-70,178+wv(.45,5)],[16,177+wv(.6,4)],[74,158+wv(.72,4)],[92,122+wv(.82,4)],[76+X9*.15,92+Y9*.2],[46+X9*.5,84+br*2+Y9*.5],[24+X9*.85,88+br*3+Y9*.85],[-4+X9,92+br*3+Y9]]:[[126,26],[92,12],[44,10],[6,18],[-6,40],[12,58+br],[48,65+br],[78,82+br*2],[80,112+br*2],[58+X9*.3,133+br*3+Y9*.45],[24+X9*.7,135+br*3+Y9*.8],[-2+X9,124+br*3+Y9]]),0,14),Q=along(C,.5),T=Q[Q.length-1][5],cl=fly?30:33,R0=d=>fly?lerp(4.5,18,clamp(d/T,0,1)**.8):lerp(11,18,clamp(d/T,0,1)),N=Math.ceil(T/cl);
  /* a leg: coupling rod, brass elbow, four talons */
  const limb=(P,r,far,ca,grip)=>{const m=K.coal,bb=far?-.22:.1,L=P.map(q=>p(...q));tube(s,sm(L.slice(0,2).concat([L[2]]),0),k=>lerp(r,r*.52,k),m,{b:bb});s.cap(...L[0],...L[1],2,2,far?K.brass.slice(0,3):K.brass.slice(2,5));s.ell(...L[1],r*.72,r*.72,far?K.brass.slice(0,3):K.brass.slice(1,4));s.ell(...L[1],r*.38,r*.38,m.slice(1,4));if(!far)for(let i=0;i<3;i++)feather(s,L[1],104+i*26,17-Math.abs(i-1)*3,4,[K.coal[0],K.coal[1],K.coal[2],K.brass[3]],K.brass[3]);s.ell(...L[1],r*.72,r*.72,far?K.brass.slice(0,3):K.brass.slice(1,4));s.ell(...L[1],r*.42,r*.42,k1(K.wine[1]));s.ell(...L[1],r*.2,r*.2,K.brass.slice(2,5));
   const e=L[2],z=far?.82:1.12;/* forearm plates, then hooked talons */for(const k of[.45,.68,.9]){const q=[lerp(L[1][0],e[0],k),lerp(L[1][1],e[1],k)],a=Math.atan2(e[0]-L[1][0],e[1]-L[1][1])*57.3,w=r*(.98-k*.3);fill(s,sm([pt(q,a+90,w),pt(pt(q,a+50,w*.9),a,2),pt(q,a,w*1.05),pt(pt(q,a-50,w*.9),a,2),pt(q,a-90,w),pt(q,a+180,w*.5)],1,4),m,{b:bb+.1});line(s,sm([pt(q,a+90,w),pt(q,a,w*1.05),pt(q,a-90,w)],0,5),K.brass[far?1:3])}
   s.ell(...e,r*.72,r*.62,m.slice(far?0:1,far?3:4));for(const[a,l]of(far?[[-50,19],[-16,24],[18,23],[58,15]]:[[-52,20],[-22,25],[10,25],[44,19]])){const b0=ca+a,k0=pt(e,b0,l*.5*z),tp=pt(k0,b0+(far?-38:lerp(-10,-34,(a+52)/96)),l*.66*z);tube(s,sm([e,k0,tp],0),k=>k<.42?lerp(4,3.6,k)*z:lerp(4.2,.5,(k-.42)/.58)*z,K.coal,{b:bb,flat:1,pat:(k,u)=>k>.42?K.brass[clamp(Math.floor(3.2-u*1.6-(far?1:0)),0,4)]:null})}};
  if(fly){/* wings of fire, and a driving wheel burning behind the skull */
   const fp=S(t*2.2)*.5+QV(o,'wing'),wing=(rx,ry,dir,n,len,deep)=>{for(let i=n-1;i>=0;i--){const k=i/(n-1),q=p(rx+X9*.5,ry+Y9*.5);const a=dir+(k*88-18)*(dir<180?-1:1)+fp*(dir<180?-16:16)*(1-k*.3),l=len*(1-k*.42);feather(s,q,a,l,11-k*3,deep?[K.wine[0],K.wine[1],K.wine[2],K.wine[3]]:[KN.wine[1],KN.red[0],KN.red[1],hot[1]],0,(dir<180?-1:1)*(10+S(t*3+i)*4));if(!deep)feather(s,q,a,l*.62,7-k*2,[KN.red[0],hot[0],hot[1],hot[2]],0,(dir<180?-1:1)*7)}};
   wing(40,92,212,7,82,1);wing(54,90,150,9,104,0);
   const wc=p(20+X9*.9,92+br*3+Y9*.9),wr=42,wa=t*2.4+QV(o,'ws');for(let i=0;i<20;i++)flame([wc[0]+C0(i*.314)*wr,wc[1]+S(i*.314)*wr],90-i*18,19+S(i*2.3+t*5)*5,4.6,i);for(let a=0;a<6.283;a+=.012)for(let k=0;k<6;k++)s.px(wc[0]+C0(a)*(wr-k),wc[1]+S(a)*(wr-k),k===0||k===5?INK:k<3?K.brass[3]:K.brass[1]);for(let i=0;i<10;i++){const a=wa+i*.6283;s.cap(wc[0]+C0(a)*9,wc[1]+S(a)*9,wc[0]+C0(a)*(wr-5),wc[1]+S(a)*(wr-5),1.5,1.5,k1(hot[i&1?0:1]))}}
  if(!fly)limb([[22,58+br],[-6,66+br*2],[-32,46+br*2+S(t*1.3)*3]],10,1,-52,1);
  if(fly)for(let i=0;i<9;i++)flame(Q[Math.floor(i*Q.length*.012)].slice(0,2),270-20+i*5,26,4.5,i);
  /* mane behind the neck first, so the carriages sit in it */
  for(let i=0;i<19;i++){const q=Q[Math.floor(Q.length*((fly?.5:.69)+i*(fly?.026:.0168)))],w=R0(q[5]),a=Math.atan2(q[2],q[3])*180/PI;flame([q[0]+q[2]*w*.6,q[1]+q[3]*w*.6],a-34,40+S(i*1.7)*7+i*.6,7.2,i)}
  for(let n=0;n<N;n++){const a=n*cl,z=(n+1)*cl,m=n&1?K.vio:K.wine,seg=Q.filter(q=>q[5]>=a-1&&q[5]<z+1);if(!seg.length)continue;
   for(const q of seg){const w=R0(q[5])+1.4;for(let u=-w;u<=w;u+=.5)s.px(q[0]+q[2]*u,q[1]+q[3]*u,INK)}
   for(const q of seg)if(Math.abs((q[5]-a)%11-6)<.26){const w=R0(q[5]),c=[q[0]-q[2]*(w+1.4),q[1]-q[3]*(w+1.4)];s.ell(...c,4.4,4.4,k1(INK));s.ell(...c,3.4,3.4,K.brass.slice(1,4));s.ell(...c,1.5,1.5,k1(K.coal[1]))}
   for(const[X,Y,nx,ny,,d]of seg){const w=R0(d),e=d-a;for(let u=-w;u<=w;u+=.5){const v=u/w,lit=-(nx*.72+ny*.7)*v,tn=mm=>mm[clamp(Math.floor((.52+lit*.52)*5+(bayer(X+nx*u|0,Y+ny*u|0)-.5)*.6),0,4)];let c;
     if(e<4)c=e<1.2?INK:tn(K.coal);else if(e<5.4)c=tn(K.brass);else if(v>.68)c=tn(K.coal);else if(v>.6||v<-.64&&v>-.74)c=tn(K.brass);else if(v>-.08&&v<.44){const ce=(cl-7)/3,g=(e-6.5)%ce,wi=Math.floor((e-6.5)/ce),win=e>6.5&&e<cl-.6&&g>1&&g<ce-1.6&&!(v>.34&&(g<2||g>ce-2.6));if(win){const k=(n*5+wi*3)%7,head=Math.hypot(g-ce/2+.3,(v-.2)*w)<1.9||v<.12&&Math.abs(g-ce/2+.3)<2.6;c=rg?hot[clamp(Math.floor(1.4+S(t*7+d+u)*1.3+v*2),0,3)]:k===0?K.coal[1]:head&&k<5?K.wine[1]:v>.34?hot[2]:hot[1]}else c=tn(m)}else if(v<-.74)c=tn(K.coal);else c=Math.abs(v+.34)<.05?tn(K.brass):tn(m);s.px(X+nx*u,Y+ny*u,c)}}}
  if(!fly){/* rails bent out of the floor where it holds on */
  for(const[u,z,l]of[[-64,1,26],[-52,.9,34]]){const R=sm(put(p,[[u+70,-2],[u+36,-1],[u+12,1],[u-4,9*z],[u-9,l*z]]),0);tube(s,R,[2.1,1.5],K.brass,{flat:1,b:-.12});line(s,R.map(([a,c])=>[a-.6,c-1]),K.cream[3])}for(let i=0;i<4;i++){const q=p(-58+i*15,1+(i?0:5));fill(s,[[q[0]-7,q[1]+2],[q[0]+5,q[1]+4],[q[0]+6,q[1]+1],[q[0]-6,q[1]-1]],K.hair.slice(0,3))}
  limb([[6,42+br],[-20+QV(o,'cx')*.4,52+br+QV(o,'cy')*.5],[-38+QV(o,'cx'),15+QV(o,'cy')]],14,0,-20+QV(o,'ca'),.8);}else{/* claws tucked under the throat */limb([[52+X9*.4,76+Y9*.4],[22+X9*.7,58+Y9*.7+br*2],[-6+QV(o,'cx')+X9,44+Y9+QV(o,'cy')+br*3]],11,0,-58+QV(o,'ca'),.9);}
  /* ---- head ---- */
  const ang=(-13+br*2-rg*5+QV(o,'pit'))*PI/180,o0=p(-4+X9,(fly?84:117)+br*3+Y9),rot=(c,A)=>(a,v)=>[c[0]-a*HZ*C0(A)+v*HZ*S(A),c[1]-a*HZ*S(A)-v*HZ*C0(A)],h=rot(o0,ang),j0=h(6,-7),J=rot(j0,ang-open*24*PI/180);
  /* swept blades behind the jaw */
  for(let i=0;i<7;i++)flame(h(-2,16-i*4),152-i*21,42-Math.abs(i-2)*3,8,i+30);
  for(let i=6;i>=0;i--){const a=146-i*20;feather(s,h(4,15-i*4.2),a+S(t*1.3+i)*2,31-Math.abs(i-2)*2.4,6,[K.coal[0],K.coal[1],K.coal[3],K.brass[3]],K.brass[3],3)}
  /* horns: far, then near */
  for(const[dx,bb,z]of[[9,-.28,.9],[0,.1,1]])tube(s,sm([h(22+dx,17),h(8+dx,27*z),h(-12+dx,31*z),h(-28+dx,42*z),h(-33+dx,57*z)],0),[6.4*z,.8],K.brass,{b:bb,pat:(k,u,d)=>d%7<1.2&&k<.72?K.brass[bb<0?0:1]:k>.9?K.cream[4]:null});
  /* throat: a furnace */
  fill(s,[h(4,-2),h(58,-5),J(50,0),J(2,0)],(X,Y,fx,fy)=>{const v=fx*.7+(.5-Math.abs(fy-.5))*.8+S(X*.5+t*8+Y*.3)*.1+rg*.2;return v>.9?hot[3]:v>.68?hot[2]:v>.48?hot[1]:v>.3?K.red[1]:K.wine[1]});
  /* lower jaw: the cowcatcher, one solid wedge with ribs */
  const jw=sm([J(-6,3),J(8,1),J(36,0),J(56,1),J(66,7),J(67,1),J(58,-10),J(40,-15),J(14,-14),J(-4,-8)],1,5);fill(s,jw,K.coal,{b:.12});for(let i=0;i<7;i++)s.cap(...J(16+i*6.2,-1),...J(10+i*6.4,-13.5),1.1,1.1,K.brass.slice(1,4));line(s,sm([J(-4,-8),J(14,-14),J(40,-15),J(58,-10),J(67,1),J(66,7)],0),K.brass[3],3);line(s,sm([J(8,1),J(36,0),J(56,1)],0),K.brass[4],2);
  const fang=(f,a,l,w,g)=>fill(s,[f(a-w,0),f(a+w,0),f(a+g,l)],[K.cream[2],K.cream[3],K.cream[4]],{b:.15});for(const[a,l]of[[20,5],[29,6],[38,7],[47,8]])fang(J,a,l,2.8,1);fang(J,57,14,3.4,3);
  /* boiler skull */
  const bo=sm([h(-10,-7),h(-12,8),h(-4,20),h(12,23),h(36,20),h(58,19),h(65,11),h(65,-3),h(58,-9),h(34,-7),h(12,-8)],1,6);fill(s,bo,(X,Y)=>{const c=(-(Y-o0[1])*C0(ang)+(X-o0[0])*S(ang))/HZ,v=clamp((c+9)/31,0,1),q=v>.7&&v<.8?1.15:v*.95;return K.coal[clamp(Math.floor(q*5+(bayer(X,Y)-.5)*.7),0,4)]});
  for(const a of[30,48])for(let c=-7.6;c<=19.6;c+=.4)for(let i=0;i<2.6;i+=.5)s.px(...h(a+i,c),K.brass[clamp(Math.floor((c+8)/28*5),0,4)]);for(const a of[36,42,54])for(const c of[14,-3])s.ell(...h(a,c),1.1,1.1,k1(K.brass[3]));
  line(s,sm([h(8,-8),h(34,-7),h(58,-9)],0),K.brass[3],3);for(const[a,l]of[[18,5],[27,6],[36,7],[45,8]])fang((u,v)=>h(u,-8-v),a,l,2.8,1);fang((u,v)=>h(u,-8-v),57,17,3.6,2);
  /* cheek plates */
  for(const[a,c,z]of[[-2,-3,1],[7,-1,.86]]){const P=sm([h(a+12*z,c+9*z),h(a+3*z,c+13*z),h(a-15*z,c+6*z),h(a-6*z,c),h(a-12*z,c-9*z),h(a+6*z,c-7*z)],1,5);fill(s,P,K.coal,{b:.2});line(s,[...P,P[0]],K.brass[3])}orb(s,h(6,-3),3.4,[K.brass[1],K.brass[3],K.brass[4]]);
  /* eye, deep under a brass brow */
  fill(s,[h(15,8),h(36,13),h(41,7),h(32,-1),h(19,.6)],k1(INK));fill(s,[h(18,7),h(35,11.4),h(38.6,6.6),h(31,1.4),h(21,2.4)],rg?[K.red[1],K.red[2],K.red[3]]:[hot[1],hot[2],hot[3]]);fill(s,[h(27.4,11),h(30.4,11),h(29.4,1),h(28,1.4)],k1(K.wine[0]));
  const bw=sm([h(14,8),h(24,11),h(40,13.4),h(45,9),h(44,15),h(32,20),h(16,21),h(6,16)],1,5);fill(s,bw,K.brass,{b:.08});line(s,sm([h(14,8),h(24,11),h(40,13.4),h(45,9)],0),K.brass[0]);line(s,sm([h(44,15),h(32,20),h(16,21)],0),K.brass[4]);
  /* chimney */
  fill(s,[h(49,17),h(59,17),h(58,27),h(62,32),h(45,32),h(49,27)],K.coal,{b:.12});s.cap(...h(45,32.5),...h(62,32.5),1.8,1.8,K.brass.slice(2,5));{const pf=[];for(let i=0;i<16;i++){const k=i/16+(t*.12)%(1/16);pf.push([...h(54-k*66+S(i*2.4)*5*k,36+S(Math.min(1,k*1.1)*2.2)*11+C0(i*3.1)*5*k),(2.6+S(k*2.8)*7.5*(.75+.25*S(i*1.7)))*(k>.85?(1-k)/.15:1),k])}for(const[q,o1,sc]of[[0,0,1],[1,-1.6,.8],[2,-3,.52]])for(const[X,Y,z,k]of pf)s.ell(X+o1*.6,Y+o1*z*.13,Math.max(.5,z*sc),Math.max(.5,z*sc*.82),k1((k<.2+rg*.3?[K.red[0],hot[0],hot[1]]:[K.steam[0],K.steam[1],K.steam[2+(rg?0:1)]])[q]))}
  /* face plate and lamp */
  const fc=h(65,5);if(o){o.tip=[fc[0]-4,fc[1]];o.mouth=h(52,-14)}s.ell(...fc,8.4,17,k1(INK));s.ell(...fc,7.4,15.8,K.brass.slice(1,4));s.ell(fc[0]-.6,fc[1],5.6,13.2,K.coal.slice(1,4));for(let i=0;i<10;i++){const a=i*.628;s.ell(fc[0]+C0(a)*6.5,fc[1]+S(a)*14.5,.9,.9,k1(K.brass[4]))}orb(s,[fc[0]-3,fc[1]-1],8.6,rg?[K.red[1],K.red[2],K.red[3],hot[3]]:hot,K.brass.slice(1,4));
  for(let i=0;i<20+rg*20;i++){const k=(t*.7+i*.137)%1,q=h(48+k*48+S(i*9)*8,-12-S(k*3)*10+i%5*4-k*12);s.px(...q,hot[i%4]);if(i%3===0)s.px(q[0]+1,q[1],hot[2])}},lights:[[-82,110,70,'#ffc060',.3],[-30,92,50,'#ff6a2c',.26],[60,40,60,'#ff9a3c',.14]]};
}
