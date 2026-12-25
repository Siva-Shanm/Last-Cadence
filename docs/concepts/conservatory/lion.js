/* the lion: cut from the same red crystal. o: where the fist is, ang: which way it faces, z: size, open: 0 shut to 1 */
function drawLion(s,o,ang,z,open,t,form=1,flip=1){const a=ang*.01745,ca=Math.cos(a),sa=Math.sin(a),K=MP.K,F=(u,v)=>{v*=flip;return[o[0]+(u*ca+v*sa)*z,o[1]+(u*sa-v*ca)*z]},poly=(p,c)=>s.poly(p.map(q=>F(...q)),F1(K[c])),ln=(a0,b0,a1,b1,c,w=1)=>s.line(...F(a0,b0),...F(a1,b1),K[c],w);
 /* mane: long shards behind, short bright ones in front. form<1 while they fly together */
 const far=(1-form)*30,sh=(g,l,wd,c,r0=8)=>{const k=g*.01745,cx=-4,cy=5,w=wd,dx=Math.cos(k),dy=Math.sin(k),b=[cx+dx*(r0+far),cy+dy*(r0+far)],e=[b[0]+dx*l,b[1]+dy*l],m=[b[0]+dx*l*.3,b[1]+dy*l*.3],p1=[m[0]-dy*w,m[1]+dx*w],p2=[m[0]+dy*w,m[1]-dx*w];poly([b,p1,e],c);poly([b,p2,e],Math.min(6,c+2));ln(...m,...e,Math.min(6,c+3))};
 for(let i=0;i<15;i++){const g=62+i*17+Math.sin(t*7+i)*2;sh(g+(180-g)*.16,30+(i*7%4)*6+Math.sin(t*9+i*2)*2,6,i%3===1?1:0,10)}
 for(let i=0;i<13;i++){const g=70+i*18.5+Math.sin(t*8+i*3)*2;sh(g+(180-g)*.1,17+(i*5%3)*6,5.4,i%2+1,7)}
 s.ell(...F(-2,5),15*z,15*z,F1(K[1]));
 for(let i=0;i<9;i++){const g=78+i*26+Math.sin(t*8+i*3)*2;sh(g,15+(i%2)*6,6.4,i%2+2,5)}
 /* lower jaw swings from the hinge */
 const j=-open*.62,cj=Math.cos(j),sj=Math.sin(j),J=(u,v)=>[4+(u-4)*cj-(v+1)*sj,-1+(u-4)*sj+(v+1)*cj],jp=(p,c)=>poly(p.map(q=>J(...q)),c);
 poly([[2,6],[28,4],[34,2],J(31,-5),J(18,-6),J(3,-6)],0);if(open>.3){poly([[8,2],[23,2],J(20,-5),J(7,-5)],4);poly([[8,1],[15,1],J(13,-4),J(7,-4)],6)}
 /* tongue, chin, beard of shards */
 jp([[8,-5],[26,-3],[30,-4],[24,-7]],5);
 jp([[-2,0],[12,-6],[31,-4],[35,-8],[33,-16],[24,-19],[10,-17],[-3,-10]],2);jp([[-3,-10],[10,-17],[24,-19],[33,-16],[22,-13],[8,-11]],1);jp([[12,-6],[31,-4],[35,-8],[26,-10]],3);jp([[31,-4],[35,-8],[33,-16],[29,-10]],4);
 for(const[u,l,c]of[[2,17,1],[9,15,3],[16,15,1],[23,13,3],[29,9,2]]){jp([[u-4,-14],[u+4,-15],[u-2,-15-l]],c);jp([[u,-14.5],[u+4,-15],[u-2,-15-l]],Math.min(6,c+1))}
 for(const[u,l]of[[30,11],[25,5],[20,4],[15,4]])poly([J(u-2,-5),J(u+2,-5),J(u+.4,-5+l)],6);
 /* skull in facets: heavy brow, deep blunt muzzle, wide nose */
 poly([[-8,0],[-6,20],[3,27],[13,24],[20,18],[31,17],[38,15],[41,9],[40,1],[35,-2],[24,1],[13,-2],[2,-6]],2);
 poly([[-6,20],[3,27],[13,24],[10,16],[0,14]],3);poly([[13,24],[20,18],[31,17],[29,12],[20,12],[10,16]],4);poly([[3,27],[13,24],[11,20],[3,22]],5);poly([[31,17],[38,15],[37,11],[29,12]],5);
 poly([[-8,0],[0,14],[9,7],[2,-6]],1);poly([[0,14],[10,16],[17,8],[9,7]],2);poly([[9,7],[17,8],[24,1],[13,-2],[2,-6]],3);
 /* whisker pad */
 poly([[24,1],[17,8],[20,12],[29,12],[37,11],[40,1],[35,-2]],3);poly([[26,2],[23,8],[31,11],[37,10],[37,4],[32,0]],4);poly([[26,2],[32,0],[37,4],[30,5]],3);for(const[u,v]of[[27,7],[30,5],[31,8]])poly([[u-.7,v-.7],[u+.7,v-.7],[u+.7,v+.7],[u-.7,v+.7]],1);
 poly([[35,16],[40,14],[42,9],[38,8],[34,12]],0);ln(36,15,39,14,3);ln(38,8,37,2,0,2);
 for(const[u,l]of[[34,13],[28,5],[23,5],[18,4]])poly([[u-2.6,.6],[u+2.2,.2],[u-1,.4-l]],6);
 /* brow, burning eye, ear */
 poly([[5,21],[20,14],[10,24]],5);poly([[10,17],[20,13],[13,11.5]],6);ln(8,15.4,21,12.2,6);s.line(...F(14.6,15),...F(14.6,12.6),K[0]);ln(6,20,20,14,0);poly([[-7,20],[-9,33],[3,25]],2);poly([[-4,22],[-7,30],[1,24]],5)}
/* crystals breaking out of the floor */
function spike(s,x,y,h,wd,lean,g,k=0){if(g<=0)return;const H0=h*g,K=MP.K,tx=x+lean*g,ty=y-H0,m=y-H0*.55;s.poly([[x-wd,y],[x-wd*.8+lean*.4*g,m],[tx,ty],[x+lean*.4*g,m+4],[x-wd*.2,y]],F1(K[1+k]));s.poly([[x-wd*.2,y],[x+lean*.4*g,m+4],[tx,ty],[x+wd*.9+lean*.4*g,m],[x+wd,y]],F1(K[3+k]));s.line(x+lean*.4*g,m+4,tx,ty,K[5]);s.line(x-wd*.2,y,x+lean*.4*g,m+4,K[4]);if(wd>5)s.line(x+wd*.45,y-2,x+wd*.4+lean*.4*g,m+2,K[4+k])}
