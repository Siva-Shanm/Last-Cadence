/* ---------- the Potter, who runs the shop in the Conservatory, and the potting shed ---------- */
const Q={moss:R('#142a26','#24483a','#477650'),clay:R('#6a2c24','#ad5638','#e08e58'),leaf:R('#1d5236','#37874a','#86c95e'),wood:R('#2a1720','#54302a','#8a5638'),cream:R('#a08468','#dcc8a0','#fbf0d0'),fern:R('#2f5a34','#5c8f42','#a8d070')};
const GLOW=R('#8fd65a','#dcff9a','#f8ffd8');for(const c of GLOW)EM.add(c);
function lampFace(s,x,y,t,o={}){const bl=Math.sin(t*.9)>.97;s.ell(x,y,o.w||12,o.h||10,BLK);for(const g of o.at||[-6,4])s.ell(x+g,y,o.r||2.8,bl?.7:o.r||2.8,o.c||[C.hot[1],C.hot[2],C.hot[2]])}
const leafQ=(s,x,y,a,l,w,m=Q.leaf)=>{const q=a*Math.PI/180,c=Math.cos(q),d=Math.sin(q);s.poly([[x,y],[x+c*l*.45-d*w,y+d*l*.45+c*w],[x+c*l,y+d*l]],F1(m[1]));s.poly([[x,y],[x+c*l*.45+d*w,y+d*l*.45-c*w],[x+c*l,y+d*l]],F1(m[2]));s.line(x,y,x+c*l*.8,y+d*l*.8,m[0])};
const pspr2=new Spr(130,120);
/* a cracked flowerpot for a hat, ivy growing out of the hole, moss for a beard */
function drawPotter(t,happy){const s=pspr2;s.clear();const b=Math.sin(t*1.6)*.8+(happy?Math.abs(Math.sin(t*9))*4:0),x=62,y=66+b,m=Q.moss;
 s.poly([[x-33,106],[x-29,y+14],[x-17,y+1],[x+17,y+1],[x+29,y+14],[x+34,106]],m);for(const a of[-19,-7,8,20])s.line(x+a,y+14,x+a*1.3,106,m[0]);
 for(let i=-27;i<=27;i+=6)leafQ(s,x+i,y+7+Math.abs(i)*.3,90+i*.9,11,3.4,i%4?Q.leaf:Q.fern);
 lampFace(s,x,y-5,t,{w:16,h:11,r:3.4,at:[-8,7],c:GLOW});
 /* moss beard */
 s.poly([[x-10,y-1],[x+10,y-1],[x+11,y+7],[x+5,y+15],[x,y+20],[x-6,y+14],[x-11,y+7]],Q.fern);for(const[a,c]of[[-6,5],[-1,9],[4,4],[1,14],[7,7],[-4,11]])s.px(x+a,y+c,Q.fern[0]);for(const[a,c]of[[-3,5],[5,9]]){s.ell(x+a,y+c,1.4,1.4,Q.cream)}
 s.ell(x-1,y-1,3.4,2.8,Q.clay);
 /* the pot, upside down and a little crooked */
 s.poly([[x-10,y-43],[x+13,y-41],[x+18,y-15],[x-17,y-17]],Q.clay);s.poly([[x-21,y-20],[x+21,y-17],[x+20,y-8],[x-20,y-11]],Q.clay);s.line(x-20,y-11,x+20,y-8,Q.clay[0],2);s.line(x-20,y-20,x+20,y-17,Q.clay[2]);
 let q=[x+7,y-41];for(const p of[[x+4,y-35],[x+8,y-30],[x+5,y-24],[x+8,y-19]]){s.line(...q,...p,INK);q=p}for(let i=-11;i<14;i+=5)s.line(x+i,y-26,x+i+2,y-24,Q.cream[1]);
 /* ivy */
 const iv=[[x+1,y-42],[x-5,y-48],[x-14,y-45],[x-19,y-35],[x-22,y-24],[x-24,y-12],[x-23,y-2]];for(let i=1;i<iv.length;i++)s.line(...iv[i-1],...iv[i],Q.leaf[1],2);iv.forEach((p,i)=>{if(i)leafQ(s,...p,i&1?200:20+i*18,8,3.2,i&1?Q.leaf:Q.fern)});leafQ(s,x+1,y-42,-60,11,3.6);leafQ(s,x+1,y-42,-105,9,3,Q.fern);
 /* arms, a brass trowel, a snail on its way somewhere */
 s.cap(x-25,y+19,x-30,96,6,5.6,m);s.ell(x-31,99,4.4,3.4,C.ash);s.cap(x+25,y+19,x+30,95,6,5.6,m);s.ell(x+29,98,4.4,3.4,C.ash);
 s.line(x+16,100,x+28,98,Q.wood[2],3);s.poly([[x+17,96],[x+17,104],[x+4,102],[x+4,99]],C.brass);
 s.poly([[7,92],[23,92],[21,106],[9,106]],Q.clay);s.poly([[5,88],[25,88],[25,92],[5,92]],Q.clay);for(const a of[-150,-120,-90,-60,-30])leafQ(s,15,88,a,13,2.8,a===-90?Q.fern:Q.leaf);
 s.cap(107,103,121,103,2,1.4,Q.cream);s.ell(112,97,5.4,5.4,C.brass);s.ell(112,97,2.8,2.8,[C.brass[0],C.brass[0],C.brass[1]]);s.line(120,102,122,97,Q.cream[1]);s.px(122,96,INK);s.done();return s}
/* the shed: dirty glass, shelves of pots, a workbench with soil on it */
let shedBG=null;
function paintShed(){const s=new Spr(W,H),bay=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],di=(x,y)=>bay[(y&3)*4+(x&3)]/16;let z=23;const r=()=>(z=z*16807%2147483647)/2147483647;
 const wall=R('#0b1f1c','#14342c','#1f5140','#34714e','#5c9a58','#a4cc72'),lit=(x,y)=>{let v=.5;for(const[a,b,rr,k]of[[92,60,130,1.8],[236,40,90,1.2],[330,80,110,1]]){const d=Math.hypot(x-a,(y-b)*1.1)/rr;if(d<1)v+=k*(1-d)*(1-d)*1.7}return v};
 /* planks */
 for(let y=0;y<150;y++)for(let x=0;x<W;x++){const p=x/17|0,jn=x%17===0||(y+p*31)%74===0,b=((p*53)%7)/7;s.px(x,y,wall[clamp(Math.floor(lit(x,y)*(jn?.5:1)+b*.45+di(x,y)*.8),0,4)])}
 s.g.putImageData(s.im,0,0);
 /* a wide window into the glasshouse */
 const c=mk(W,H),g=c.getContext('2d');g.drawImage(s.c,0,0);g.save();g.beginPath();g.rect(44,14,116,104);g.clip();g.drawImage(gardenPic(),-96,-22);g.restore();
 const t=new Spr(W,H),bar=C.iron;for(const x of[42,72,101,130,160])t.poly([[x-1,12],[x+1,12],[x+1,120],[x-1,120]],bar);for(const y of[12,48,84,120])t.poly([[42,y-1],[162,y-1],[162,y+1],[42,y+1]],bar);t.poly([[36,121],[168,121],[172,128],[32,128]],Q.wood);
 for(let i=0;i<8;i++){const x=42+r()*118|0,y=14+r()*60|0;t.px(x,y,V.glass[2]);t.line(x,y,x+5,y+5,V.glass[2])}
 /* beams with vines round them */
 t.poly([[0,0],[400,0],[400,10],[0,10]],Q.wood);t.line(0,10,399,10,INK);for(const x of[18,186,366])t.poly([[x,8],[x+11,8],[x+11,150],[x,150]],Q.wood);
 for(const[x0,n]of[[24,12],[192,9],[372,12]])for(let i=0;i<n;i++){const y=12+i*11,x=x0+Math.sin(i*1.3)*6;t.line(x,y,x0+Math.sin((i+1)*1.3)*6,y+11,V.vine[1],2);leafAt(t,[x,y],i%2?60:-60,9,3.4);if(i%4===2)bloom(t,[x,y+4],3.6,V.petal,5)}
 for(const[x,l]of[[212,24],[300,16],[336,30]]){t.line(x,10,x,10+l,C.rope[1]);t.poly([[x-8,10+l],[x+8,10+l],[x+6,20+l],[x-6,20+l]],Q.clay);for(let a=-3;a<4;a++)leafAt(t,[x+a*2,11+l],a*42,13-Math.abs(a)*1.5,3.2,a&1?V.leaf:V.vine)}
 /* shelves of pots, seed jars and bulbs */
 for(const y of[72,106]){t.poly([[206,y],[360,y],[360,y+4],[206,y+4]],Q.wood);t.line(206,y+5,359,y+5,INK);let x=211;while(x<350){const k=r()*4|0,w=9+r()*6|0,h=8+r()*7|0;if(k<2){t.poly([[x+1,y-h+2],[x+w-1,y-h+2],[x+w-3,y],[x+3,y]],Q.clay);t.poly([[x,y-h],[x+w,y-h],[x+w,y-h+3],[x,y-h+3]],Q.clay);for(let a=-1;a<2;a++)leafAt(t,[x+w/2,y-h],180+a*38,7+r()*7,2.6,r()>.5?V.leaf:V.vine);if(r()>.6)bloom(t,[x+w/2,y-h-8],3.4,r()>.5?V.petal:V.straw,5)}else if(k===2){t.poly([[x,y-h-3],[x+w,y-h-3],[x+w,y],[x,y]],GLASS);t.poly([[x+1,y-h/2],[x+w-1,y-h/2],[x+w-1,y-1],[x+1,y-1]],[V.straw,Q.clay,V.leaf][r()*3|0]);t.cap(x+1,y-h-4,x+w-1,y-h-4,1.6,1.6,Q.wood)}else{for(let i=0;i<3;i++)t.ell(x+3+i*4,y-3-(i%2)*3,3,3.4,V.straw)}x+=w+5}}
 /* wet flagstones, sacks and a barrow */
 const fl=R('#0c1f1c','#16382e','#285a44','#5c8f58');for(let y=150;y<H;y++)for(let x=0;x<W;x++){const e=(y-140)/85,u=(x-190)/e*.05,b=Math.round(u),v=Math.round(26/(e*3)*4),jn=Math.abs(u-b)<.035/e||(y-150)%17===0,gg=Math.max(0,1-Math.abs(x-104-(y-150)*.3)/(34+e*40));t.px(x,y,fl[clamp(Math.floor(.7+((b*53+v*7+99)%5)*.12+gg*1.9+di(x,y)*.9-(jn?1:0)),0,3)])}
 for(const[x,y,w]of[[6,170,24],[24,164,20]]){t.ell(x+w/2,y-10,w/2,11,C.rope);t.cap(x+w/2-3,y-21,x+w/2+3,y-21,2,2,C.rope);t.line(x+w/2-4,y-19,x+w/2+4,y-19,C.rope[0])}
 for(const[x,y]of[[150,166],[140,172],[158,174]]){t.poly([[x-8,y-14],[x+8,y-14],[x+6,y],[x-6,y]],Q.clay);t.poly([[x-10,y-17],[x+10,y-17],[x+10,y-13],[x-10,y-13]],Q.clay)}for(let a=-2;a<3;a++)leafAt(t,[150,149],180+a*36,16,4,a&1?V.leaf:V.vine);
 /* the bench */
 t.poly([[172,146],[400,146],[400,160],[166,160]],R('#33241c','#6b4a30','#a8804e'));t.line(166,160,399,160,INK);t.line(174,147,399,147,hex('#cfa468'));for(let i=0;i<90;i++){const x=176+r()*220|0,y=149+r()*10|0;t.px(x,y,Q.wood[r()>.5?0:1])}
 t.poly([[170,161],[400,161],[400,225],[170,225]],R('#182018','#2c3a28','#4a5c38'));for(let x=172;x<400;x+=38){t.line(x,163,x,224,INK);t.line(x+1,163,x+1,224,Q.wood[1]);for(let y=170;y<222;y+=9)t.line(x+5,y,x+33,y,Q.wood[1])}
 for(let x=176;x<400;x+=15){t.line(x,161,x,166,V.vine[1]);leafAt(t,[x,163],180+(x%2?18:-18),10,3.6,x%3?V.leaf:V.vine)}
 t.g.putImageData(t.im,0,0);g.drawImage(t.c,0,0);return c}
function drawShed(g,t,o){if(!shedBG)shedBG=paintShed();g.drawImage(shedBG,0,0);const s=drawPotter(t,o.happy);g.drawImage(s.c,0,0,130,108,206,43,130,108);
 g.globalCompositeOperation='lighter';for(const x of[-8,7]){g.globalAlpha=.12;g.fillStyle='#dcff9a';g.beginPath();g.arc(206+62+x,43+61+Math.sin(t*1.6)*.8,7,0,7);g.fill()}
 g.fillStyle='#f4ffb0';for(const[a,b]of[[50,112],[118,150]]){g.globalAlpha=.07;g.beginPath();g.moveTo(a,14);g.lineTo(b,14);g.lineTo(b+84,225);g.lineTo(a+30,225);g.fill()}
 for(let i=0;i<26;i++){g.globalAlpha=.25+.25*Math.sin(t*2+i);g.fillRect((i*47+t*(3+i%4))%240|0,(i*31+t*4*(i%3+1))%210|0,1,1)}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
