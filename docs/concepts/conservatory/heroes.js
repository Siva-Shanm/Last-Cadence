/* concept only: Maul and Vigil */
const MP={tan:R('#9c5a45','#d99a76','#ffd0a4'),hair:R('#a8603a','#e6b26c','#fff0bd'),tip:R('#8c1f1c','#e0482c','#ff9a55'),coat:R('#150e18','#2a1d2b','#54384a'),line:R('#4d0c1a','#94182a','#d83a3c'),plate:R('#2b2833','#5d5a6b','#b9b4c2'),dark:R('#131018','#26212e','#4a4354'),cry:R('#8c1020','#e0263a','#ff8a78'),gold:R('#8a5a2a','#d79a45','#ffe0a0'),sash:R('#5c1020','#b02432','#f0584a'),
 K:['#2e0410','#5e0a1a','#9a1426','#d42433','#ff4d42','#ff9a72','#ffeccb'].map(hex)};
for(const c of[MP.K[4],MP.cry[1]])EM.add(c);
const F1=c=>[c,c,c];
/* a cut crystal: two long facets and a bright edge */
function shardAt(s,p,a,l,wd,k=0,hot=0){const K=MP.K,b1=pt(p,a+90,wd),b2=pt(p,a-90,wd),m1=pt(pt(p,a,l*.28),a+90,wd*1.25),m2=pt(pt(p,a,l*.28),a-90,wd*1.25),e=pt(p,a,l),c=pt(p,a,l*.2);
 s.poly([b1,m1,e,c],F1(K[Math.max(0,1+k)]));s.poly([b2,m2,e,c],F1(K[Math.min(6,3+k)]));s.line(...c,...e,K[Math.min(6,4+k+(hot?1:0))]);if(l>11)s.line(...m2,...pt(p,a,l*.75),K[Math.min(6,5+k)])}
HERO.maul=function(s,p,t,m={}){const L=11,drop=Math.max(Math.cos(p.lF*.01745)*L+Math.cos(p.kF*.01745)*L,Math.cos(p.lB*.01745)*L+Math.cos(p.kB*.01745)*L),hip=[60,88-drop],br=Math.sin(t*2)*.6,ch=pt(hip,180-p.lean,15+br),nk=pt(ch,180-p.lean,4.5),hd=pt(nk,180-p.lean-p.hd,6.4),sw=Math.sin(t*2.4)*2,X=hip[0],Y=hip[1],wv=p.wind||0;
 const leg=(a,k)=>{const n=pt(hip,a,L),f=pt(n,k,L);s.cap(...hip,...n,4.3,3.3,MP.coat);s.cap(...n,...f,3,2.3,MP.coat);const b=pt(n,k,3);s.cap(...b,...f,3.1,2.6,MP.plate);s.line(...pt(b,k+90,3),...pt(b,k-90,3),MP.gold[1]);shardAt(s,pt(n,k+90,1),k+130,6,1.6);s.cap(f[0]-1,f[1]+.3,f[0]+5,f[1]+1,2.1,1.5,MP.plate)};
 /* the coat, worn off one shoulder, red inside, torn at the hem */
 const T=(x,y,k=1)=>[x-wv*k,y-wv*k*.55];
 s.poly([[ch[0]-3,ch[1]-3],T(ch[0]-13,ch[1]+4,.4),T(X-17+sw*.5,Y-2,.7),T(X-25+sw,Y+13),T(X-20+sw,Y+11),T(X-22+sw*1.3,Y+20),T(X-14+sw,Y+15),T(X-13+sw,Y+21),T(X-6+sw*.5,Y+13,.8),[X+1,Y]],MP.coat);
 s.poly([[ch[0]-4,ch[1]+5],T(X-12+sw*.5,Y,.5),T(X-20+sw,Y+11),T(X-14+sw,Y+15),T(X-13+sw,Y+21),T(X-6+sw*.5,Y+13,.8),[X,Y]],MP.line);s.line(ch[0]-5,ch[1]+8,...T(X-14+sw,Y+15),MP.line[0]);s.line(X-3,Y,...T(X-9+sw*.7,Y+16,.9),MP.line[0]);
 const eB=pt([ch[0]-4,ch[1]],p.aB,9),hB=pt(eB,p.eB,8);s.cap(ch[0]-4,ch[1],...eB,3.7,3,MP.coat);claw(s,eB,hB,p.eB,t,0,m);
 leg(p.lB,p.kB);leg(p.lF,p.kF);
 /* bare chest and stomach, red crystal growing along the collarbone */
 s.cap(...hip,...ch,4.8,7.4,MP.tan);s.ell(ch[0]+3.5,ch[1]+.5,4.6,3.4,[MP.tan[1],MP.tan[1],MP.tan[2]]);s.poly([[ch[0]-7,ch[1]-4],[ch[0]-1,ch[1]-4],[ch[0]-1,ch[1]+5],[X-1,Y-1],[X-6,Y-1],[ch[0]-8,ch[1]+5]],MP.coat);s.line(ch[0]-1,ch[1]-4,X-1,Y-2,MP.line[2]);
 s.line(ch[0],ch[1]+4,ch[0]+7,ch[1]+3,MP.tan[0]);s.line(X+1,Y-6,X+5,Y-7,MP.tan[0]);s.line(X+1,Y-10,X+5,Y-10,MP.tan[0]);s.line(X+2,Y-8,X+2,Y-3,MP.tan[0]);s.px(X+4,Y-6,MP.tan[0]);
 s.line(ch[0]+1,ch[1]-1,ch[0]+4,ch[1]+2,MP.cry[1]);s.line(ch[0]+4,ch[1]+2,ch[0]+3,ch[1]+7,MP.cry[1]);s.line(ch[0]+4,ch[1]+2,ch[0]+7,ch[1],MP.cry[2]);s.px(ch[0]+3,ch[1]+8,MP.cry[2]);
 /* belt, sash, a lion ring for a buckle */
 s.cap(X-5,Y-1.4,X+5,Y-1.4,1.9,1.9,MP.dark);s.ell(X+3,Y-1,2.4,2.4,MP.gold);s.px(X+3,Y-1,MP.cry[2]);
 s.poly([[X,Y],[X+6,Y],[X+8+sw*.4-wv*.4,Y+12],[X+5,Y+10],[X+3+sw*.3-wv*.4,Y+15],[X-1,Y+9]],MP.sash);s.line(X+5,Y+1,X+6+sw*.4-wv*.4,Y+10,MP.gold[1]);
 /* head: a mane swept back, embers at the ends, one braid */
 const h=hd,w=(a,b)=>[h[0]+a-wv*.35*(a<0?1:0),h[1]+b-wv*.1*(a<0?1:0)];
 for(const[a,l,r]of[[-172,12,3],[-150,14,3.2],[-128,15,3.3],[-106,15,3.2],[-84,14,3],[-62,12,2.6]]){const g=a+Math.sin(t*2.2+a)*4,b=pt([h[0]-2,h[1]-1],g,l*.55),e=w(...[pt([0,0],g,l)[0]-2,pt([0,0],g,l)[1]-1]);s.cap(h[0]-2,h[1]-1,...b,r,r*.85,MP.hair);s.cap(...b,...e,r*.8,.5,MP.tip)}
 s.cap(ch[0]+1,ch[1]-3,...nk,3,2.6,[MP.tan[0],MP.tan[0],MP.tan[1]]);s.poly([[nk[0]-6,nk[1]+3],[nk[0]-6,nk[1]-3],[nk[0]-1,nk[1]+1],[nk[0]+1,nk[1]+4]],MP.coat);s.line(nk[0]-6,nk[1]-3,nk[0]-1,nk[1]+1,MP.line[2]);
 s.ell(h[0]-1.4,h[1]-1.4,5.6,5.6,MP.hair);s.ell(h[0]+1,h[1]+.2,4.5,4.9,[MP.tan[1],MP.tan[1],MP.tan[2]]);s.poly([[h[0]+1,h[1]+2],[h[0]+5.4,h[1]+1],[h[0]+3.6,h[1]+5.6],[h[0]+1,h[1]+5]],[MP.tan[1],MP.tan[1],MP.tan[2]]);
 s.line(h[0]+2,h[1]-1,h[0]+5,h[1],MP.tip[0]);s.px(h[0]+3,h[1]+1,MP.gold[2]);s.px(h[0]+4,h[1]+1,INK);s.px(h[0]+3,h[1]+2,MP.gold[1]);s.px(h[0]+1,h[1]+3,MP.cry[1]);s.px(h[0]+1,h[1]+4,MP.cry[1]);
 if(m.roar){s.ell(h[0]+4,h[1]+4,1.3,1.4,F1(MP.K[0]))}else s.px(h[0]+4,h[1]+4,MP.tan[0]);
 s.poly([[h[0]-5,h[1]-3],[h[0]-3,h[1]-8],[h[0]+1,h[1]-6],[h[0]+4,h[1]-9],[h[0]+4,h[1]-6],[h[0]+7,h[1]-5],[h[0]+5.6,h[1]-1],[h[0]+4,h[1]-3],[h[0]+2,h[1]],[h[0]+1,h[1]-3],[h[0]-1,h[1]+1],[h[0]-2,h[1]+5],[h[0]-5,h[1]+2]],MP.hair);s.line(h[0]-2,h[1]-7,h[0]+3,h[1]-5,MP.hair[2]);
 let b=[h[0]-3,h[1]+3];for(let i=0;i<5;i++){s.ell(...b,1.5,1.6,i>3?MP.tip:MP.hair);b=[b[0]-.3-wv*.12+Math.sin(t*2+i)*.3,b[1]+2.6]}s.px(...b,MP.cry[2]);
 /* one iron shoulder, one bare one */
 const sh=[ch[0]+4,ch[1]],eF=pt(sh,p.aF,9),hF=pt(eF,p.eF,9);s.cap(...sh,...eF,3.7,3,MP.tan);s.line(...pt(sh,p.aF,2),...pt(sh,p.aF,8),MP.cry[1]);
 for(const[o,r]of[[4,3.4],[2,4],[0,4.4]])s.ell(ch[0]-7+o*.2,ch[1]-2+o,r+1,r*.8,MP.plate);shardAt(s,[ch[0]-8,ch[1]-4],200,9,1.8);shardAt(s,[ch[0]-10,ch[1]-2],232,7,1.5);
 claw(s,eF,hF,p.eF,t,1,m);return{hand:hF,tip:pt(hF,p.eF,9)}};
/* First Claim: a pair of iron paws. The knuckles are the same red crystal that grows on Maul */
function claw(s,e,h,a,t,front,m){const q=(l,o)=>pt(pt(h,a,l),a+90,o),z=front?1:.86,ch=m.charge||0;s.cap(...e,...h,3.1,4.4*z,front?MP.plate:MP.dark);for(const l of[-7,-4]){s.line(...q(l,-4*z),...q(l,4*z),MP.gold[1])}s.poly([q(-4,-5.4*z),q(-4,5.4*z),q(5,7*z),q(8,3),q(8,-3),q(5,-7*z)],front?MP.plate:MP.dark);s.line(...q(0,-5*z),...q(0,5*z),MP.dark[0]);
 s.ell(...q(1.5,0),2.2,2.2,MP.cry);for(const o of[-5,-1.7,1.7,5])shardAt(s,q(5,o*z),a+o*2.2,(7+ch*2.4+(Math.abs(o)<3?1.5:0))*z,1.5+ch*.25,ch>1?1:0,ch>0);shardAt(s,q(-7,-3*z),a+214,(7+ch*2)*z,1.7);if(front&&ch)for(let i=0;i<ch*2;i++){const k=(t*1.6+i*.37)%1,g=i*2.4+t*2;s.px(h[0]+Math.cos(g)*(12-k*6),h[1]+Math.sin(g)*(10-k*5)-k*8,MP.K[k<.5?6:4])}}
const P2=(a,x)=>Object.assign(P(...a),{wind:0},x);
POSE.maul={idle:P2([6,30,96,-34,40,24,-2,-22,-30,0]),wind:P2([-16,-74,-150,60,110,32,-10,-14,-46,0,-4],{wind:3}),strike:P2([34,86,92,-60,-110,58,0,-46,-64,0,-10],{wind:9}),slash:P2([22,150,158,-50,-100,48,2,-38,-54,0,-6],{wind:6}),guard:P2([0,70,150,50,130,28,0,-28,-36,0]),hit:P2([-22,14,50,-44,0,34,12,-8,-26,0,-14],{wind:-3}),cast:P2([-8,-40,-20,40,24,34,-6,-34,-44,0,-16],{wind:-4}),down:P2([38,22,8,-4,20,78,-4,-12,-82,0,28]),
 low:P2([44,40,70,-70,-120,74,-14,-20,-74,0,-18],{wind:4}),hold:P2([4,96,112,-70,-120,58,-46,4,-62,0,-8],{wind:-3}),up:P2([-6,168,176,-30,-60,30,6,-24,-40,0,-10],{wind:-6}),leap:P2([-20,-150,-176,70,120,64,-30,-10,-70,0,-8],{wind:-9}),dive:P2([52,62,56,-110,-150,30,-50,-50,-96,0,-30],{wind:14}),slam:P2([58,34,24,-120,-160,84,-22,-30,-84,0,-34],{wind:2}),roar:P2([-14,-60,-30,66,44,38,-8,-36,-46,0,-26],{wind:-5})};
for(const k in POSE.maul)if(POSE.maul[k].wind===undefined)POSE.maul[k].wind=0;

/* ---------- Vigil ---------- */
const VP={hair:R('#6d86b8','#a9c4e6','#f0f8ff'),coat:R('#a7a2c4','#e8e4f2','#ffffff'),navy:R('#15193c','#2a3470','#5468b8'),gold:R('#a06a24','#f0b84a','#fff2b8'),line:R('#9c6a1c','#e2a832','#ffe48a'),skin:R('#b87a68','#f0bca0','#ffe6d2'),pants:R('#14142a','#292b4a','#50548a'),lamp:R('#ffb52e','#ffe07a','#fffbe6'),thr:hex('#ffd45c')};
for(const c of[VP.lamp[0],VP.lamp[1]])EM.add(c);
const gem=(s,x,y,r,on=1)=>{if(on){s.poly([[x,y-r],[x+r*.8,y],[x,y+r],[x-r*.8,y]],VP.lamp);s.px(x,y,VP.lamp[2]);s.px(x-1,y-1,VP.lamp[2])}else{s.line(x,y-r,x+r*.7,y,VP.gold[0]);s.line(x+r*.7,y,x,y+r,VP.gold[0]);s.line(x,y+r,x-r*.7,y,VP.gold[0]);s.line(x-r*.7,y,x,y-r,VP.gold[0])}};
HERO.vigil=function(s,p,t,m={}){const fl=Math.sin(t*1.7)*.8,L=11.5,drop=Math.max(Math.cos(p.lF*.01745)*L+Math.cos(p.kF*.01745)*L,Math.cos(p.lB*.01745)*L+Math.cos(p.kB*.01745)*L),hip=[60,87-drop+(p.dy||0)+fl*.4],ch=pt(hip,180-p.lean,14),nk=pt(ch,180-p.lean,3),hd=pt(nk,180-p.lean-p.hd,5.6),sw=Math.sin(t*1.9)*2.4,X=hip[0],Y=hip[1],lit=m.lit??5;
 /* the dial: eight lamps, one for every skill point the team can hold */
 const D=[ch[0]-7,ch[1]-8],R0=22,sp=t*.12;for(let a=0;a<360;a+=2.5){const x=D[0]+Math.cos(a*.01745)*R0,y=D[1]+Math.sin(a*.01745)*R0;s.px(x,y,VP.gold[a%45<20?1:0]);if(a%45<8)s.px(D[0]+Math.cos(a*.01745)*(R0-2),D[1]+Math.sin(a*.01745)*(R0-2),VP.gold[0])}
 for(let i=0;i<8;i++){const a=(i*45-90)*.01745+sp;gem(s,D[0]+Math.cos(a)*R0,D[1]+Math.sin(a)*R0,3.4,i<lit)}
 /* long two-tailed coat, white over gold, thrown wide */
 s.poly([[ch[0]-3,ch[1]-2],[ch[0]-11,ch[1]+8],[X-20+sw,Y+2],[X-31+sw*1.4,Y+13],[X-24+sw,Y+12],[X-23+sw*1.2,Y+21],[X-14+sw*.7,Y+14],[X-7,Y+18],[X,Y]],VP.line);
 s.poly([[ch[0]-3,ch[1]-3],[ch[0]-10,ch[1]+5],[X-17+sw*.8,Y-2],[X-29+sw*1.4,Y+9],[X-19+sw,Y+7],[X-15+sw*.8,Y+13],[X-7+sw*.3,Y+7],[X-2,Y-3]],VP.coat);s.line(X-6,Y-3,X-17+sw*.8,Y+7,VP.coat[0]);s.line(ch[0]-6,ch[1]+6,X-14+sw*.6,Y+1,VP.coat[0]);
 const eB=pt([ch[0]-2,ch[1]],p.aB,8),hB=pt(eB,p.eB,8);s.cap(ch[0]-2,ch[1],...eB,2.7,2.2,VP.navy);s.cap(...eB,...hB,2.3,1.8,VP.navy);s.line(...pt(eB,p.eB+90,2.3),...pt(eB,p.eB-90,2.3),VP.gold[1]);s.ell(...hB,1.8,1.8,VP.pants);
 const leg=(a,k,f0)=>{const n=pt(hip,a,L),f=pt(n,k,L);s.cap(...hip,...n,3,2.3,VP.pants);s.cap(...n,...f,2.3,1.5,VP.pants);s.cap(...pt(n,k,4),...f,2.2,1.6,VP.navy);s.line(...pt(pt(n,k,4),k+90,2.2),...pt(pt(n,k,4),k-90,2.2),VP.gold[2]);s.cap(f[0],f[1]+.4,f[0]+3.4,f[1]+(f0?1.4:3),1.4,.9,VP.pants);if(!f0)for(let i=0;i<3;i++)s.line(...pt(pt(n,k,5+i*2),k+70,2.6),...pt(pt(n,k,6+i*2),k-110,2.6),VP.thr)};leg(p.lB,p.kB,0);leg(p.lF,p.kF,1);
 s.cap(...hip,...ch,3.4,4.6,VP.coat);s.poly([[ch[0],ch[1]-3],[ch[0]+5,ch[1]-2],[ch[0]+5,ch[1]+4],[X+3,Y-2],[X,Y-2]],VP.navy);s.line(ch[0],ch[1]-3,X,Y-2,VP.gold[1]);s.px(ch[0]+3,ch[1]+3,VP.gold[2]);s.px(ch[0]+2,ch[1]+6,VP.gold[2]);
 s.poly([[ch[0]+1,ch[1]-3],[ch[0]+5,ch[1]-2],[ch[0]+4,ch[1]+2],[ch[0]+2,ch[1]+1]],VP.hair);s.cap(X-4,Y-1.6,X+4,Y-1.6,1.1,1.1,VP.gold);
 s.poly([[X,Y-2],[X+4,Y-2],[X+9+sw*.4,Y+9],[X+5,Y+8],[X+5+sw*.3,Y+13],[X,Y+6]],VP.coat);s.line(X+4,Y-1,X+9+sw*.4,Y+9,VP.gold[1]);
 s.cap(...ch,...nk,1.8,1.7,VP.skin);s.poly([[nk[0]-4,nk[1]+3],[nk[0]-4,nk[1]-2],[nk[0],nk[1]+1],[nk[0]+3,nk[1]-1],[nk[0]+4,nk[1]+3]],VP.coat);s.line(nk[0]-4,nk[1]-2,nk[0],nk[1]+1,VP.gold[1]);
 /* pale hair, longer at the nape, a small lamp for an earring */
 const h=hd;s.cap(h[0]-3,h[1],h[0]-7+sw*.3,h[1]+8,3.4,1,VP.hair);s.cap(h[0]-4,h[1]-2,h[0]-9+sw*.3,h[1]+3,3,.8,VP.hair);s.ell(h[0]-1.4,h[1]-1.2,5.4,5.6,VP.hair);face1(s,h,VP.gold[1],VP.skin);
 if(p.shut||m.shut){s.px(h[0]+3,h[1],VP.skin[1]);s.px(h[0]+3,h[1]+1,VP.skin[0]);s.px(h[0]+4,h[1],VP.skin[1]);s.px(h[0]+4,h[1]+1,VP.skin[0]);s.px(h[0]+2,h[1]+1,VP.skin[0]);s.px(h[0]+3,h[1]+2,VP.skin[1])}s.px(h[0]+3,h[1]+4,VP.skin[0]);
 s.poly([[h[0]-5,h[1]-3],[h[0]-3,h[1]-7.4],[h[0]+2,h[1]-7.4],[h[0]+6,h[1]-4],[h[0]+6,h[1]+1],[h[0]+4.4,h[1]-2],[h[0]+2,h[1]-2],[h[0]+1,h[1]+2],[h[0]-1,h[1]-1],[h[0]-2,h[1]+5],[h[0]-5,h[1]+4]],VP.hair);s.line(h[0]-2,h[1]-6,h[0]+3,h[1]-5,VP.hair[2]);s.line(h[0]-1,h[1]-7,h[0]+1,h[1]-10,VP.hair[1]);s.px(h[0]-2,h[1]+6,VP.lamp[1]);s.px(h[0]-2,h[1]+7,VP.lamp[0]);
 /* front arm, and Small Hours: a ringed lantern that never touches the hand */
 const eF=pt([ch[0]+2,ch[1]],p.aF,8),hF=pt(eF,p.eF,8),o=pt(hF,p.w,12);
 for(let i=0;i<=10;i++){const k=i/10,q=[lerp(hF[0],hB[0],k),lerp(hF[1],hB[1],k)+Math.sin(k*3.14)*13+Math.sin(t*2+k*6)*1.2];if(i<10&&m.thread!==0)s.line(...q,lerp(hF[0],hB[0],k+.1),lerp(hF[1],hB[1],k+.1)+Math.sin((k+.1)*3.14)*13+Math.sin(t*2+(k+.1)*6)*1.2,VP.thr)}
 s.cap(ch[0]+2,ch[1],...eF,2.8,2.4,VP.coat);s.cap(...eF,...hF,2.5,2.1,VP.coat);s.line(...pt(pt(eF,p.eF,5),p.eF+90,2.4),...pt(pt(eF,p.eF,5),p.eF-90,2.4),VP.gold[1],2);s.ell(...hF,1.9,1.9,VP.pants);
 if(m.away)return{hand:hF,tip:o};lantern(s,o,t,m.big||1,m.orb!==0);return{hand:hF,tip:o}};
function lantern(s,o,t,Z=1,gems=1){for(const[r,q1,c]of[[8.5,.32,1],[8.5,.9,0]])for(let a=0;a<360;a+=7){const k=a*.01745,g=t*(q1>.5?.8:-.6),x=Math.cos(k)*r*Z,y=Math.sin(k)*r*q1*Z;s.px(o[0]+x*Math.cos(g)-y*Math.sin(g),o[1]+x*Math.sin(g)+y*Math.cos(g),VP.gold[c?2:1])}
 s.ell(...o,3.2*Z,3.2*Z,VP.lamp);s.px(...o,WHITE);if(gems)for(let i=0;i<3;i++){const a=t*1.4+i*2.094;gem(s,o[0]+Math.cos(a)*12*Z,o[1]+Math.sin(a)*5*Z,2.3)}
 }
POSE.vigil={idle:P2([-3,52,98,-40,-10,10,-2,-10,-44,140,-2],{dy:0}),wind:P2([-12,20,110,-50,-90,24,-6,-16,-46,190,-4]),strike:P2([18,84,92,-70,-110,40,2,-40,-66,92,-6]),guard:P2([-6,70,146,36,110,20,0,-20,-30,180]),hit:P2([-24,14,50,-50,-10,32,12,-6,-24,90,-14]),cast:P2([-6,150,176,-80,-100,6,2,-24,-96,180,-14],{dy:-7}),down:P2([40,20,8,0,20,74,-4,-10,-80,60,30])};
