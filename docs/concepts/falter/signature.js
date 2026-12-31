/* Two ideas for the parry hero's signature weapon. Loaded after heroes.js. Each is drawn like the old glaive:
   (sprite, hand, angle, time, stored parries 0-10, hot, open 0-1) and returns its tip. l runs along the weapon, o across it */
(()=>{const N=NH,{K,Q,M,curve,add}=N,PI=Math.PI;
/* two cords wound round each other, instead of a plain stick */
const twist=(s,q,a,b,hot,c1=K.band,c2=K.ivory)=>{s.cap(...q(a),...q(b),1.1,1.1,c1);for(let l=a;l<b;l+=.6){const k=Math.sin((l-a)*.62);s.cap(...q(l,k*1.7),...q(l+.6,Math.sin((l+.6-a)*.62)*1.7),.7,.7,Math.cos((l-a)*.62)>0?(hot?K.lil:c2):M(hot?K.lil[0]:c1[2]))}};
const edge=(s,pts,c)=>{for(let i=0;i+1<pts.length;i++)s.line(...pts[i],...pts[i+1],c)};

/* 1. The eye. Two blades are its lids, ten barbs its lashes: one lights up for every stored parry. It opens when he parries */
function eye(s,h,a,t,n,hot,open){const q=Q(h,a),e=Math.max(0,open),A=17,cx=42;twist(s,q,-33,A+2,hot);
 /* foot: a small closed lid */s.poly([q(-32,0),q(-36,-3.4),q(-43,0),q(-36,3.4)],K.band);s.line(...q(-41),...q(-34),K.lil[hot?2:1]);
 const side=g=>{const L=g<0?60:45,off=k=>Math.sin(PI*Math.pow(k,.9)),th=k=>(1.6+5.6*Math.sin(PI*Math.pow(k,.62)))*(1-k*.4),inn=[],out=[];
  for(let i=0;i<=14;i++){const k=i/14,l=A+k*L,m=(.5+8.2*e)*off(k)*(k>.8?1-(k-.8)*1.2:1)+(g<0?-1:0)*Math.max(0,k-.72)*9,o=m+th(k)*(k>.97?.1:1);inn.push(q(l,g*m));out.push(q(l-.5,g*o))}
  /* lashes, swept back */for(let i=0;i<5;i++){const k=(.15+i*.12)*45/L,o=((.5+8.2*e)*off(k)+th(k)),l=A+k*L,z=4+Math.sin(PI*(i+1)/6)*(2+2.4*e),lit=hot||n>i*2+(g<0?0:1);s.poly([q(l-3,g*(o-2)),q(l-4.4-z*.8,g*(o+z)),q(l-.4,g*(o+z*.35)),q(l+3,g*(o-2))],lit?K.lil:K.steel)}
  s.poly([...out,...[...inn].reverse()],K.steel);const mid=inn.map((p,i)=>N.L3(p,out[i],.52));s.poly([...mid.slice(0,13),...inn.slice(0,13).reverse()],K.band);edge(s,out.slice(1),hot?K.lil[2]:K.steel[2]);if(e>.1)edge(s,inn.slice(1,-1),K.lil[1]);return out[14]};
 side(1);const tip=side(-1);
 if(e<.25)s.line(...q(A+5),...q(A+37),K.lil[1+(Math.sin(t*2)>.4?1:0)]);
 else{const r=6.4*Math.min(1,e*1.15),c=q(cx-3);for(let i=0;i<40;i++){const u=i/40*2*PI;s.px(c[0]+Math.cos(u)*(r+.6),c[1]+Math.sin(u)*(r+.6),K.lil[0])}s.ell(...c,r,r,M(K.lil[0]));s.ell(...c,r*.74,r*.74,M(K.lil[1]));s.ell(...c,r*.42,r*.42,M(K.lil[2]));s.cap(...q(cx-3,-r*.75),...q(cx-3,r*.75),.8,.8,M(K.ink[0]));s.px(c[0]-2,c[1]-2,WHITE)}
 /* collar */s.cap(...q(A,-3.4),...q(A,3.4),1.5,1.5,K.ivory);s.poly([q(A-1,-3),q(A-6,-7),q(A+3,-3.6)],K.ivory);s.poly([q(A-1,3),q(A-6,7),q(A+3,3.6)],K.ivory);return tip}

/* 2. Half of it is real. One great hooked blade of steel, and opposite it the same blade as an echo of light. No shaft, a ring to hold it by */
function halves(s,h,a,t,n,hot,open){const sh=Math.sin(t*2.2)*.8;
 if(a>200)h=add(h,-3,-11);const q=Q(h,a),e=Math.max(open,.72*clamp(1-Math.abs(a-186)/27,0,1)),q2=Q(h,a+180-lerp(0,144,e));const half=(g,ghost)=>{const p=ghost?(l,o)=>q2(l+sh*(1-e),o):q,B=[[7,-2.6],[14,-6.4],[26,-9],[40,-7],[52,.4],[59,11],[48,4.6],[38,1.2],[27,.6],[18,2.4],[12,6.8],[11,2.6],[7,2.4]],m=ghost?(hot?[K.lildeep[2],K.lil[0],K.lil[0]]:M(K.lildeep[1])):hot?K.lil:K.steel;
  s.poly(B.map(b=>p(...b)),m);const ed=B.slice(0,6).map(b=>p(...b));edge(s,ed,ghost||hot?K.lil[hot?2:1]:K.steel[2]);
  if(ghost){edge(s,B.slice(5,10).map(b=>p(...b)),K.lil[0]);for(let i=0;i<7;i++){const k=(t*.7+i*.31)%1;s.px(...p(14+i*6,-9-k*7),K.lil[k>.5?0:1])}}
  else{s.poly([p(12,-3.4),p(25,-6),p(38,-4.4),p(47,.6),p(37,-1.6),p(25,-2.4)],K.band)}
  /* stored parries: five diamonds down each half */
  for(let i=0;i<5;i++){const l=14+i*6.4,o=-3.9+(i===0?1.2:0)+(i>3?1.5:0),lit=hot||n>i+(ghost?5:0);s.poly([p(l-1.7,o),p(l,o-1.5),p(l+1.7,o),p(l,o+1.5)],M(lit?K.lil[2]:K.lildeep[0]))}
  return p(59,11)};
 half(-1,1);const tip=half(1,0);
 s.cap(...q(-8),...q(8),1.7,1.7,K.ivory);for(let i=-2;i<3;i++)s.line(...q(i*3,-1.6),...q(i*3+1.4,1.6),K.lildeep[1]);
 for(const g of[-1,1]){s.cap(...q(g*8,-4),...q(g*8,4),1.6,1.6,K.ivory);s.ell(...q(g*8),1.6,1.6,K.lil)}
 const r=q(8,4);strandy(s,[r,add(r,-2,5),add(r,-4+Math.sin(t*2)*1.4,11)]);return tip}
const strandy=(s,P)=>{const c=curve(P,6);for(let i=0;i+1<c.length;i++)s.line(...c[i],...c[i+1],K.lil[1])};
NH.sig={eye,halves}})();
