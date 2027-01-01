/* The weaver again. She leans in, the gown is real cloth, and what she weaves rises off the floor and becomes the sky. rage: the eyes open and the night is finished */
{const{S,C0,ramp,sm,fill,blob,tube,line,feather,orb,tassel,along,bayer}=A3,{K,k1,P0,put}=KTN,PI=Math.PI,h1=(X,Y)=>{const v=S((X|0)*127.1+(Y|0)*311.7)*43758.5;return v-Math.floor(v)};
const DUSK=ramp('#0e1030','#1a1c52','#33267a','#5a318f','#8c3f98','#c4508c','#ee7478','#ffa468','#ffd27c'),NIGHT=ramp('#060818','#0c1030','#141a4c','#1e2a6c','#2c4490','#3c68b0','#58a0cc','#8cdce0','#d8fff0');
CAST.weaver2={boss:1,wide:90,glow:.5,draw(s,x,y,t,o){const rg=o.rage||0,sky=rg?NIGHT:DUSK,b=S(t*.9)*1.4,p=P0(x,y),hub=p(12,114+b),RR=60,rot=t*(rg?16:5),th=rg?K.cyan:K.lamp,star=(X,Y,m)=>{const q=h1(X,Y);return q>.99?K.pale[4]:q>.975?m[Math.min(8,5)]:0};
  /* wheel */
  for(let i=0;i<60;i++){const a=i*6+rot,pl=S(t*2.6+i*.7);s.line(...pt(hub,a,15),...pt(hub,a+16,RR),i%5?(pl>.75?(rg?K.cyan[1]:K.silk[3]):K.plum[2]):K.gold[3])}
  for(const[R1,w]of[[RR,5],[RR-8,1],[38,1]])for(let a=0;a<360;a+=.3){const q=a*PI/180,l=.5-.5*(C0(q)*.7+S(q)*.7);for(let k=0;k<w;k++)s.px(hub[0]+C0(q)*(R1+k),hub[1]+S(q)*(R1+k),w>1&&(k===0||k===4)?K.gold[l>.5?4:2]:w>1&&((a+rot)%15<2)?K.plum[1]:K.gold[clamp(Math.floor(l*4),1,3)])}
  for(let i=0;i<8;i++){const a=i*45+rot,q=pt(hub,a,RR+4);for(const g of[-26,26])feather(s,q,a+g,9,2.4,K.gold);feather(s,q,a,17,4,K.gold,rg?K.cyan[1]:K.silk[3]);orb(s,q,3.4,i&1?K.pink:K.cyan,K.gold.slice(1,4))}
  /* the finished cloth: up off the floor and away */
  const road=(P,w0,ph,hi)=>{const Q=along(sm(put(p,P),0,12),.4);for(const[X,Y,nx,ny,k,d]of Q){const tw=S(k*7+t*.8+ph),w=w0*(.42+.58*Math.abs(tw))*(k<.08?.4+k*7.5:1);for(let u=-w;u<=w;u+=.45){const v=u/w,e=Math.abs(u)>w-1.3,X1=X+nx*u,Y1=Y+ny*u;if(e){s.px(X1,Y1,K.gold[tw>0?3:2]);continue}const st=star(X1,Y1,sky),n=tw>0?lerp(6.6,1.2,Math.min(1,k*1.3))+v*.8+S(d*.16+v*2)*.7:1+v*.4;s.px(X1,Y1,tw>0&&st&&k>.3?st:sky[clamp(Math.round(n+(bayer(X1|0,Y1|0)-.5)*.9+(hi||0)),0,8)])}}};
  road([[40,12],[84,12],[108,34+S(t)*2],[104,70],[90,100],[98,136+S(t*.9)*3],[120,172]],10,0);
  /* hair: one dark river */
  const hw=S(t*1.1)*3;for(let i=0;i<13;i++){const k=i/12;feather(s,p(-2+k*10,132-k*6+b),lerp(74,22,k)+S(t*1.2+i*.5)*3,74-Math.abs(k-.4)*26,6,[K.ink[0],K.ink[0],K.ink[1],i%3?K.ink[2]:K.plum[3]],0,hw+14-k*20)}
  /* arms. m: sleeve colours, L: length of the hanging sleeve */
  const hand=(e,a,z,m,cur)=>{for(const[g,l]of[[-34,.8],[-14,1.05],[3,1.12],[20,1],[58,.62]]){const k=pt(e,a+g,5.5*z*l),q=pt(k,a+g+cur*(g>40?-.6:1),5.6*z*l);tube(s,sm([e,k,q],0,4),[1.5*z,.55*z],m);}s.ell(...e,2.7*z,2.5*z,m.slice(1,4))};
  const tips=(e,a,z,cur)=>[[-34,.8],[-14,1.05],[3,1.12],[20,1]].map(([g,l])=>pt(pt(e,a+g,5.5*z*l),a+g+cur,5.6*z*l));
  const arm=(A,a,z,cur,m,L,bb)=>{const P=A.map(([u,v],i)=>p(u,v+b+(i?S(t*1.1+A[2][0])*i*.9:0))),[s0,e0,h0]=P,g=h0[0]<e0[0]?-1:1;
   const C=sm(P,0,10);tube(s,C,k=>lerp(7.5,4,k)*Math.min(1.15,z),m,{b:bb});
   const w=S(t*1.3+A[2][1])*2,d=[pt(e0,0,0),[lerp(e0[0],h0[0],.86),lerp(e0[1],h0[1],.86)-3],[h0[0]-g*1+w*.4,h0[1]+L*.45],[h0[0]-g*5+w,h0[1]+L],[lerp(e0[0],h0[0],.5)+w,lerp(e0[1],h0[1],.5)+L*.72],[e0[0],e0[1]+6]],D=sm(d,1,7);
   fill(s,D,(X,Y,fx,fy)=>{const fo=S((X-h0[0])*.42+(Y-h0[1])*.1),v=.95-fy*.45-fx*.4+fo*.17+bb;return m[clamp(Math.floor(v*5+(bayer(X,Y)-.5)*.6),0,4)]});line(s,D.slice(7,23),K.gold[3],2);
   const wr=[lerp(e0[0],h0[0],.84),lerp(e0[1],h0[1],.84)];tube(s,[wr,h0],[2.5*z,2*z],K.pale);for(const k of[.3,.6])s.ell(lerp(wr[0],h0[0],k),lerp(wr[1],h0[1],k),2.9*z,2.9*z,K.gold.slice(2,5));hand(h0,a,z,K.pale,cur);return[h0,tips(h0,a,z,cur)]};
  /* two at the wheel */
  const HA=arm([[14,94],[46,112],[62,148]],168,1,10,K.ink,26,-.05),HB=arm([[-10,96],[-44,108],[-58,138]],-164,1,-10,K.ink,26,.1);for(const[hh,g]of[[HA,1],[HB,-1]])for(const q of hh[1])s.line(...q,...pt(hub,Math.atan2(q[0]-hub[0],q[1]-hub[1])*57.3+g*9,RR),th[2]);
  /* ---- gown: overlapping panels of cloth ---- */
  const pan=(a0,a1,L,wv,sh,yk=.5)=>{const c=p(6,68+b*.5),P=[c];const hem=[];for(let i=0;i<=14;i++){const k=i/14,a=lerp(a0,a1,k)*PI/180,l=L*(1+S(k*PI*2+wv+t*.8)*.05+S(k*PI)*.05);hem.push([c[0]+S(a)*l,y+3-(1-C0(a))*13+S(k*9+wv)*1.3])}
   const E0=sm([c,[lerp(c[0],hem[0][0],.34),lerp(c[1],hem[0][1],.36)],[lerp(c[0],hem[0][0],.66),lerp(c[1],hem[0][1],.72)],hem[0]],0,7),E1=sm([hem[14],[lerp(c[0],hem[14][0],.66),lerp(c[1],hem[14][1],.72)],[lerp(c[0],hem[14][0],.34),lerp(c[1],hem[14][1],.36)],c],0,7),poly=[...E0,...hem,...E1];
   fill(s,poly,(X,Y)=>{const dx=X-c[0],dy=Y-c[1],l=Math.hypot(dx,dy*1.2),am=Math.atan2(dx,dy)*57.3,q=clamp((am-a0)/(a1-a0),0,1),D=clamp(dy/68*.74+Math.abs(dx)/L*.34-.02,0,1),f=S(q*PI*3+l*.02)*.55-(q-.5)*1.3*sh,n=D**1.1*8.2+f,st=D<.62&&star(X,Y,sky);return st||sky[clamp(Math.round(n+(bayer(X,Y)-.5)*.9),0,8)]});
   line(s,E0,sky[1]);line(s,hem,K.gold[4]);line(s,hem.map(([u,v])=>[u,v-1.4]),K.gold[3]);line(s,hem.map(([u,v])=>[u,v-5]),K.gold[2]);for(let i=1;i<14;i+=2){const q=hem[i];s.ell(q[0],q[1]-3.4,1.2,1.2,k1(rg?K.cyan[1]:K.ink[1]))}};
  pan(-88,-52,106,0,1);pan(88,54,92,2,-1);pan(-64,-22,72,1,1);pan(68,26,74,3,-1);pan(-36,8,62,2,.6);pan(44,2,62,.5,-.7);pan(-16,22,60,1.4,.2);
  /* body: leaning in from a narrow waist */
  blob(s,put(p,[[-16,98+b],[-17,86+b],[-6,70+b],[-4,58],[17,58],[17,72+b],[20,88+b],[17,98+b],[2,102+b]]),(X,Y,fx,fy)=>{const v=.9-fx*.75-fy*.1+S(X*.5-Y*.2)*.1;return star(X,Y,sky)&&h1(X,Y)>.99?K.pale[3]:K.ink[clamp(Math.floor(v*4.4+(bayer(X,Y)-.5)*.5),0,4)]});
  for(let i=0;i<4;i++)line(s,sm(put(p,[[-13+i*2.4,88-i*6+b],[1,82-i*6+b],[17-i*.8,89-i*6+b]]),0),K.gold[3]);
  /* sash, clasp, ties */
  blob(s,put(p,[[-8,70],[-10,62],[-7,55],[6,52],[20,56],[21,64],[18,70],[6,67]]),K.rose,{b:.08});line(s,sm(put(p,[[-8,70],[6,67],[18,70]]),0),K.gold[4]);line(s,sm(put(p,[[-7,55],[6,52],[20,56]]),0),K.gold[3],2);
  for(const[u,l,g]of[[2,46,-1],[9,40,1]]){const C=sm(put(p,[[u,60],[u+g*7,44],[u+g*6+S(t*1.1)*3,30],[u+g*13+S(t*1.1-.6)*4,60-l]]),0);tube(s,C,[2.2,4],K.rose,{flat:1,b:.06,pat:(k,w,d)=>Math.abs(w)>.8?K.gold[3]:d%9<1.2&&k>.5?K.gold[2]:null});tassel(s,C[C.length-1],8,K.gold.slice(2,5),k1(K.gold[4]),S(t)*2)}orb(s,p(5,61),5.4,K.cyan,K.gold.slice(2,5));
  /* collar: two great petals, open at the throat */
  for(const[P,bb]of[[[[2,92+b],[10,100+b],[24,108+b],[42,106+b],[33,94+b],[20,84+b],[8,82+b]],-.12],[[[2,92+b],[-7,101+b],[-21,110+b],[-39,106+b],[-30,94+b],[-18,83+b],[-4,80+b]],.14]]){const Q=sm(put(p,P),1,7);fill(s,Q,K.rose,{b:bb});line(s,[...Q,Q[0]],K.gold[3]);line(s,sm(put(p,[P[0],[(P[2][0]+P[4][0])/2,(P[2][1]+P[4][1])/2-1],P[3]]),0),K.rose[bb>0?4:3])}
  orb(s,p(1,88+b),5,K.lamp,K.gold.slice(1,4));for(const[u,v]of[[-7,90],[9,90]])orb(s,p(u,v+b),2.5,K.pink,K.gold.slice(1,4));
  /* right arm with the needle, as long as she is tall */
  const na=-152+S(t*.9)*1.5,HN=p(54,82+b+S(t*1.1+54)*1.8),N0=pt(HN,na+180,52),N1=pt(HN,na,92);
  const needle=()=>{const e=pt(N1,na+180,10);tube(s,[N0,pt(HN,na,60),N1],k=>k>.75?lerp(2.6,.5,(k-.75)*4):lerp(1.8,2.6,k),K.gold,{b:.12,flat:1});const ey=pt(N0,na+180,5);for(let a=0;a<6.3;a+=.12){const q=pt(pt(ey,na,C0(a)*9),na+90,S(a)*3.6);s.ell(...q,1.2,1.2,K.gold.slice(2,5))}line(s,sm([ey,[ey[0]-12,ey[1]+5+S(t*2)*2],[ey[0]-30,ey[1]-4],p(20,12),p(-20,6)],0),th[2])};
  needle();arm([[17,88],[48,66],[54,82]],-150,1.25,46,K.plum,30,0);
  /* left arm, reaching over the fighters, every finger on a string */
  const HL=arm([[-14,90],[-50,82],[-84,98]],-62,1.5,-44,K.plum,38,.12);HL[1].forEach((q,i)=>{const e=p(-101+i*13,2-i*1.5);line(s,sm([q,[q[0]-5+i*4,q[1]+34+S(t*2+i)*2],e],0),th[i&1?1:2]);s.ell(...e,1.4,1,k1(th[3]))});
  {const cn=p(-52,46+b+S(t*1.3)*3);HL[1].forEach((q,i)=>line(s,sm([q,[q[0]+8,q[1]+20+i*4],cn],0),th[i&1?1:2]));for(let i=0;i<8;i++){const a=i*45+t*20,l=i&1?6:13+S(t*3)*2;s.line(...cn,...pt(cn,a,l),th[i&1?1:2])}orb(s,cn,5,th)}
  /* ---- head, tilted ---- */
  const la=(S(t*.7)*2.2+7)*PI/180,h=(u,v)=>p(-7+(u*C0(la)-v*S(la))*1.16,121+b+(v*C0(la)+u*S(la))*1.16);tube(s,sm([p(0,92+b),p(-1,102+b),h(1,-6)],0),[4,3.6],K.pale,{b:-.16});for(let i=0;i<2;i++)line(s,put(p,[[-4.5,97+i*3+b],[3,97+i*3+b]]),K.gold[3]);
  for(let i=-5;i<=5;i++){const a=187+i*17-la*0,q=h(0,8),l=36-Math.abs(i)*1.8+(i%2?-7:0);s.cap(...q,...pt(q,a,l),1.4,.8,K.gold.slice(1,4));const e=pt(q,a,l);i%2?orb(s,e,2.2,rg?K.cyan:K.pink):feather(s,pt(e,a+180,2),a,11,2.7,K.gold,rg?K.cyan[2]:0)}
  blob(s,[h(-11,1),h(-12,12),h(-6,19),h(6,19),h(12,12),h(12,1),h(9,-11),h(-8,-9)],K.ink,{b:-.05});
  for(const g of[-1,1]){tube(s,sm([h(g*3,15),h(g*15,18),h(g*25,29),h(g*21,44)],0),[4.4,.8],K.gold,{b:g<0?.16:0,pat:(k,u,d)=>d%8<1&&k<.7?K.gold[1]:null});for(const[u,v,l]of[[12,2,15],[16,7,11]]){const q=h(g*u,v),z=S(t*1.4+u)*1.4;line(s,[q,[q[0]+z,q[1]+l]],K.gold[3]);s.ell(q[0]+z,q[1]+l,1.6,2.2,K.cyan.slice(0,3))}}
  blob(s,[h(-8,11),h(0,14),h(8,11),h(8.2,3),h(5,-6),h(-.6,-10.4),h(-5.6,-6),h(-8.4,3)],K.pale,{b:.26});fill(s,sm([h(-9,11),h(-4,8),h(0,11.6),h(4,8),h(9,11),h(5,16),h(-5,16)],1,4),K.ink,{b:.1});orb(s,h(0,12.4),2.8,K.cyan,K.gold.slice(2,5));
  for(const g of[-1,1]){const e=u=>u*g-.5;if(rg){fill(s,[h(e(8.4),8),h(e(.8),3),h(e(2.6),-.8),h(e(7.6),.8)],k1(INK));fill(s,[h(e(7.2),5),h(e(2),1.8),h(e(3.4),.6),h(e(6.8),2)],k1(K.cyan[1]));s.line(...h(e(6),3.6),...h(e(3.4),1.9),K.cyan[3]);for(let v=-2;v>-7;v--)s.px(...h(e(5),v),K.cyan[0])}else{line(s,sm([h(e(6.8),3.8),h(e(4),1.8),h(e(1.6),2.8)],0,4),K.ink[0],2);s.line(...h(e(5.8),2),...h(e(3),1.5),K.lamp[2]);s.px(...h(e(4),-1),K.lamp[1]);s.px(...h(e(4),-2.8),K.lamp[1])}if(!rg)line(s,sm([h(e(7),6.8),h(e(4.4),7.4),h(e(2),6)],0,4),K.pale[1])}
  s.line(...h(-1.4,-5.4),...h(.8,-5.4),K.rose[2]);s.px(...h(-.4,-6.4),K.rose[3]);line(s,[h(-.6,1.4),h(-1.4,-2)],K.pale[1]);
  for(let i=0;i<18;i++){const k=(t*.16+i*.071)%1,q=p(-104+i*13+S(i*5)*6,2+k*90);s.px(...q,th[i%3+1])}},lights:[[-7,121,80,'#ffb878',.14],[0,20,90,'#ff9a6a',.12]]};
}
