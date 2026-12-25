/* concept only: who could run the shop in the Glass Conservatory. Each draws on a 130x112 canvas, feet hidden by a counter at y=92 */
const K={tan:R('#b06a48','#e6a878','#ffd0a0'),fair:R('#c97f68','#f4bd98','#ffe0c2'),brown:R('#6e3c2a','#a5643f','#cc8c58'),deep:R('#54301f','#8a5236','#b4784c'),
 white:R('#b3aca4','#e6e0d4','#fffaf0'),silver:R('#8790a0','#c3cad2','#f2f6f8'),red:R('#8a2f1c','#cf5a2c','#f59a4c'),dark:R('#231a2a','#40304a','#6d5670'),choc:R('#3c2018','#6a3a26','#9a6038'),
 straw:R('#a8742c','#e6b852','#fff0a0'),linen:R('#a89a78','#e4d8b4','#fffbe6'),honey:R('#b8641a','#f2a52c','#ffdc6a'),denim:R('#2c4a6c','#4676a0','#80b0d0'),green:R('#23573a','#3f9258','#86cc74'),
 coral:R('#a83a40','#ee6e5c','#ffb08c'),pink:R('#b03a6a','#f27a9c','#ffc4cc'),lilac:R('#6a4a9a','#a07cd0','#d8c0f4'),blue:R('#2f5fa8','#5a98e0','#acd8fa'),wood:R('#5a3222','#96603a','#cc935a'),leather:R('#54301e','#8a5432','#bc8250'),clay:R('#8a4028','#cc7046','#f0a878'),cream:R('#cbbd98','#f6ecc8','#fffdf0')};
const EYE=hex('#2a1420');
const flat=m=>[m[1],m[1],m[1]],dk=m=>[m[0],m[0],m[1]];
function skinBlob(s,x,y,rx,ry,m){for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++){const a=i/rx,b=j/ry;if(a*a+b*b>1.02)continue;const v=a*.85-b*.25;s.px(x+i,y+j,m[v<-.62?0:v>.66&&b<.45?2:1])}}
/* a friendly face looking at you. o: skin, brow colour, eyes 'open'|'happy', blush, mouth 'grin'|'smile', old */
function face(s,x,y,o){const m=o.skin;skinBlob(s,x-12,y+2,2,3,m);skinBlob(s,x+12,y+2,2,3,m);skinBlob(s,x,y,11,12,m);
 const b=hex(o.blush||'#f08a78');for(const g of[-7,7])for(let i=-1;i<2;i++)for(let j=0;j<2;j++)s.px(x+g+i,y+5+j,b);
 for(const g of[-5,5]){if(o.eyes==='happy'){s.px(x+g-2,y+2,EYE);s.px(x+g-1,y+1,EYE);s.px(x+g,y,EYE);s.px(x+g+1,y+1,EYE);s.px(x+g+2,y+2,EYE);s.px(x+g-1,y,EYE);s.px(x+g+1,y,EYE)}
  else{for(let i=-1;i<2;i++)for(let j=-1;j<3;j++)s.px(x+g+i,y+j,EYE);s.px(x+g+1,y-1,WHITE);s.px(x+g-1,y+2,hex(o.iris||'#7a4a3a'));s.px(x+g,y+2,hex(o.iris||'#7a4a3a'))}
  const w=o.browUp||0;for(let i=-2;i<3;i++)s.px(x+g+i,y-5-w+(Math.abs(i)===2?1:0),o.brow);if(o.thick)for(let i=-2;i<3;i++)s.px(x+g+i,y-6-w+(Math.abs(i)===2?1:0),o.brow)}
 s.px(x,y+3,m[0]);s.px(x+1,y+4,m[0]);s.px(x,y+4,m[0]);
 if(o.old)for(const g of[-1,1]){s.px(x+g*9,y+1,m[0]);s.px(x+g*9,y+3,m[0])}
 if(o.mouth==='grin'){for(let i=-4;i<5;i++)s.px(x+i,y+7,EYE);for(let i=-3;i<4;i++)s.px(x+i,y+8,WHITE);for(let i=-2;i<3;i++)s.px(x+i,y+9,hex('#d0505a'));s.px(x-3,y+9,EYE);s.px(x+3,y+9,EYE);for(let i=-2;i<3;i++)s.px(x+i,y+10,EYE)}
 else if(o.mouth!=='none'){for(let i=-3;i<4;i++)s.px(x+i,y+(Math.abs(i)===3?7:8),EYE)}
 if(o.freck)for(const[i,j]of[[-8,3],[-6,4],[-4,3],[4,3],[6,4],[8,3]])s.px(x+i,y+j,m[0])}
const hand=(s,x,y,m)=>{s.ell(x,y,4,3.4,m)};
function jar(s,x,y,w,h){s.poly([[x,y-h],[x+w,y-h],[x+w,y],[x,y]],K.honey);s.line(x+1,y-h+2,x+1,y-2,WHITE);s.poly([[x-1,y-h-3],[x+w+1,y-h-3],[x+w+1,y-h],[x-1,y-h]],K.coral);s.poly([[x+2,y-h+4],[x+w-1,y-h+4],[x+w-1,y-3],[x+2,y-3]],flat(K.cream))}
function bee(s,x,y){x|=0;y|=0;for(const[i,j]of[[-1,-2],[0,-3],[1,-2],[0,-2]])s.px(x+i,y+j,hex('#e8f8ff'));for(let i=-2;i<3;i++)for(let j=-1;j<2;j++)if(Math.abs(i)+Math.abs(j)<3)s.px(x+i,y+j,i===0||i===-2?EYE:K.honey[2])}
function flower(s,x,y,r,m,mid=K.honey,n=6){for(let i=0;i<n;i++){const a=i/n*6.283+.3;s.ell(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,r*.5,r*.5,m)}s.ell(x,y,r*.4,r*.4,mid)}
function leaf2(s,x,y,a,l,w){const q=a*Math.PI/180,c=Math.cos(q),d=Math.sin(q);s.poly([[x,y],[x+c*l*.45-d*w,y+d*l*.45+c*w],[x+c*l,y+d*l]],flat(K.green));s.poly([[x,y],[x+c*l*.45+d*w,y+d*l*.45-c*w],[x+c*l,y+d*l]],[K.green[2],K.green[2],K.green[2]])}
const potted=(s,x,y,w,h)=>{s.poly([[x-w,y-h],[x+w,y-h],[x+w-2,y],[x-w+2,y]],K.clay);s.poly([[x-w-1,y-h-3],[x+w+1,y-h-3],[x+w+1,y-h],[x-w-1,y-h]],K.clay)};
const KEEP={
/* ---------- beekeepers ---------- */
bee1(s,t){const x=62,y=44,b=Math.sin(t*1.6)*.8|0,Y=y+b;
 /* veil thrown back over the hat, hanging behind */
 s.poly([[x-22,Y-10],[x+22,Y-10],[x+27,Y+20],[x+18,Y+28],[x-18,Y+28],[x-27,Y+20]],R('#8fb0a0','#b4d0bc','#dcecd4'));for(let i=-24;i<26;i+=4)for(let j=-6;j<26;j+=4)s.px(x+i+(j&4?2:0),Y+j,hex('#7a9c8c'));
 s.poly([[x-27,100],[x-25,Y+24],[x-14,Y+13],[x+14,Y+13],[x+25,Y+24],[x+27,100]],K.linen);
 s.poly([[x-15,100],[x-14,Y+30],[x+14,Y+30],[x+15,100]],K.denim);s.line(x-13,Y+30,x-17,Y+15,K.denim[1],3);s.line(x+13,Y+30,x+17,Y+15,K.denim[1],3);for(const g of[-12,12])s.ell(x+g,Y+32,1.6,1.6,K.honey);
 s.poly([[x-7,Y+37],[x+7,Y+37],[x+6,Y+45],[x-6,Y+45]],K.denim);s.line(x-7,Y+37,x+7,Y+37,K.denim[2]);
 face(s,x,Y,{skin:K.tan,brow:K.white[1],thick:1,eyes:'happy',mouth:'none',old:1});
 /* big soft beard */
 s.poly([[x-12,Y+4],[x-8,Y+7],[x+8,Y+7],[x+12,Y+4],[x+13,Y+13],[x+7,Y+22],[x,Y+26],[x-7,Y+22],[x-13,Y+13]],K.white);s.ell(x-4,Y+7,5,2.6,K.white);s.ell(x+4,Y+7,5,2.6,K.white);for(let i=-2;i<3;i++)s.px(x+i,Y+10+(Math.abs(i)<2?1:0),hex('#a8484a'));for(const g of[-7,-2,4,8])s.line(x+g,Y+14,x+g*.8,Y+19,K.white[0]);
 s.ell(x,Y-9,25,4.6,K.straw);s.poly([[x-13,Y-10],[x-11,Y-21],[x-6,Y-24],[x+6,Y-24],[x+11,Y-21],[x+13,Y-10]],K.straw);s.line(x-13,Y-12,x+13,Y-12,K.coral[1],3);for(let i=-20;i<21;i+=5)s.px(x+i,Y-8,K.straw[0]);for(let i=-8;i<9;i+=4)for(let j=-20;j<-13;j+=3)s.px(x+i+(j&1),Y+j,K.straw[0]);
 /* arms: one on the counter, one with a dripping dipper */
 s.cap(x-22,Y+24,x-26,86,6,5.4,K.linen);hand(s,x-22,90,K.tan);
 s.cap(x+22,Y+24,x+31,Y+38,6,5.4,K.linen);s.cap(x+31,Y+38,x+33,Y+26,5,4,K.linen);hand(s,x+33,Y+21,K.tan);s.line(x+33,Y+24,x+37,Y+6,K.wood[1],2);s.ell(x+38,Y+2,3.6,4.6,K.wood);for(const j of[-1,1,3])s.line(x+35,Y+1+j,x+41,Y+1+j,K.honey[1]);s.cap(x+38,Y+6,x+38,Y+11,1.4,.8,K.honey);
 jar(s,4,100,13,15);jar(s,19,101,10,10);bee(s,24+Math.sin(t)*4,28);bee(s,112,44+Math.sin(t*1.3)*3);bee(s,96,18)},
bee2(s,t){const x=68,y=42,b=Math.sin(t*1.6)*.8|0,Y=y+b;
 s.poly([[x-19,100],[x-20,Y+23],[x-9,Y+13],[x+9,Y+13],[x+20,Y+23],[x+19,100]],K.honey);s.poly([[x-4,Y+9],[x+4,Y+9],[x+5,Y+16],[x-5,Y+16]],dk(K.brown));
 s.poly([[x-10,Y+14],[x,Y+22],[x+10,Y+14],[x+12,Y+19],[x,Y+28],[x-12,Y+19]],K.cream);
 s.poly([[x-12,100],[x-11,Y+34],[x+11,Y+34],[x+12,100]],K.cream);s.line(x-11,Y+34,x-14,Y+20,K.cream[0],2);s.line(x+11,Y+34,x+14,Y+20,K.cream[0],2);
 /* a honeycomb stitched on the bib */
 for(const[i,j]of[[-4,0],[3,0],[0,5]]){s.ell(x+i,Y+41+j,2.6,2.6,K.honey);s.px(x+i,Y+41+j,K.honey[0])}
 s.ell(x,Y-14,8,7,K.silver);s.ell(x,Y-4,13,12,K.silver);face(s,x,Y,{skin:K.brown,brow:K.silver[1],eyes:'open',iris:'#c07a30',mouth:'smile',old:1,blush:'#c86a50'});
 s.poly([[x-12,Y+2],[x-11,Y-8],[x-3,Y-12],[x+4,Y-12],[x+11,Y-8],[x+12,Y+2],[x+9,Y-5],[x+1,Y-8],[x-6,Y-6]],K.silver);s.line(x-7,Y-16,x+7,Y-16,K.coral[1],2);s.ell(x+8,Y-16,2,2,K.coral);for(const g of[-12,12])s.ell(x+g,Y+7,1.6,1.8,K.honey);
 /* smoker in one hand, the other waves hello */
 s.cap(x-18,Y+24,x-24,Y+40,5.4,5,K.honey);s.cap(x-24,Y+40,x-17,87,5,4.4,K.honey);hand(s,x-14,89,K.brown);
 s.cap(x+18,Y+24,x+29,Y+31,5.4,5,K.honey);s.cap(x+29,Y+31,x+33,Y+17,4.8,4,K.honey);s.ell(x+34,Y+10,4.2,4.6,K.brown);for(const[a,c]of[[-4,-3],[-1,-6],[2,-6],[5,-3]])s.cap(x+34+a*.6,Y+8,x+34+a,Y+5+c*.7,1.3,1.1,K.brown);
 /* a straw hive on the counter */
 for(let i=0;i<6;i++)s.ell(20,97-i*5,[16,16,15,13,10,5][i],3.4,K.straw);s.ell(20,93,4,4,flat([EYE,EYE,EYE]));
 /* sun hat resting on the counter */
 s.ell(108,96,17,4,K.straw);s.poly([[98,95],[100,86],[104,83],[112,83],[116,86],[118,95]],K.straw);s.line(98,93,118,93,K.coral[1],2);for(const i of[-13,-8,8,13])s.px(108+i,97,K.straw[0]);bee(s,30,56+Math.sin(t)*3);bee(s,44,34);bee(s,16,52);bee(s,118,28+Math.sin(t*1.4)*3)},
/* ---------- flower sellers ---------- */
flo1(s,t){const x=60,y=42,b=Math.sin(t*1.8)*.8|0,Y=y+b;
 s.poly([[x-28,100],[x-27,Y+25],[x-15,Y+13],[x+15,Y+13],[x+27,Y+25],[x+28,100]],K.blue);for(let i=-24;i<26;i+=7)s.line(x+i,Y+24,x+i,98,K.blue[2]);s.poly([[x-5,Y+9],[x+5,Y+9],[x+7,Y+18],[x-7,Y+18]],dk(K.deep));
 s.poly([[x-16,100],[x-14,Y+28],[x+14,Y+28],[x+16,100]],K.green);s.line(x-13,Y+28,x-16,Y+15,K.green[1],3);s.line(x+13,Y+28,x+16,Y+15,K.green[1],3);s.poly([[x-10,Y+15],[x+10,Y+15],[x+5,Y+21],[x,Y+24],[x-5,Y+21]],K.coral);
 face(s,x,Y,{skin:K.deep,brow:K.dark[0],thick:1,eyes:'open',iris:'#b87040',mouth:'grin',blush:'#c0644e'});
 /* short beard, flat cap, a daisy behind the ear */
 for(let i=-10;i<11;i++)for(let j=4;j<14;j++){const e=(i*i)/121+(j*j)/150;if(e<1&&e>.62&&(j>9||Math.abs(i)>7))s.px(x+i,Y+j,K.dark[i>3?1:0])}
 s.poly([[x-13,Y-7],[x-14,Y-13],[x-7,Y-18],[x+8,Y-18],[x+14,Y-13],[x+13,Y-7]],K.coral);s.ell(x+4,Y-7,14,2.6,K.coral);s.line(x-11,Y-9,x+13,Y-9,K.coral[0]);flower(s,x-13,Y-3,5,K.cream);
 /* an armful of flowers */
 for(const[a,l]of[[-150,20],[-120,24],[-90,26],[-60,24],[-30,20],[-170,15],[-10,16]])leaf2(s,x+30,Y+30,a,l,4);
 s.poly([[x+20,Y+28],[x+42,Y+24],[x+38,Y+54],[x+26,Y+56]],K.cream);s.line(x+24,Y+46,x+40,Y+43,K.coral[1],2);
 for(const[a,c,r,m]of[[20,20,7,K.pink],[33,13,8,K.honey],[45,20,7,K.lilac],[27,28,5,K.cream],[39,27,6,K.coral]])flower(s,x+a,Y+c,r,m,m===K.honey?K.choc:K.honey,m===K.honey?9:6);
 s.cap(x-24,Y+26,x-29,Y+38,6.4,5.6,K.blue);s.cap(x-29,Y+38,x-25,86,5,4.4,K.deep);hand(s,x-22,90,K.deep);s.cap(x+25,Y+28,x+20,Y+44,6,5.4,K.blue);s.cap(x+20,Y+44,x+33,Y+47,4.6,4.2,K.deep);hand(s,x+36,Y+46,K.deep);
 potted(s,13,101,8,9);for(const[a,c]of[[5,82],[13,77],[21,82]]){s.line(13,90,a,c,K.green[1],2);flower(s,a,c,5,K.pink)}potted(s,113,101,8,8);for(const a of[-140,-110,-90,-70,-40])leaf2(s,113,90,a,13,2.4)},
flo2(s,t){const x=66,y=44,b=Math.sin(t*1.8)*.8|0,Y=y+b;
 /* striped awning of the cart */
 for(let i=0;i<8;i++){const m=i&1?K.cream:K.coral;s.poly([[5+i*15,4],[20+i*15,4],[20+i*15,13],[5+i*15,13]],flat(m));s.ell(12.5+i*15,13,7,4,flat(m))}for(const a of[7,122])s.line(a,14,a,100,K.wood[1],2),s.line(a+1,14,a+1,100,K.wood[0]);
 /* big curls */
 for(const[a,c,r]of[[-13,-6,8],[13,-6,8],[-16,5,8],[16,5,8],[-14,15,7],[14,15,7],[-6,-12,8],[7,-12,8]])s.ell(x+a,Y+c,r,r,K.red);
 s.poly([[x-20,100],[x-20,Y+24],[x-10,Y+14],[x+10,Y+14],[x+20,Y+24],[x+20,100]],K.cream);s.poly([[x-4,Y+9],[x+4,Y+9],[x+6,Y+17],[x-6,Y+17]],dk(K.fair));
 s.poly([[x-14,100],[x-12,Y+27],[x+12,Y+27],[x+14,100]],K.pink);s.line(x-11,Y+27,x-13,Y+16,K.pink[1],3);s.line(x+11,Y+27,x+13,Y+16,K.pink[1],3);s.poly([[x-8,Y+37],[x+8,Y+37],[x+7,Y+46],[x-7,Y+46]],K.pink);s.line(x-8,Y+37,x+8,Y+37,K.pink[2]);flower(s,x-3,Y+34,4,K.cream);flower(s,x+4,Y+35,3.4,K.honey,K.choc);
 face(s,x,Y,{skin:K.fair,brow:K.red[0],eyes:'open',iris:'#4a9a5a',mouth:'grin',freck:1,browUp:1});
 for(const[a,c,r]of[[-9,-9,5],[-3,-11,5],[4,-11,5],[10,-8,4.6]])s.ell(x+a,Y+c,r,r*.8,K.red);
 /* flower crown */
 for(const[a,c,m,r]of[[-12,-11,K.pink,4],[-6,-15,K.cream,4],[1,-16,K.honey,4.6],[8,-14,K.lilac,4],[13,-10,K.pink,4]])flower(s,x+a,Y+c,r,m,K.honey);
 /* one flower, held out to you */
 s.cap(x-18,Y+25,x-25,Y+38,5,4.4,K.cream);s.cap(x-25,Y+38,x-18,86,4,3.8,K.fair);hand(s,x-15,89,K.fair);
 s.cap(x+18,Y+25,x+28,Y+34,5,4.4,K.cream);s.cap(x+28,Y+34,x+33,Y+22,4,3.4,K.fair);s.line(x+34,Y+32,x+36,Y+4,K.green[1],2);leaf2(s,x+35,Y+14,-30,10,2.4);hand(s,x+34,Y+20,K.fair);flower(s,x+36,Y,8,K.honey,K.choc,10);
 /* tubs of flowers */
 for(const[q,m,n]of[[20,K.lilac,K.pink],[112,K.coral,K.cream]]){for(const a of[-140,-115,-65,-40])leaf2(s,q,90,a,15,3);for(const[a,c,r,k]of[[-8,-14,5,m],[0,-19,5.4,n],[8,-13,5,m],[0,-9,4.6,n]])flower(s,q+a,90+c,r,k);s.poly([[q-11,87],[q+11,87],[q+9,101],[q-9,101]],R('#5a8a90','#8fc0be','#c8ece0'))}},
/* ---------- botanists ---------- */
bot1(s,t){const x=64,y=44,b=Math.sin(t*2)*.8|0,Y=y+b;
 for(const[a,c,r]of[[-10,-8,8],[10,-8,8],[0,-13,9],[-13,1,5],[13,1,5]])s.ell(x+a,Y+c,r,r,K.dark);
 s.poly([[x-20,100],[x-20,Y+24],[x-10,Y+14],[x+10,Y+14],[x+20,Y+24],[x+20,100]],K.green);s.poly([[x-4,Y+9],[x+4,Y+9],[x+6,Y+17],[x-6,Y+17]],dk(K.tan));
 s.poly([[x-9,Y+14],[x,Y+24],[x-7,Y+27],[x-13,Y+17]],K.cream);s.poly([[x+9,Y+14],[x,Y+24],[x+7,Y+27],[x+13,Y+17]],K.cream);s.line(x,Y+24,x,98,K.green[0]);for(const j of[32,40,48])s.px(x+2,Y+j,K.honey[2]);
 s.line(x-14,Y+17,x+15,Y+50,K.leather[1],4);s.line(x-14,Y+16,x+15,Y+49,K.leather[2]);
 face(s,x,Y,{skin:K.tan,brow:K.dark[0],eyes:'open',iris:'#8a5a30',mouth:'grin',browUp:1});
 /* round glasses, wild hair, pencil */
 for(const g of[-5,5])for(let i=0;i<40;i++){const a=i/40*6.283;s.px(Math.round(x+g+Math.cos(a)*4.4),Math.round(Y+.5+Math.sin(a)*4.4),K.honey[1])}s.px(x,Y,K.honey[1]);
 for(const q of[[[x-13,Y-2],[x-12,Y-13],[x-4,Y-6]],[[x-9,Y-7],[x-3,Y-17],[x+2,Y-6]],[[x-1,Y-7],[x+6,Y-18],[x+7,Y-6]],[[x+4,Y-8],[x+13,Y-13],[x+13,Y-1]],[[x-4,Y-18],[x-1,Y-26],[x+4,Y-18]],[[x+3,Y-18],[x+10,Y-24],[x+10,Y-15]],[[x-12,Y-14],[x-14,Y-22],[x-4,Y-17]]])s.poly(q,K.dark);
 s.line(x+9,Y+1,x+18,Y-9,K.honey[1],2);s.px(x+18,Y-10,K.pink[1]);s.px(x+19,Y-10,K.pink[1]);
 /* satchel full of seed packets */
 for(const[a,m]of[[13,K.coral],[19,K.blue],[24,K.cream]])s.poly([[x+a,Y+38],[x+a+6,Y+37],[x+a+6,Y+52],[x+a,Y+52]],flat(m));s.poly([[x+10,Y+46],[x+33,Y+46],[x+32,100],[x+11,100]],K.leather);s.poly([[x+10,Y+46],[x+33,Y+46],[x+30,Y+53],[x+13,Y+53]],K.leather.map((c,i)=>K.leather[Math.min(2,i+1)]));s.ell(x+21.5,Y+53,1.8,1.8,K.honey);
 s.cap(x+18,Y+25,x+26,Y+37,5,4.6,K.green);s.cap(x+26,Y+37,x+23,Y+42,4,3.6,K.tan);hand(s,x+22,Y+44,K.tan);
 /* proudly holding up a small plant that looks back */
 s.cap(x-18,Y+25,x-28,Y+36,5,4.6,K.green);s.cap(x-28,Y+36,x-32,Y+27,4,3.6,K.tan);
 const px=x-36,py=Y+22;s.line(px,py-7,px-1,py-19,K.green[1],2);leaf2(s,px,py-8,-160,10,2.6);leaf2(s,px,py-8,-20,10,2.6);s.ell(px-1,py-24,7,6.4,K.pink);for(const i of[-3,2]){s.px(px+i,py-26,EYE);s.px(px+i,py-25,EYE)}for(const i of[-2,-1,0,1])s.px(px+i,py-22,EYE);s.px(px-3,py-23,EYE);s.px(px+2,py-23,EYE);leaf2(s,px-1,py-30,-120,7,2);leaf2(s,px-1,py-30,-60,7,2);potted(s,px,py+4,7,7);hand(s,px+4,py+6,K.tan);
 for(const[q,m]of[[108,K.blue],[118,K.coral]]){s.poly([[q-3,86],[q+3,86],[q+4,101],[q-4,101]],R('#7ab0a8','#b0e0d0','#eafff4'));s.line(q,94,q,80,K.green[1]);flower(s,q,78,4,m)}},
bot2(s,t){const x=62,y=46,b=Math.sin(t*2)*.8|0,Y=y+b;
 /* two thick braids */
 for(const g of[-1,1])for(let i=0;i<5;i++)s.ell(x+g*(13+i*.8),Y+6+i*6,4.6-i*.3,4,K.choc);
 s.poly([[x-19,100],[x-19,Y+24],[x-10,Y+14],[x+10,Y+14],[x+19,Y+24],[x+19,100]],K.cream);s.poly([[x-4,Y+9],[x+4,Y+9],[x+6,Y+17],[x-6,Y+17]],dk(K.brown));
 s.poly([[x-19,100],[x-19,Y+24],[x-11,Y+15],[x-6,Y+30],[x-7,100]],K.lilac);s.poly([[x+19,100],[x+19,Y+24],[x+11,Y+15],[x+6,Y+30],[x+7,100]],K.lilac);for(const g of[-14,12]){s.poly([[x+g-3,Y+34],[x+g+4,Y+34],[x+g+4,Y+42],[x+g-3,Y+42]],dk(K.lilac));leaf2(s,x+g+1,Y+34,-100,7,2)}
 for(const g of[-1,1])for(let i=0;i<4;i++)s.ell(x+g*(13.5+i*.7),Y+8+i*6,4.4-i*.3,3.8,K.choc);for(const g of[-1,1]){s.ell(x+g*16,Y+31,3,2.4,K.coral);s.ell(x+g*16.4,Y+35,2.6,3,K.choc)}
 s.ell(x,Y-3,13,11,K.choc);face(s,x,Y,{skin:K.brown,brow:K.choc[0],eyes:'open',iris:'#5a9a5a',mouth:'grin',freck:1,browUp:1,blush:'#d07058'});
 s.poly([[x-12,Y],[x-11,Y-9],[x+11,Y-9],[x+12,Y],[x+8,Y-5],[x-2,Y-7],[x-8,Y-4]],K.choc);
 /* wide sun hat with cuttings tucked in the band */
 s.ell(x,Y-10,24,4.4,K.cream);s.poly([[x-12,Y-11],[x-11,Y-20],[x-6,Y-23],[x+6,Y-23],[x+11,Y-20],[x+12,Y-11]],K.cream);s.line(x-12,Y-13,x+12,Y-13,K.green[1],3);leaf2(s,x+8,Y-13,-60,13,3);leaf2(s,x+8,Y-13,-100,11,2.6);flower(s,x+8,Y-13,4,K.pink);for(let i=-19;i<20;i+=6)s.px(x+i,Y-9,K.cream[0]);
 /* notebook full of drawings */
 s.cap(x-17,Y+26,x-25,Y+39,5,4.6,K.lilac);s.poly([[x-36,Y+30],[x-17,Y+36],[x-20,Y+54],[x-39,Y+48]],K.coral);s.poly([[x-34,Y+31],[x-18,Y+36],[x-21,Y+52],[x-37,Y+47]],flat(K.cream));s.line(x-28,Y+48,x-26,Y+39,K.green[1]);flower(s,x-26,Y+38,3,K.pink);leaf2(s,x-27,Y+45,-150,6,1.8);s.line(x-33,Y+36,x-30,Y+37,K.cream[0]);hand(s,x-20,Y+46,K.brown);
 potted(s,104,101,10,10);for(const a of[-150,-125,-90,-55,-30])leaf2(s,104,88,a,18,3.4);s.line(104,88,105,68,K.green[1],2);
 /* a magnifying glass held up to the flower, which looks twice as big through it */
 const mx=105,my=60;for(let j=-12;j<=12;j++)for(let i=-12;i<=12;i++){const d=Math.hypot(i,j);if(d<=12)s.px(mx+i,my+j,d>10?K.honey[i-j>5?2:i-j<-6?0:1]:hex('#dff6ee'))}flower(s,mx,my,8.4,K.pink,K.honey,8);for(const[i,j]of[[-7,-5],[-6,-6],[-5,-7],[-7,-4]])s.px(mx+i,my+j,WHITE);
 s.line(mx-9,my+8,mx-15,my+15,K.wood[1],3);s.cap(x+17,Y+26,x+25,Y+38,5,4.6,K.lilac);s.cap(x+25,Y+38,mx-17,my+22,4.4,3.8,K.lilac);hand(s,mx-16,my+17,K.brown)}};
