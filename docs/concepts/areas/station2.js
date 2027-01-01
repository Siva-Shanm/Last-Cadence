/* The last station, second round: new common enemies to choose from, and the train again, better */
{const{S,C0,ramp,glow,sm,fill,blob,tube,line,feather,orb,tassel,along,bayer}=A3,{K,k1,P0,put}=KST,hot=K.amber;
const PI=Math.PI;
/* medium, first option: a hound that still waits for somebody, and brought a light */
CAST.hound={wide:34,glow:.55,draw(s,x,y,t,o){const b=S(t*1.7)*.8,p=P0(x,y),sw=S(t*1.7-.8)*2.4,D=[K.coal[0],K.coal[1],K.coal[2],K.coal[3]],hv=b+S(t*.8)*1.2;
  const silk=(u,v,a,l,w,hi)=>feather(s,p(u,v+b),a+sw,l,w,[K.coal[0],K.coal[1],K.coal[hi?3:2],K.vio[hi?4:3]],0,sw*.6);
  /* tail: a long plume */
  const T=sm(put(p,[[27,47+b],[40,40],[54,46+sw],[62,62+sw*1.5],[58,76+sw*2]]),0);for(let i=0;i<16;i++){const k=i/15,q=T[Math.floor(k*(T.length-1))];feather(s,q,lerp(40,150,k)+sw*2,23-Math.abs(k-.45)*16,3.8,[K.coal[0],K.coal[1],K.vio[1],k>.6?K.amber[1]:K.vio[3]])}tube(s,T,[3.4,1.4],D);
  let li=0;const run=QV(o,'run'),rph=QV(o,'rp'),leg=(P,r,bb)=>{const w=rph+[0,Math.PI,.8,Math.PI+.8][li++],dx=S(w)*run*24,dy=Math.max(0,C0(w))*run*11;P=P.map(([a,c],n)=>{const k=n/(P.length-1);return[a+dx*k*k,c+dy*k]});tube(s,sm(put(p,P),0,6),k=>lerp(r,1.7,Math.min(1,k*1.7)),K.coal,{b:bb});const e=P[P.length-1];blob(s,put(p,[[e[0]-6,e[1]-2],[e[0]-5,e[1]+.8],[e[0]+1,e[1]+1.6],[e[0]+2.5,e[1]-2]]),K.coal,{b:bb})};
  leg([[20,46+b],[27,31],[34,18],[28,2]],7,-.25);leg([[-16,40+b],[-29,30],[-38,18],[-36,2]],5,-.25);
  /* body: deep chest, high arched back, no waist to speak of */
  blob(s,put(p,[[-27,48+b],[-22,60+b],[-8,65+b],[10,65+b],[26,56+b],[32,44+b],[24,36+b],[10,42+b],[-3,34+b],[-15,28+b],[-25,35+b]]),K.coal,{b:.08});
  for(let i=0;i<9;i++)silk(-22+i*3.6,33+Math.abs(i-2)*1.1,-8+i*4,15-i*.8,2.4,i<4);
  leg([[24,46+b],[20,30],[29,17],[22,2]],9,.1);for(let i=0;i<5;i++)silk(27-i*1.2,38-i*4,22,12,2.3,0);leg([[-15,42+b],[-17,26],[-16,13],[-20,2]],6.4,.14);for(let i=0;i<5;i++)silk(-13,30-i*4,20,9,2,1);
  /* ribs of light where the coat parts */
  line(s,sm(put(p,[[-21,59+b],[-8,63+b],[10,63+b],[25,55+b]]),0),K.vio[4]);
  /* scarf flying from a brass collar */
  for(const[o,m,l]of[[-3,K.wine.slice(0,4),40],[2,K.wine,48]]){const C=sm(put(p,[[-24,66+b],[-10,72+o+b],[8,71+o+sw],[l-15,77+o-sw],[l+3,75+o+sw*1.5]]),0);tube(s,C,k=>2+S(Math.min(1,k*1.3)*2)*3.2,m,{flat:1,pat:(k,u,d)=>Math.abs(u)>.82?K.brass[3]:k>.9&&d%3<1?K.brass[2]:null})}
  /* neck and the long narrow head */
  tube(s,sm([p(-18,54+b),p(-28,66+b),p(-35+QV(o,'hx'),76+hv+QV(o,'hy'))],0),[10.5,6.2],K.coal,{b:.08});for(let i=0;i<6;i++)silk(-30+i*1.8,62-i*3.4,-14+i*6,13,2.6,1);
  tube(s,sm(put(p,[[-34,63+b],[-27,61+b],[-20,66+b]]),0),[2.3,2.3],K.brass);s.ell(...p(-33,60+b),2.4,2.4,hot.slice(0,3));
  const ha=QV(o,'ha')*PI/180,h=(u,v)=>p(-36+QV(o,'hx')+u*C0(ha)-v*S(ha),77+hv+QV(o,'hy')+v*C0(ha)+u*S(ha)),jw=QV(o,'jaw');if(jw){blob(s,[h(0,-4),h(-10,-6-jw*3),h(-26,-9-jw*11),h(-25,-12-jw*11),h(-8,-11-jw*5)],K.coal,{b:.05});for(let i=0;i<4;i++)fill(s,[h(-13-i*3.4,-8.4-jw*(4.6+i*1.5)),h(-16-i*3.4,-9-jw*(5+i*1.5)),h(-14.6-i*3.4,-4.6-jw*(4+i*1.5))],K.cream.slice(2));}feather(s,h(3,4),112+sw,17,4,[K.coal[0],K.coal[1],K.coal[1],K.vio[2]]);
  blob(s,[h(7,2),h(4,7),h(-4,8),h(-12,4),h(-26,-3),h(-31,-6),h(-30,-9),h(-20,-9),h(-8,-7),h(2,-6)],K.coal,{b:.14});line(s,[h(-29,-8),h(-14,-5)],INK);line(s,sm([h(-4,7),h(-12,3.6),h(-26,-3)],0),K.vio[4]);s.ell(...h(-31,-5.6),1.7,1.5,k1(INK));
  feather(s,h(2,5),96+sw*2,20,4.6,[K.coal[0],K.coal[1],K.coal[3],K.vio[3]]);fill(s,[h(-11,2.6),h(-4.4,4.4),h(-5.4,1.6)],k1(hot[1]));s.px(...h(-7,3),hot[3]);
  /* the lamp */
  const g=S(t*1.7-.4)*2.2,mo=h(-25,-8),c=[mo[0]+g+QV(o,'lx'),mo[1]+17+QV(o,'ly')],lf=QV(o,'lf');if(o)o.tip=c;if(!QV(o,'lx')&&!QV(o,'ly')){line(s,sm([h(-28,-8),[mo[0]-5+g*.5,mo[1]+7],[c[0],c[1]-8]],0),K.brass[3]);line(s,sm([h(-21,-8),[mo[0]+5+g*.5,mo[1]+7],[c[0],c[1]-8]],0),K.brass[3])}fill(s,[[c[0]-5,c[1]-5],[c[0]+5,c[1]-5],[c[0]+2,c[1]-9],[c[0]-2,c[1]-9]],K.brass);fill(s,[[c[0]-5,c[1]-5],[c[0]+5,c[1]-5],[c[0]+6,c[1]+6],[c[0]-6,c[1]+6]],k1(hot[1]));orb(s,c,4.6,hot);for(const u of[-5.5,0,5.5])s.line(c[0]+u*.9,c[1]-5,c[0]+u,c[1]+6,K.brass[1]);fill(s,[[c[0]-7,c[1]+6],[c[0]+7,c[1]+6],[c[0]+5,c[1]+9],[c[0]-5,c[1]+9]],K.brass)},lights:[[-61,52,44,'#ffb850',.26]]};

/* medium, second option: a traveller whose umbrella hides a blade */
CAST.parasol={wide:20,glow:.55,draw(s,x,y,t,o){const b=S(t*1.5)*.9,p=P0(x,y),sw=S(t*1.3)*3,sw2=S(t*1.3-1)*3;
  /* umbrella open behind the shoulder, seen from inside, turning slowly */
  const uo=QV(o,'uo',1),c=p(19+QV(o,'ux'),80+b+QV(o,'uy')),R1=36*(.16+uo*.84)*(1+QV(o,'ub')),n=10,ro=t*9+QV(o,'us'),sq=.93*(1-QV(o,'uf')*.62);for(let i=0;i<n;i++){const a=i*360/n+ro,f=(d,r)=>{const q=(a+d)*PI/180;return[c[0]+C0(q)*r,c[1]+S(q)*r*sq]};const P=[c,f(0,R1)];for(let k=1;k<8;k++)P.push(f(k*36/8,R1-S(k/8*PI)*5));P.push(f(36,R1));const m=i&1?K.wine:K.vio,lx=C0((a+18)*PI/180);
   fill(s,P,(X,Y)=>{const r=Math.hypot(X-c[0],(Y-c[1])/sq)/R1;if(r>.86&&r<.9)return K.brass[3];const v=.34-lx*.2-S((a+18)*PI/180)*.16+(1-r)*.42;return m[clamp(Math.floor(v*5+(bayer(X,Y)-.5)*.6),0,4)]});}
  for(let i=0;i<n;i++){const q=(i*36+ro)*PI/180,e=[c[0]+C0(q)*(R1+2),c[1]+S(q)*(R1+2)*sq];s.line(...c,...e,K.brass[2]);s.ell(...e,1.5,1.5,K.brass.slice(2,5))}s.cap(...c,...p(7+QV(o,'ux')*.4,46+b+QV(o,'uy')*.6),1.5,1.5,K.brass);orb(s,c,3.2,hot,K.brass.slice(1,4));
  /* legs, crossed like a fencer's */
  const boot=(P,bb)=>{tube(s,sm(put(p,P),0),[4.6,2],K.coal,{b:bb});const e=P[2];fill(s,sm(put(p,[[e[0]+2.6,e[1]+4],[e[0]+2.6,0],[e[0]-.6,1.4],[e[0]-10,0],[e[0]-9,2],[e[0]-2,6]]),1,4),K.coal,{b:bb+.1})};boot([[5,42],[14+QV(o,'sd')*6,24],[20+QV(o,'sd')*16,4]],-.2);
  /* coat tails */
  blob(s,put(p,[[6,58],[14,44],[30+sw,26+sw2*.5],[44+sw*1.4,14+sw2],[30+sw,15],[26+sw,6],[14,16],[4,32]]),K.vio,{b:-.18});blob(s,put(p,[[2,58],[12,40],[22+sw*.8,20],[27+sw,3],[15+sw*.6,9],[6,22],[0,40]]),K.wine,{b:-.05});
  boot([[-3,42],[-15-QV(o,'sd')*10,25+QV(o,'sd')*3],[-20-QV(o,'sd')*24,4]],.05);
  blob(s,put(p,[[-9,58],[-13,42],[-19-sw*.3,26],[-26-sw*.4,13],[-15,17],[-8,11],[-3,26],[3,40],[7,58]]),K.vio,{b:.12});line(s,sm(put(p,[[-26-sw*.4,13],[-15,17],[-8,11],[-3,26],[3,40]]),0),K.brass[3],2);
  /* fitted body, sash, ruffled front */
  blob(s,put(p,[[-10,82+b],[-11,71+b],[-6.5,57],[-8,51],[8,51],[6,58],[9,72+b],[9,83+b],[0,87+b]]),K.vio,{b:.1});tube(s,put(p,[[-8,55],[7,55]]),[3,3],K.wine);for(let i=0;i<4;i++)feather(s,p(-4,81-i*5+b),-38+i*10,8.5,3,K.cream.slice(1));orb(s,p(-3,83+b),2.4,hot,K.brass.slice(1,4));
  /* the blade: long, thin, held low toward you */
  const ax=-27+QV(o,'ax'),ay=62+QV(o,'ay'),ha=p(ax,ay+b+sw*.4),an=-66+QV(o,'an')+S(t*1.5)*2.4+QP.lean,tp=pt(ha,an,54);if(o)o.tip=tp;fill(s,[pt(ha,an+90,1.9),pt(ha,an-90,1.9),pt(pt(ha,an,46),an-90,1.2),tp,pt(pt(ha,an,46),an+90,1.2)],k1(K.cream[2]));s.line(...ha,...tp,K.cream[4]);tube(s,[pt(ha,an+180,11),pt(ha,an+180,3)],[1.7,1.7],K.wine);for(let a=0;a<6.28;a+=.2){const q=pt(ha,an,4);s.ell(q[0]+C0(a)*3,q[1]+S(a)*5.2,.9,.9,K.brass.slice(2,5))}s.ell(...pt(ha,an+180,12),2.1,2.1,K.brass.slice(2,5));
  tube(s,sm([p(-7,80+b),p(lerp(-7,ax,.5)-1,lerp(80,ay,.5)-1+b),p(ax+2,ay+b+sw*.4)],0),[5,2.8],K.vio,{b:.14});fill(s,sm([p(ax+10,ay+9+b),p(ax+4,ay+6+b),p(ax+7,ay-5+b),p(ax+15,ay-2+b)],1,4),K.cream.slice(1),{b:.1});s.ell(...ha,2.9,2.7,K.coal.slice(2,5));
  /* short cape over the shoulders */
  blob(s,put(p,[[-2,89+b],[-13,84+b],[-19,71+b],[-9,74+b],[0,68+b],[10,73+b],[17,69+b],[13,83+b]]),K.coal,{b:.16});line(s,sm(put(p,[[-19,71+b],[-9,74+b],[0,68+b],[10,73+b],[17,69+b]]),0),K.brass[3],2);
  /* head: pale jaw, veil, and one enormous hat */
  tube(s,[p(0,84+b),p(-1,91+b)],[2.6,2.6],K.cream.slice(0,4));const h=(u,v)=>{const q=(S(t*.9)*1.6-6)*PI/180;return p(-2+u*C0(q)-v*S(q),98+b+v*C0(q)+u*S(q))};
  for(let i=0;i<5;i++)feather(s,h(5,2-i),60+i*12+sw,18-i*2,3.4,[K.hair[0],K.hair[1],K.hair[2],K.hair[4]]);
  blob(s,[h(-7,5),h(-8,-1),h(-5,-7),h(-2,-8.6),h(5,-3),h(7,5)],K.cream,{b:.18});line(s,[h(-6,-4.4),h(-3.4,-4.6)],K.wine[3]);
  fill(s,[h(-9,5),h(7,5),h(8,-1),h(-9,-1.4)],(X,Y)=>(X+Y)%3===0?K.coal[3]:(X-Y)%3===0?K.coal[2]:K.coal[1]);for(const u of[-6,-.4])s.line(...h(u-1.2,1.6),...h(u+1.2,1),hot[2]);
  blob(s,[h(-25,2),h(-15,5),h(2,7),h(15,9),h(23,16),h(14,15),h(0,11.5),h(-16,8.6)],K.coal,{b:.22});fill(s,sm([h(-8,8),h(8,10),h(9,20),h(0,22),h(-7,19)],1,5),K.coal,{b:.14});fill(s,[h(-8,9),h(8.6,11),h(8.8,14.6),h(-7.8,12.6)],K.wine,{b:.15});
  for(const[a,l,m]of[[118,31,K.wine],[104,36,K.vio],[134,25,K.brass]])feather(s,h(5,14),a+sw*1.4,l,4.8,[m[0],m[1],m[2],m[4]],m[3],sw+5);orb(s,h(4,13),2.5,hot,K.brass.slice(1,4))},lights:[[19,80,40,'#ffb850',.1]]};

/* heavy, first option: a rhino armoured like the front of an engine */
CAST.rhino={wide:50,glow:.55,draw(s,x,y,t,o){const b=S(t*1.2)*.9,p=P0(x,y),hv=S(t*1.2-.5)*1.4+QV(o,'hd'),ht=QV(o,'heat'),beat=.5+.5*S(t*(2.4+ht*8)),run=QV(o,'run'),rph=QV(o,'rp');
  let li=0;const leg=(u,v,far)=>{const bb=far?-.28:.06,w=rph+[0,2.6,3.6,6.1][li++],ox=S(w)*run*15,oy=Math.max(0,C0(w))*run*10+(u<0?QV(o,'rear')*8:0),vv=v;{const u0=u;u+=ox;tube(s,sm(put(p,[[u0,v],[u0-1+ox*.5,18+oy*.5],[u-1,6+oy]]),0),[11,7.4],K.coal,{b:bb,flat:1});}fill(s,sm(put(p,[[u-9.5,oy],[u-8.5,8+oy],[u+6.5,8+oy],[u+7.5,oy]]),1,4),K.coal,{b:bb+.05});for(let i=0;i<3;i++)s.ell(...p(u-7+i*4.6,2+oy),2.5,2.8,(far?K.brass.slice(0,3):K.brass.slice(2,5)));line(s,put(p,[[u-8.5,10+oy],[u+6.5,10+oy]]),K.brass[far?1:3],2)};
  leg(37,26,1);leg(-13,26,1);
  tube(s,sm(put(p,[[49,46+b],[58,38],[57,24+hv]]),0),[2.6,1.2],K.coal);feather(s,p(57,26+hv),6+hv*3,13,3,[K.coal[1],K.wine[2],K.red[1],hot[1]]);
  /* glow first, plates over it, so the seams burn */
  blob(s,put(p,[[-27,24+b],[-31,44+b],[-20,62+b],[6,61+b],[30,62+b],[48,50+b],[50,30+b],[40,17],[-10,15]]),ht>.4?[hot[0],hot[1],hot[2],hot[3]]:[K.red[0],hot[0],beat>.5?hot[1]:hot[0],hot[2]]);
  const plate=(P,bb=0)=>{const Q=sm(put(p,P),1,7);fill(s,Q,K.coal,{b:bb+.07});line(s,[...Q,Q[0]],K.brass[2]);line(s,Q.slice(0,Q.length*.42|0),K.brass[4])};
  plate([[24,62+b],[35,63+b],[48,54+b],[52,38+b],[47,22],[33,18],[25,23+b],[29,42+b]],-.08);
  plate([[1,61+b],[9,62+b],[17,61+b],[22,42+b],[18,22+b],[9,19],[1,21+b],[6,42+b]],0);
  leg(29,24,0);plate([[25,40+b],[35,43+b],[44,34+b],[42,21],[30,18],[22,25]],.04);
  for(const[u,v]of[[28,57],[41,52],[46,40],[3,56],[17,56],[19,28],[4,25],[30,25],[38,36]])s.ell(...p(u,v+b),1.1,1.1,k1(K.brass[3]));
  /* two short stacks on the hump */
  for(const[u,v]of[[-4,66],[-13,69]]){fill(s,put(p,[[u-3,v-7+b],[u+4,v-7+b],[u+5,v+5+b],[u-3,v+5+b]]),K.coal,{b:.15});s.cap(...p(u-4,v+5.5+b),...p(u+6,v+5.5+b),1.5,1.5,K.brass.slice(2,5));for(let i=0;i<4;i++){const k=(t*.45+i*.25+u*.03)%1;if(k<.85)s.ell(...p(u+1+k*15+S(i*3)*2,v+9+k*19+b),1.4+k*3.6,1.2+k*3,k<.2?[K.wine[3],K.wine[4],K.cream[3]]:K.steam.slice(1,4))}}
  leg(-20,28,0);plate([[-30,48+b],[-25,61+b],[-12,67+b],[0,62+b],[3,44+b],[-1,26+b],[-13,20],[-27,25+b]],.07);
  for(let i=0;i<5;i++)s.ell(...p(-25+i*5.2,30+i*.6-Math.abs(i-2)*1.2+b),1.2,1.2,k1(K.brass[3]));line(s,sm(put(p,[[-25,50+b],[-14,55+b],[-2,50+b]]),0),K.brass[3],2);
  /* head, low and ready */
  const h=(u,v)=>p(u,v+b*.6+hv);feather(s,h(-32,52),156+hv*3,13,4.4,K.coal);
  blob(s,[h(-24,50),h(-34,54),h(-45,48),h(-55,37),h(-66,31),h(-71,23),h(-67,15),h(-56,13),h(-42,17),h(-28,22)],K.coal,{b:.1});
  /* brass plough of a horn, and a small one */
  if(o)o.tip=h(-77,67);const hn=sm([h(-56,35),h(-64,36),h(-72,46),h(-77,67),h(-70,55),h(-61,46),h(-54,42)],1,6);
  tube(s,sm([h(-49,45),h(-52,52),h(-53,59)],0),[4.4,.8],K.brass);fill(s,hn,K.brass,{b:.2});line(s,sm([h(-65,37),h(-72,46),h(-77,67)],0),K.brass[4]);for(let i=0;i<3;i++)line(s,sm([h(-66-i*2.6,41+i*5),h(-62-i*2.2,43+i*5)],0),K.brass[1]);
  const fc=sm([h(-34,54),h(-45,48),h(-55,38),h(-66,31),h(-62,27),h(-50,31),h(-40,38),h(-31,46)],1,5);fill(s,fc,K.coal,{b:.24});line(s,[...fc,fc[0]],K.brass[3]);
  feather(s,h(-28,52),168+hv*3,14,4.6,K.coal,K.brass[3]);s.ell(...h(-46,30.5),5,3.6,k1(INK));fill(s,[h(-50,30.4),h(-42.6,34),h(-43,29)],k1(hot[2]));s.ell(...h(-45,31),1,1,k1(hot[3]));s.ell(...h(-67,23),1.6,1.4,k1(K.red[1]));line(s,sm([h(-69,18),h(-60,17),h(-52,19)],0),INK);
  for(let i=0;i<4;i++){const k=(t*.7+i*.25)%1;if(k<.8)s.ell(...h(-71-k*15,21-k*7+S(i*2)*3),1+k*2.4,.9+k*2,K.steam.slice(2,5))}},lights:[[10,42,46,'#ff8a2c',.14]]};

/* heavy, second option: the guard at the barrier. The shield is a carriage door, and there is a light on behind it */
CAST.warden={wide:34,glow:.55,draw(s,x,y,t,o){const b=S(t*1.2)*.8,p=P0(x,y),sw=S(t*1.2-.8)*3;
  /* cloak */
  blob(s,put(p,[[0,92+b],[22,92+b],[34,74],[39+sw*.5,42],[47+sw,8],[36+sw,11],[29+sw*.6,2],[18,9],[4,30]]),K.wine,{b:-.08});for(const u of[24,31])line(s,sm(put(p,[[u-5,82],[u,46],[u+5+sw*.7,12]]),0),K.wine[0]);
  /* legs in plate, feet wide apart */
  for(const[a,bb]of[[[[14,46],[22+QV(o,'sd')*6,26],[27+QV(o,'sd')*12,7]],-.15],[[[-2,46],[-8-QV(o,'sd')*8,26],[-8-QV(o,'sd')*18,7]],.08]]){const[,k,e]=a;tube(s,sm(put(p,a),0),[9.5,5.4],K.coal,{b:bb});blob(s,put(p,[[e[0]-15,0],[e[0]-12,6],[e[0]-3,11],[e[0]+6,9],[e[0]+7,0]]),K.coal,{b:bb+.1});line(s,put(p,[[e[0]-14,1],[e[0]+6,1]]),K.brass[2],2);feather(s,p(k[0]-1,k[1]-7),178,16,6,K.coal,K.brass[3]);line(s,put(p,[[e[0]-5,13],[e[0]+5,13]]),K.brass[3],2)}
  /* skirt plates, chest */
  for(const[u,a]of[[22,26],[14,12],[6,0]]){feather(s,p(u,54+b*.5),a,24,8,K.coal);line(s,[pt(p(u,54),a,12),pt(p(u,54),a,22)],K.brass[3])}
  blob(s,put(p,[[-15,82+b],[-13,64+b],[-6,48],[20,48],[28,64+b],[29,83+b],[16,94+b],[-4,94+b]]),K.coal,{b:.05});tube(s,put(p,[[-7,50],[21,50]]),[3,3],K.brass);line(s,sm(put(p,[[9,92+b],[13,74+b],[10,54]]),0),K.brass[3],2);
  /* far pauldron and arm on the pike */
  tube(s,sm(put(p,[[27,84+b],[36,70+b],[24,63+b]]),0),[7,5],K.coal,{b:-.1});s.ell(...p(24,64+b),5,4.6,K.brass.slice(1,4));for(let i=2;i>=0;i--)blob(s,put(p,[[16,90-i*6+b],[24,97-i*6+b],[37,90-i*6+b],[40,79-i*6+b],[27,82-i*6+b]]),i&1?K.brass:K.coal,{b:.02});
  /* helm: a tall visor with one bar of light, and a crest of fire-coloured plumes */
  const h=(u,v)=>p(2+u,98+v+b);for(let i=0;i<9;i++){const k=i/8;feather(s,h(2,17-i*.5),lerp(176,72,k)+sw,34-k*8,5.4,rg0(i),0,8+sw*.7)}
  blob(s,[h(-10,-4),h(-12,8),h(-7,17),h(4,18),h(11,11),h(11,-3),h(2,-8)],K.coal,{b:.14});fill(s,[h(-15,2),h(-9,13),h(-3,13),h(-3,-8),h(-9,-7)],K.coal,{b:.3});line(s,[h(-15,2),h(-9,13),h(-3,13),h(-3,-8)],K.brass[3]);s.line(...h(-13,4.4),...h(-3.6,4.4),INK,4);s.line(...h(-12,4.6),...h(-4,4.6),hot[1],2);s.line(...h(-11,4.8),...h(-6.6,4.8),hot[3]);line(s,sm([h(-7,17),h(4,18),h(11,11)],0),K.brass[3],2);for(let i=0;i<3;i++)s.px(...h(-11+i*3,-2),K.brass[3]);
  /* near pauldron */
  for(let i=2;i>=0;i--)blob(s,put(p,[[-24,82-i*6+b],[-18,94-i*6+b],[-6,96-i*6+b],[1,88-i*6+b],[-8,80-i*6+b]]),i===1?K.brass:K.coal,{b:.12});
  /* the door */
  const sx=QV(o,'sx'),sy=QV(o,'sy'),dr=QV(o,'door'),sk=.035+QV(o,'sk'),q=(u,v)=>p(-43+sx+u-v*sk,v+sy+b*.5+1),poly=(a,c,d,e)=>[q(a,c),q(d,c),q(d,e),q(a,e)];fill(s,sm([q(0,2),q(0,50),q(0,86),q(17,94),q(34,86),q(34,50),q(34,2),q(17,-1)],1,5),k1(INK));
  const fr=[q(1,3),q(1,84),q(8,90),q(17,92),q(26,90),q(33,84),q(33,3)];fill(s,fr,K.wine,{b:.12});line(s,[...fr,fr[0]],K.brass[3],3);line(s,fr.slice(0,4),K.brass[4]);
  fill(s,poly(6,8,28,38),K.wine,{b:-.16});line(s,[...poly(6,8,28,38),q(6,8)],K.brass[2]);fill(s,[q(17,12),q(25,23),q(17,34),q(9,23)],K.brass,{b:.05});orb(s,q(17,23),4,hot,K.brass.slice(1,4));tube(s,[q(4,44),q(30,44)],[1.8,1.8],K.brass);
  const win=sm([q(7,50),q(7,74),q(12,82),q(17,84),q(22,82),q(27,74),q(27,50),q(17,49.4)],1,5);fill(s,win,(X,Y,fx,fy)=>hot[clamp(Math.floor(3.4-fy*2.2-Math.abs(fx-.45)*1.3+(bayer(X,Y)-.5)*.6),0,3)]);/* somebody is still inside */blob(s,[q(10,50),q(11,58),q(15,62),q(15,67),q(18.5,70),q(22,67),q(21.6,62),q(25,58),q(26,50)],k1(K.wine[0]));line(s,[...win,win[0]],K.brass[3],2);s.line(...q(17,50),...q(17,83),K.brass[2]);s.line(...q(7,72),...q(27,72),K.brass[2]);
  if(dr>.02){/* the door swings open and the light comes out */const e=lerp(33,-14,dr);fill(s,[q(2,4),q(2,84),q(9,90),q(17,92),q(26,90),q(32,84),q(32,4)],(X,Y,fx,fy)=>hot[clamp(Math.floor(3.9-Math.abs(fx-.5)*3.2-fy*.5+(bayer(X,Y)-.5)*.7),0,3)]);fill(s,[q(1,3),q(1,84),q(lerp(17,-6,dr),92),q(e,80),q(e,-1)],K.wine,{b:-.1});line(s,[q(1,84),q(e,80),q(e,-1),q(1,3)],K.brass[3],2)}if(o)o.tip=q(14,46);s.cap(...q(29.5,54),...q(29.5,64),1.4,1.4,K.brass.slice(2,5));s.ell(...q(31,46+b),4,4,K.coal.slice(2,5))},lights:[[-27,66,40,'#ffb850',.2]]};

const rg0=i=>i%3===1?[K.red[0],K.red[1],hot[1],hot[2]]:[K.wine[1],K.wine[2],K.wine[3],K.wine[4]];
/* the boss again: claws, a real jaw, a burning mane. rage: 0 calm, 1 every window on fire */
/* second half: it swallowed the clock. The shell is molten, the trim is black, and it no longer needs rails */
const MOLT={...K,coal:['#4a0c22','#a01c2c','#e8482c',,].map(c=>c&&hex(c)),brass:ramp('#07050f','#120e22','#241c3c','#43335e','#9a80c0'),wine:ramp('#0d0816','#1a0f24','#2c1630','#4a2040','#7e3650'),vio:ramp('#0b0918','#161230','#241c48','#382c66','#6a54a0')};MOLT.coal[3]=hot[0];MOLT.coal[4]=hot[2];const KN=K;
CAST.train2={boss:1,wide:64,glow:.5,draw(s,x,y,t,o){const fly=o.form===3,K=fly?MOLT:KN,rg=fly?1:o.rage||0,br=S(t*.9),p=P0(x,y),open=.62+.1*S(t*1.1)+rg*.42+QV(o,'op'),HZ=1.14,X9=QV(o,'hx'),Y9=QV(o,'hy');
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
