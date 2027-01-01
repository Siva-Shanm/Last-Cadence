/* ---------- poses: angles in degrees, 0 is down, 90 is toward the enemy ---------- */
const P=(lean,aF,eF,aB,eB,lF,kF,lB,kB,w,hd=0)=>({lean,aF,eF,aB,eB,lF,kF,lB,kB,w,hd});
const POSE={
 vesper:{idle:P(5,30,75,-35,-5,20,4,-18,-26,112),wind:P(-10,-60,40,40,85,28,-8,-14,-40,75),strike:P(30,86,90,-70,-95,58,2,-42,-62,90,-8),slash:P(18,120,140,-60,-80,45,4,-34,-50,150),guard:P(-6,70,140,-20,20,24,2,-24,-34,196),hit:P(-26,10,50,-50,-20,34,14,-6,-24,60,-14),cast:P(-4,150,172,-30,0,14,2,-16,-22,178),down:P(38,20,10,-5,20,78,-4,-12,-82,20,30)},
 bastion:{idle:P(6,26,68,-26,30,22,2,-22,-26,0),wind:P(-14,-70,-20,50,90,30,-6,-18,-44,0),strike:P(30,84,90,-60,-40,56,2,-44,-60,0,-6),slash:P(34,40,44,-60,-50,60,-4,-40,-66,0),guard:P(0,62,128,40,110,26,0,-26,-32,0),hit:P(-20,8,40,-40,0,32,10,-10,-28,0,-12),cast:P(-6,-20,70,-150,-170,24,0,-24,-28,0),down:P(36,24,6,0,20,78,-4,-12,-82,0,26)},
 hex:{idle:P(4,40,84,-26,20,0,0,0,0,150),wind:P(-10,10,130,-50,-20,0,0,0,0,200),strike:P(16,88,94,-60,-40,0,0,0,0,96),slash:P(10,120,120,-60,-70,0,0,0,0,130),guard:P(-8,60,130,30,100,0,0,0,0,180),hit:P(-24,10,40,-50,-10,0,0,0,0,70,-14),cast:P(-6,160,170,-160,-170,0,0,0,0,180,-8),down:P(40,14,4,0,10,0,0,0,0,30,30)},
 tallow:{idle:P(4,48,96,-30,20,14,0,-14,-14,0),wind:P(-14,-60,-120,40,80,22,-6,-14,-30,-70),strike:P(24,80,96,-60,-40,44,0,-34,-46,70,-6),slash:P(20,130,150,-60,-80,36,2,-30,-40,150),guard:P(-6,60,140,40,120,20,0,-20,-26,20),hit:P(-22,10,40,-50,-20,28,10,-6,-20,-40,-12),cast:P(-6,140,172,-130,-170,12,0,-14,-18,10,-6),down:P(36,20,10,0,20,72,-4,-10,-78,40,28)}};
const C={coat:R('#23172b','#34233d','#54395a'),cream:R('#b98f86','#ead0b6','#fff1d8'),skin:R('#a8604f','#dd9a78','#f7c69c'),ash:R('#8e8296','#cfc6cf','#fbf2ee'),rose:R('#a32a57','#ef5c86','#ffc0c8'),
 iron:R('#30283a','#4c4152','#7f6e78'),brass:R('#8c4a22','#dd8b33','#ffd98a'),brown:R('#2c1a24','#4b2b30','#74453c'),robe:R('#152736','#214356','#3b7079'),teal:R('#2a8580','#5fd0bb','#d6fff0'),
 bell:R('#2a1c2f','#4a2f43','#75505a','#a9775f','#e2b07a'),hot:R('#c9342f','#ff7a45','#ffe9a6'),
 moss:R('#2b3524','#4b6233','#8aa552'),wax:R('#c9a68c','#f0ddc0','#fffaf0'),rope:R('#6b4433','#a8774e','#e0b67e'),smoke:R('#5f8f2f','#a5d65a','#e6ffb8'),blade:R('#160c18','#2b1828','#5a3346'),gilt:R('#b07c4a','#f0cf94','#fff6dc'),steel:R('#5d6a86','#a9b9d6','#eef4ff'),volt:R('#4f7be0','#8fb8ff','#eef4ff'),
 wet:R('#1d2430','#35424f','#66798a'),weed:R('#26352a','#45583a','#7b8f55'),pale:R('#8f7587','#d6c1c2','#fff3e4'),blood:R('#44102e','#7a2040','#b33f5e'),china:R('#b7a5ad','#eee2dc','#ffffff'),ember:R('#5a1a20','#a83226','#ff7a45')};
const BL=R('#ff5f94','#ffd3df'),RED=R('#d11f1e','#ff4a3b','#ffb09b'),WHT=R('#ffd9a1','#fff6eb','#ffffff'),GOLD=R('#e08a00','#ffc93c','#fff0a0');for(const k of[...C.hot,C.teal[1],C.teal[2],...BL,...RED,...GOLD,C.smoke[1],C.smoke[2],C.volt[1],WHT[0],WHT[1]])EM.add(k);
const HERO={
 vesper(s,p,t){const o=[60,88],drop=Math.max(Math.cos(p.lF*.01745)*10+Math.cos(p.kF*.01745)*11,Math.cos(p.lB*.01745)*10+Math.cos(p.kB*.01745)*11),hip=[o[0],o[1]-drop],br=Math.sin(t*2.6)*.6,ch=pt(hip,180-p.lean,13+br),nk=pt(ch,180-p.lean,3),hd=pt(nk,180-p.lean-p.hd,5),sw=Math.sin(t*3)*2;
  const leg=(a,k,m)=>{const n=pt(hip,a,10),f=pt(n,k,10);s.cap(...hip,...n,3,2.4,m);s.cap(...n,...f,2.4,1.6,C.iron);s.cap(f[0],f[1]+.5,f[0]+3,f[1]+1,1.3,1,C.iron)};
  const eB=pt(ch,p.aB,7),hB=pt(eB,p.eB,7);s.cap(...ch,...eB,2.3,2,C.coat);s.cap(...eB,...hB,2,1.4,C.coat);s.ell(...hB,1.6,1.6,C.skin);
  leg(p.lB,p.kB,C.coat);
  const n=[nk[0]-1,nk[1]+2];s.poly([n,[n[0]-9,n[1]+1+sw*.4],[n[0]-20,n[1]+5+sw],[n[0]-23,n[1]+10-sw],[n[0]-12,n[1]+7],[n[0],n[1]+4]],C.rose);
  s.poly([[hip[0]-3,hip[1]-3],[hip[0]+1,hip[1]-2],[hip[0]-4,hip[1]+12],[hip[0]-13+sw*.6,hip[1]+15],[hip[0]-10,hip[1]+6]],C.coat);
  s.line(hip[0]-4,hip[1]+13,hip[0]-13+sw*.6,hip[1]+15,C.cream[1]);
  leg(p.lF,p.kF,C.coat);
  s.cap(...hip,...ch,3.6,4.6,C.coat);s.line(hip[0]+1,hip[1]-1,ch[0]+3,ch[1]-1,C.cream[1]);s.cap(hip[0]-3,hip[1]-2,hip[0]+3,hip[1]-2,1.3,1.3,C.rose);
  s.poly([[hip[0],hip[1]-1],[hip[0]+4,hip[1]-1],[hip[0]+7+sw*.3,hip[1]+9],[hip[0]+1,hip[1]+10]],C.coat);s.line(hip[0]+4,hip[1],hip[0]+7+sw*.3,hip[1]+9,C.cream[2]);
  s.cap(...ch,...nk,2,2,C.skin);s.cap(nk[0]-2,nk[1]+1,nk[0]+3,nk[1]+1,1.7,1.7,C.rose);
  s.ell(hd[0]+.6,hd[1],4,4.6,C.skin);s.ell(hd[0]-1,hd[1]-2,4.8,4,C.ash);{/* down to the middle of her back, and it trails when she leans */const T=Math.max(0,p.lean-5),k1=[hd[0]-5-T*.1,hd[1]+5-T*.04],k2=[hd[0]-8+sw*.25-T*.24,hd[1]+11-T*.12],k3=[hd[0]-11+sw*.6-T*.36,hd[1]+17-T*.22];s.cap(hd[0]-3,hd[1],...k1,2.8,2.7,C.ash);s.cap(...k1,...k2,2.7,2.1,C.ash);s.cap(...k2,...k3,2.1,.6,C.ash);s.line(hd[0]-4,hd[1]+4,k2[0]-.5,k2[1],C.ash[0])}s.cap(hd[0]+2,hd[1]-4,hd[0]+4,hd[1]-1,1.6,.8,C.ash);s.px(hd[0]+3,hd[1]+1,INK);s.px(hd[0]+3,hd[1]+2,INK);
  const eF=pt(ch,p.aF,7),hF=pt(eF,p.eF,7),tip=pt(hF,p.w,25);
  WEAP.vesper[wk('vesper')](s,hF,p.w,t);
  s.cap(...ch,...eF,2.8,2.2,C.coat);s.cap(...eF,...hF,2.3,1.8,C.coat);s.ell(...pt(eF,p.eF,5.4),1.9,1.9,C.cream);s.ell(...hF,1.7,1.7,C.skin);return{hand:hF,tip}},
 bastion(s,p,t){const o=[60,88],drop=Math.max(Math.cos(p.lF*.01745)*10+Math.cos(p.kF*.01745)*11,Math.cos(p.lB*.01745)*10+Math.cos(p.kB*.01745)*11),hip=[o[0],o[1]-drop],br=Math.sin(t*1.8)*.7,ch=pt(hip,180-p.lean,16+br),hd=pt(ch,180-p.lean-p.hd,10);
  const leg=(a,k)=>{const n=pt(hip,a,10),f=pt(n,k,9);s.cap(...hip,...n,4.6,4,C.brown);s.cap(...n,...f,3.8,3.6,C.iron);s.cap(f[0],f[1]+.5,f[0]+4,f[1]+1,2.4,2,C.iron)};
  const eB=pt(ch,p.aB,9),hB=pt(eB,p.eB,8);s.cap(ch[0]-5,ch[1]+1,...eB,4,3.4,C.skin);s.cap(...eB,...hB,3.4,2.8,C.brown);s.ell(...hB,2.8,2.8,C.skin);
  leg(p.lB,p.kB);leg(p.lF,p.kF);
  s.cap(...hip,...ch,6.5,9,C.brown);s.poly([[ch[0]-8,ch[1]-4],[ch[0]+8,ch[1]-5],[ch[0]+8,ch[1]+5],[hip[0]+5,hip[1]-3],[hip[0]-5,hip[1]-3],[ch[0]-9,ch[1]+5]],C.iron);s.line(ch[0]-7,ch[1]+5,ch[0]+8,ch[1]+4,C.brass[1]);
  s.cap(hip[0]-6,hip[1]-1,hip[0]+6,hip[1]-1,2,2,C.brass);s.poly([[hip[0]-2,hip[1]],[hip[0]+5,hip[1]],[hip[0]+4+Math.sin(t*2),hip[1]+11],[hip[0]-3,hip[1]+11]],C.brown);
  s.ell(ch[0]-7,ch[1]-2,4.5,4,C.iron);
  s.ell(hd[0]+1,hd[1],4.6,5,C.skin);s.ell(hd[0]+2,hd[1]+4,4.2,3.6,C.brown);s.poly([[hd[0]-5,hd[1]-1],[hd[0]-3,hd[1]-6],[hd[0]+4,hd[1]-6],[hd[0]+6,hd[1]-1]],C.iron);s.line(hd[0]-5,hd[1]-1,hd[0]+6,hd[1]-1,C.brass[1]);s.px(hd[0]+4,hd[1]+1,INK);
  const eF=pt([ch[0]+4,ch[1]],p.aF,9),hF=pt(eF,p.eF,10),kn=pt(hF,p.eF,4);
  s.cap(ch[0]+4,ch[1],...eF,4.4,4.6,C.iron);s.ell(ch[0]+5,ch[1]-2,5.4,4.6,C.brass);WEAP.bastion[wk('bastion')](s,eF,hF,p.eF,t);return{hand:hF,tip:kn}},
 hex(s,p,t){const fl=Math.sin(t*2)*2,dn=p.hd>20?9:0,hip=[60,63+fl+dn],ch=pt(hip,180-p.lean,13),hd=pt(ch,180-p.lean-p.hd,8),sw=Math.sin(t*2.4)*3;
  const shard=i=>{const a=t*1.5+i*2.094,x=hip[0]+Math.cos(a)*21,y=hip[1]-6+Math.sin(a)*7;s.poly([[x,y-5],[x+2.6,y],[x,y+5],[x-2.6,y]],C.teal)},z=i=>Math.sin(t*1.5+i*2.094);
  for(let i=0;i<3;i++)if(z(i)<0)shard(i);
  const eB=pt(ch,p.aB,7),hB=pt(eB,p.eB,7);s.cap(...ch,...eB,2.6,3,C.robe);s.cap(...eB,...hB,3,3.6,C.robe);s.ell(...hB,1.6,1.6,C.skin);
  s.poly([[hip[0]-5,hip[1]-3],[hip[0]+5,hip[1]-3],[hip[0]+8,hip[1]+9],[hip[0]+4+sw*.5,hip[1]+17],[hip[0]+1,hip[1]+12],[hip[0]-3+sw,hip[1]+22-dn],[hip[0]-6,hip[1]+13],[hip[0]-11+sw,hip[1]+17],[hip[0]-9,hip[1]+7]],C.robe);
  s.cap(...hip,...ch,4.6,4.8,C.robe);s.line(hip[0]+1,hip[1]+8,ch[0]+2,ch[1],C.teal[1]);s.cap(hip[0]-4,hip[1]-3,hip[0]+4,hip[1]-3,1.2,1.2,C.brass);s.cap(ch[0]-5,ch[1]-1,ch[0]+5,ch[1]-1,2.6,2.6,C.cream);
  s.ell(hd[0]+.5,hd[1],4,4.4,C.skin);s.cap(hd[0]-3,hd[1]-1,hd[0]-5,hd[1]+7,2.4,1.4,C.brown);s.px(hd[0]+3,hd[1]+1,INK);s.px(hd[0]+3,hd[1]+2,INK);
  s.poly([[hd[0]-11,hd[1]-1],[hd[0]-5,hd[1]-4],[hd[0]-3,hd[1]-10],[hd[0]-9+sw*.4,hd[1]-15],[hd[0]+1,hd[1]-13],[hd[0]+5,hd[1]-4],[hd[0]+11,hd[1]-2],[hd[0]+4,hd[1]-1]],C.robe);s.line(hd[0]-5,hd[1]-4,hd[0]+5,hd[1]-4,C.teal[1],2);
  const eF=pt(ch,p.aF,7),hF=pt(eF,p.eF,7),tip=pt(hF,p.w,13);
  WEAP.hex[wk('hex')](s,hF,p.w,t);s.cap(...ch,...eF,2.8,3,C.robe);s.cap(...eF,...hF,2.8,3.4,C.robe);s.ell(...hF,1.7,1.7,C.skin);
  for(let i=0;i<3;i++)if(z(i)>=0)shard(i);return{hand:hF,tip}},
 tallow(s,p,t){const o=[60,88],L=7,drop=Math.max(Math.cos(p.lF*.01745)*L+Math.cos(p.kF*.01745)*L,Math.cos(p.lB*.01745)*L+Math.cos(p.kB*.01745)*L),hip=[o[0],o[1]-drop],br=Math.sin(t*1.7)*.6,ch=pt(hip,180-p.lean,11+br),hd=pt(ch,180-p.lean-p.hd,9),sw=Math.sin(t*2)*1.5;
  const leg=(a,k)=>{const n=pt(hip,a,L),f=pt(n,k,L);s.cap(...hip,...n,4,3.4,C.brown);s.cap(...n,...f,3.2,2.8,C.brown);s.cap(f[0],f[1]+.5,f[0]+4,f[1]+1,2.2,1.8,C.iron)};
  const eB=pt(ch,p.aB,7),hB=pt(eB,p.eB,6);s.cap(...ch,...eB,3.6,4,C.moss);s.cap(...eB,...hB,4,4.2,C.moss);s.ell(...hB,2,2,C.skin);
  leg(p.lB,p.kB);leg(p.lF,p.kF);
  s.cap(...hip,...ch,10.5,8.5,C.moss);s.poly([[ch[0]-8,ch[1]+2],[ch[0]+7,ch[1]+2],[hip[0]+12+sw*.4,hip[1]+9],[hip[0]+7,hip[1]+7],[hip[0]+2,hip[1]+11],[hip[0]-4,hip[1]+8],[hip[0]-9+sw,hip[1]+12],[hip[0]-13+sw,hip[1]+7]],C.moss);
  s.line(hip[0]+3,hip[1]+8,ch[0]+4,ch[1]+2,C.moss[0]);s.line(hip[0]-7,hip[1]+9,ch[0]-5,ch[1]+3,C.moss[0]);s.cap(hip[0]-9,hip[1]-2,hip[0]+10,hip[1]-2,1.6,1.6,C.rope);s.cap(hip[0]+5,hip[1]-1,hip[0]+6,hip[1]+5,1,1,C.rope);
  /* hood, face, spectacles */
  s.cap(hd[0]-3,hd[1]-2,hd[0]-9,hd[1]-6+sw*.5,5,1.4,C.moss);s.ell(hd[0]-.5,hd[1]-.5,7.4,7.4,C.moss);s.ell(hd[0]+2.4,hd[1]+1,4.4,5,C.skin);s.cap(hd[0]+1,hd[1]-4,hd[0]+6,hd[1]-3,1.6,1.2,C.moss);
  s.ell(hd[0]+4,hd[1]+1,1.9,1.9,C.brass);s.px(hd[0]+4,hd[1]+1,WHITE);s.px(hd[0]+5,hd[1]+1,INK);s.line(hd[0]-1,hd[1]+1,hd[0]+2,hd[1]+1,C.brass[0]);
  /* candles melted onto the shoulders */
  const candle=(x,y,h,k)=>{s.ell(x,y,3,1.8,C.wax);s.cap(x,y,x,y-h,1.6,1.4,C.wax);s.px(x-2,y+2,C.wax[1]);s.px(x-2,y+3,C.wax[1]);const f=Math.sin(t*9+k*2)>0?1:0;s.px(x,y-h-2,C.hot[1]);s.px(x,y-h-3,C.hot[2]);s.px(x,y-h-4,C.hot[1+f]);s.px(x+(f?1:-1),y-h-3,C.hot[1])};
  candle(ch[0]-8,ch[1]-4,5,0);candle(ch[0]-12,ch[1],3,1);candle(ch[0]+6,ch[1]-3,2,2);
  const eF=pt(ch,p.aF,7),hF=pt(eF,p.eF,6),w=p.w+Math.sin(t*2.2)*9;
  const tip=WEAP.tallow[wk('tallow')](s,hF,w,t);s.cap(...ch,...eF,3.8,4,C.moss);s.cap(...eF,...hF,4,4.6,C.moss);s.ell(...hF,2,2,C.skin);return{hand:hF,tip}}};
/* ---------- weapons: two silhouettes each, shared by the characters and the item icons ---------- */
let wkey=null;const wk=id=>wkey===null?gear[id]:wkey;
const WEAP={
 vesper:[/* Dusk's Reprise: a straight rose blade with a thin twin riding beside it */
  (s,h,a,t)=>{const tip=pt(h,a,25),g1=pt(h,a+90,4),g2=pt(h,a-90,3),k=pt(h,a+90,4),tw=pt(k,a,17+Math.sin(t*3)*1.5);s.line(...pt(h,a+180,4),...h,C.iron[2]);s.line(...pt(k,a,6),...tw,BL[1]);s.line(...h,...tip,BL[0],2);s.line(...pt(h,a,4),...tip,BL[1]);s.line(...g1,...g2,C.brass[1],2);return tip},
  /* Bloodtithe: a hooked black cleaver with a row of red teeth */
  (s,h,a,t)=>{const at=(l,o)=>pt(pt(h,a,l),a-90,o),hk=pt(h,a,24);s.line(...pt(h,a+180,6),...h,C.brown[2],2);s.ell(...pt(h,a+180,6),1.6,1.6,C.hot);s.poly([at(3,-2),at(12,-3),at(20,-4),at(27,-1),at(24,3),at(15,5),at(4,3)],C.blade);for(let i=0;i<5;i++){const l=6+i*4,on=Math.sin(t*5+i)>-.4;s.line(...at(l,3+(i>1?1:0)),...at(l+1,6+(i>1?1:0)),on?RED[1]:RED[0],1)}s.line(...at(5,0),...at(23,-1),RED[1]);s.cap(...at(2,-4),...at(2,4),1.2,1.2,C.iron);return hk}],
 bastion:[/* Titan's Burden: a cast-iron block with a brass band, all mass */
  (s,e,h,a)=>{const k=pt(h,a,4),q=(l,o)=>pt(pt(h,a,l),a+90,o);s.cap(...e,...h,4.6,6,C.iron);s.poly([q(-7,-7),q(-7,7),q(8,9),q(8,-9)],C.iron);s.line(...q(-4,-7),...q(-4,7),C.brass[1],2);s.line(...q(5,-8),...q(5,8),C.brass[1],2);for(const o of[-5,0,5])s.ell(...q(9,o),1.8,1.8,C.brass);s.ell(...q(0,0),2.4,2.4,C.hot);return k},
  /* Gilded Mercy: a pale gilt hand with spread fingers and a light in the palm */
  (s,e,h,a,t)=>{const q=(l,o)=>pt(pt(h,a,l),a+90,o);s.cap(...e,...h,4,5,C.gilt);s.cap(...pt(e,a+90,4),...pt(e,a-90,4),1.3,1.3,C.rose);for(const[o,l]of[[-7,8],[-3,12],[1.5,12.5],[6,10]])s.cap(...q(2,o*.7),...q(l,o*1.25),2.2,1.5,C.gilt);s.cap(...q(-2,-5),...q(3,-10),2,1.4,C.gilt);s.ell(...h,6.4,6.4,C.gilt);s.ell(...q(1,0),2.8+Math.sin(t*3)*.5,2.8,WHT);return q(4,0)}],
 hex:[/* Stolen Hour: a wand topped with a small clock ring */
  (s,h,a,t)=>{const tip=pt(h,a,15);s.line(...pt(h,a+180,5),...pt(h,a,11),C.cream[0],2);s.ell(...tip,4.8,4.8,C.brass);s.ell(...tip,3.2,3.2,C.teal);const m=t*140;s.line(...tip,...pt(tip,-m,2.6),INK);s.px(...pt(tip,-m*.2,1.6),INK);s.ell(...pt(h,a,9),1.4,1.4,C.brass);return tip},
  /* Thunderhush: a two-pronged tuning fork with a spark jumping the gap */
  (s,h,a,t)=>{const f=pt(h,a,8),q=(l,o)=>pt(pt(h,a,l),a+90,o);s.line(...pt(h,a+180,5),...f,C.iron[2],2);s.line(...q(8,-4),...q(8,4),C.iron[2],2);s.line(...q(8,-4),...q(19,-4),C.steel[1],2);s.line(...q(8,4),...q(19,4),C.steel[1],2);const z=Math.sin(t*17)*2,l=15+Math.sin(t*7)*3;s.line(...q(l,-3),...q(l+z,0),C.volt[2]);s.line(...q(l+z,0),...q(l-1,3),C.volt[1]);s.ell(...q(20,-4),1.2,1.2,C.volt);s.ell(...q(20,4),1.2,1.2,C.volt);return q(16,0)}],
 tallow:[/* Everember: one big lidded burner on a chain */
  (s,h,a,t)=>{const n=pt(h,a,13);for(let i=0;i<5;i++){const c=pt(h,a,i*2.8);i%2?s.ell(...c,1,1.5,C.iron):s.ell(...c,1.5,1,C.brass)}s.ell(n[0],n[1]+3,5.6,5,C.brass);s.cap(n[0]-4,n[1]+1,n[0]+4,n[1]+1,1.4,1.4,C.iron);s.cap(n[0],n[1]-1,n[0],n[1]-3,2.6,1,C.brass);for(const x of[-3,0,3])s.ell(n[0]+x,n[1]+4,1,1.6,C.smoke);for(let i=0;i<3;i++){const k=(t*.7+i/3)%1;s.px(n[0]+Math.sin(t*2+i*2)*3*k,n[1]-3-k*10,C.smoke[k<.5?2:1])}return[n[0],n[1]+3]},
  /* Twinpyre: a short bar lit at both ends */
  (s,h,a,t)=>{const n=pt(h,a,10);for(let i=0;i<4;i++){const c=pt(h,a,i*2.6);s.ell(...c,1.2,1.2,C.iron)}const l=[n[0]-7,n[1]+3],r=[n[0]+7,n[1]+3];s.line(...l,...r,C.iron[2],2);for(const[i,e]of[l,r].entries()){s.ell(e[0],e[1]+1,3.4,3.2,C.iron);s.line(e[0]-2,e[1]-1,e[0]+2,e[1]-1,C.brass[1]);const f=Math.sin(t*11+i*3);s.cap(e[0],e[1]-3,e[0]+f*.8,e[1]-7-f,2,.7,C.hot);s.px(e[0],e[1]-3,C.hot[2])}return[n[0],n[1]+3]}]};
