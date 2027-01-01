/* ---------- the Porter, who runs the shop at the Terminus, the left luggage hall, and the pictures that came with the station ---------- */
const PO={night:R('#151230','#2a2452','#4c4486'),wine:R('#2c0c26','#5a1a3c','#96365a'),leather:R('#4a2418','#8a4a2a','#c8824a'),teal:R('#12323e','#24606a','#4c9a94'),cream:R('#a8846c','#e0c89c','#fff2d0'),coal:R('#0e0a1a','#221a34','#43355e'),vio:R('#2a1748','#54318a','#8c62c4'),ear:R('#b0783c','#e8b460','#ffe6a6'),mous:R('#8a7a92','#c8bccc','#f6eef4'),lamp:R('#ffb04c','#ffd27a','#fff2b8')};
for(const c of PO.lamp)EM.add(c);
/* everything nobody came back for, stacked on the head. Something in the hatbox is awake */
const pspr3=new Spr(130,120);
function drawPorter(t,happy){const s=pspr3,P=PO,S=Math.sin;s.clear();const b=S(t*1.5)*.8+(happy?Math.abs(S(t*9))*3:0),x=62,y=76+b,w=S(t*.8)*1.2+(happy?S(t*18)*1.2:0),m=P.night;
 s.poly([[x-31,106],[x-27,y+15],[x-14,y+2],[x+14,y+2],[x+27,y+15],[x+32,106]],m);for(const a of[-19,-7,8,20])s.line(x+a,y+15,x+a*1.3,106,m[0]);
 for(const i of[-1,1])for(let k=0;k<3;k++)s.ell(x+i*6,y+25+k*9,1.9,1.9,C.brass);
 /* collar of tickets */
 for(let i=-4;i<=4;i++){const a=x+i*6.2,c=y+9+Math.abs(i)*1.1;s.poly([[a-3,c],[a+3,c],[a+3+i*.3,c+9],[a-3+i*.3,c+9]],i&1?P.cream:P.ear);s.px(a+i*.2|0,c+6|0,P.leather[0])}
 lampFace(s,x,y-5,t,{w:15,h:11,r:3.3,at:[-7,6]});
 for(const f of[-1,1]){s.cap(x+f*2,y+1,x+f*11,y+5,3.4,2.6,P.mous);s.cap(x+f*11,y+5,x+f*18,y+1,2.4,1.2,P.mous);s.cap(x+f*18,y+1,x+f*18,y-3,1.1,.7,P.mous)}s.ell(x,y-1,3,2.5,C.ash);
 /* cap brim, then the pile, each case leaning its own way */
 const bx=(cx,cy,bw,bh,k,m)=>{const d=bw*k;s.poly([[cx-bw,cy-bh-d],[cx+bw,cy-bh+d],[cx+bw,cy+d],[cx-bw,cy-d]],m);return v=>cy+(v-cx)*k};
 s.poly([[x-21,y-12],[x-16,y-18],[x+16,y-18],[x+21,y-12],[x+12,y-10],[x-12,y-10]],P.wine);s.line(x-16,y-17,x+16,y-17,C.brass[1],2);s.ell(x,y-15,3,2.6,C.brass);
 let g=bx(x+w*.4,y-18,26,16,.05,P.leather);for(const q of[-15,15]){const c=x+q;s.line(c,g(c)-16,c,g(c),P.leather[0],3);s.px(c|0,g(c)-8|0,C.brass[2]);s.px(c|0,g(c)-7|0,C.brass[2])}s.line(x-26,g(x-26)-12,x+26,g(x+26)-12,P.leather[0]);s.poly([[x-7,y-31],[x+5,y-30],[x+5,y-23],[x-7,y-24]],P.cream);s.line(x-5,y-28,x+3,y-27,P.wine[1]);for(const[a,c]of[[-25,-32],[25,-29],[-25,-20],[25,-18]])s.ell(x+a,y+c,2,2,C.brass);
 /* round hatbox with its lid ajar */
 const hx=x-3+w,hy=y-36,up=happy?3:0;s.poly([[hx-18,hy-16],[hx+18,hy-16],[hx+18,hy],[hx-18,hy]],P.wine);for(let i=-15;i<18;i+=7)s.line(hx+i,hy-14,hx+i,hy,P.cream[i%2?1:0],2);s.ell(hx,hy-16-up/2,18,4+up/2,BLK);const bl=S(t*1.3+2)>.94;for(const a of[-6,0])s.ell(hx+a,hy-16-up/2,1.8,bl?.5:1.8,[C.hot[2],C.hot[2],C.hot[2]]);
 s.poly([[hx-19,hy-21-up],[hx+19,hy-26-up],[hx+20,hy-21-up],[hx-18,hy-16-up]],P.wine);s.line(hx-18,hy-17-up,hx+20,hy-22-up,C.brass[1]);s.cap(hx+18,hy-13,hx+25,hy-4,2,1.6,P.coal);s.cap(hx+25,hy-4,hx+22,hy+3+S(t*2)*2,1.6,1,P.coal);
 /* the small one on top, held by a strap */
 const sx=x+2+w*1.6,sy=hy-23-up;g=bx(sx,sy,12,9,-.13,P.teal);s.line(sx-3,sy-9,sx-3,sy,P.teal[0],2);s.cap(sx-4,sy-11,sx-2,sy-14,1,1,C.brass);s.cap(sx-2,sy-14,sx+3,sy-14.6,1,1,C.brass);s.cap(sx+3,sy-14.6,sx+4,sy-12,1,1,C.brass);
 s.line(x+25,y-31,x+30,y-20+w,C.rope[1]);s.poly([[x+27,y-20+w],[x+33,y-20+w],[x+34,y-9+w],[x+26,y-9+w]],P.ear);s.px(x+30,y-18+w|0,P.wine[0]);s.line(x+28,y-13+w,x+32,y-13+w,P.wine[1]);
 for(const[f,h]of[[-1,30],[1,29]]){s.cap(x+f*23,y+20,x+f*h,96,6,5.4,m);s.ell(x+f*(h+1),99,4.4,3.4,C.ash)}
 /* counter: numbered brass tags on a hook, an umbrella nobody came back for */
 s.line(108,106,108,74,C.brass[1],2);s.cap(108,74,114,74,1.2,1.2,C.brass);for(const[a,c]of[[103,84],[111,80],[114,91],[105,95]]){s.line(108,c-5,a,c,C.rope[0]);s.ell(a,c+2,3.6,3.6,C.brass);s.px(a,c+2,INK)}s.ell(108,105,9,2.4,C.brass);
 s.cap(6,102,25,99,2.6,1.2,P.vio);s.line(25,99,29,98,C.brass[1]);s.cap(3,102,1,98,1.2,1.2,C.brass);s.done();return s}
/* the station without a fight in it: behind events, and through the hall's window */
let termBG=null;function terminusPic(){if(termBG)return termBG;const s=new Spr(W,H),bay=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],di=(x,y)=>bay[(y&3)*4+(x&3)]/16,sky=R('#140c32','#2a1656','#562a78','#98387c','#d85a6a','#f6a260'),fl=R('#1a1034','#2c1a4c','#4a2a66','#7c4276','#c47a78');
 for(let y=0;y<154;y++)for(let x=0;x<W;x++){const d=Math.hypot(x-178,y-64);s.px(x,y,d<30?hex(d<24?'#fff0c8':'#ffce86'):sky[clamp(Math.floor((y/152)**1.5*4.6+Math.max(0,1-d/80)*1.6+di(x,y)),0,5)])}
 for(let y=152;y<H;y++)for(let x=0;x<W;x++){const e=(y-146)/79,u=(x-200)/e*.05,v=46/(e*60),j=Math.abs(u-Math.round(u))<.05||Math.abs(v*6-Math.round(v*6))<.08,g=Math.max(0,1-Math.abs(x-178)/(40+e*60));s.px(x,y,fl[clamp(Math.floor(.5+g*2.4+di(x,y)-(j?1:0)),0,4)])}
 s.g.putImageData(s.im,0,0);const c=mk(W,H),g=c.getContext('2d'),A=PLACE[AT3].art();g.drawImage(s.c,0,0);g.drawImage(A[0],-LO,0);g.drawImage(A[1],-LO,0);return termBG=c}
/* the left luggage hall: a wall of lockers, shelves of cases, an arch to the platforms */
let standBG=null;
function paintStand(){const s=new Spr(W,H),bay=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],di=(x,y)=>bay[(y&3)*4+(x&3)]/16,P=PO;let z=57;const r=()=>(z=z*16807%2147483647)/2147483647;
 const wall=R('#150c2a','#26163f','#3d2358','#5c346e','#8a4c7c','#c87a78'),lit=(x,y)=>{let v=.45;for(const[a,b,rr,k]of[[100,70,120,1.5],[196,44,70,1.5],[356,44,80,1.4]]){const d=Math.hypot(x-a,(y-b)*1.1)/rr;if(d<1)v+=k*(1-d)*(1-d)*1.8}return v};
 /* glazed brick, a brass rail */
 for(let y=0;y<150;y++)for(let x=0;x<W;x++){const o=(y/7|0)%2*8,jn=y%7===0||(x+o)%16===0,b=(((x+o)/16|0)*53+(y/7|0)*31)%7/7;s.px(x,y,wall[clamp(Math.floor(lit(x,y)*(jn?.6:1)+b*.4+di(x,y)*.8),0,5)])}
 s.g.putImageData(s.im,0,0);const c=mk(W,H),g=c.getContext('2d');g.drawImage(s.c,0,0);
 /* the arch */
 const arch=k=>{g.beginPath();g.moveTo(40-k,128);g.lineTo(40-k,66);g.arc(98,66,58+k,Math.PI,0);g.lineTo(156+k,128);g.closePath()};g.save();arch(0);g.clip();g.drawImage(terminusPic(),-80,-18);g.restore();
 const t=new Spr(W,H);for(let a=0;a<=180;a+=.5){const q=a*Math.PI/180;for(let k=0;k<8;k++)t.px(98+Math.cos(q)*(58+k),66-Math.sin(q)*(58+k),[C.brass[1],C.brass[0],P.coal[2],P.coal[1],P.coal[1],P.coal[2],P.coal[0],INK][k])}
 for(const[x,f]of[[40,-1],[156,1]])for(let y=66;y<128;y++)for(let k=0;k<8;k++)t.px(x+f*k,y,[C.brass[1],C.brass[0],P.coal[2],P.coal[1],P.coal[1],P.coal[2],P.coal[0],INK][k]);
 for(let i=1;i<6;i++){const q=i*30*Math.PI/180;t.line(98,66,98+Math.cos(q)*58,66-Math.sin(q)*58,P.coal[1])}t.line(40,66,156,66,P.coal[1],2);for(const x of[69,98,127])t.line(x,66,x,128,P.coal[1]);t.poly([[30,126],[166,126],[170,132],[26,132]],P.coal);t.line(30,126,166,126,C.brass[1]);
 /* iron beam, a board with no trains on it */
 t.poly([[0,0],[400,0],[400,9],[0,9]],P.coal);for(let x=6;x<400;x+=12)t.px(x,4,C.brass[1]);t.line(0,9,399,9,INK);
 t.poly([[230,14],[318,14],[318,36],[230,36]],P.coal);t.line(230,14,317,14,C.brass[1]);t.line(230,36,317,36,C.brass[0]);for(const x of[240,308])t.line(x,9,x,14,C.brass[0],2);for(let l=0;l<3;l++)for(let i=0;i<9;i++){const X=235+i*9,Y=18+l*6;t.poly([[X,Y],[X+7,Y],[X+7,Y+4],[X,Y+4]],[INK,INK,P.coal[1]]);if((i*7+l*5)%4)t.line(X+2,Y+2,X+4,Y+2,C.hot[1])}
 /* shelves of cases, each with a label */
 const skinsL=[P.leather,P.wine,P.teal,P.vio,P.ear,P.night];
 for(const y of[74,108]){t.poly([[206,y],[394,y],[394,y+4],[206,y+4]],P.leather);t.line(206,y+5,393,y+5,INK);let x=210;while(x<378){const wd=14+r()*14|0,h=11+r()*11|0,k=skinsL[r()*6|0];if(r()<.2){t.poly([[x,y-h],[x+14,y-h],[x+14,y],[x,y]],k);t.ell(x+7,y-h,7,2.4,k);for(let i=2;i<14;i+=4)t.line(x+i,y-h+2,x+i,y-1,P.cream[0]);x+=17;continue}
  t.poly([[x,y-h],[x+wd,y-h],[x+wd,y],[x,y]],k);for(const i of[3,wd-5])t.line(x+i,y-h,x+i,y-1,k[0],2);t.line(x+wd/2-3,y-h-2,x+wd/2+3,y-h-2,C.brass[1]);t.px(x+1,y-h+1,C.brass[2]);t.px(x+wd-2,y-h+1,C.brass[2]);if(r()<.6)t.poly([[x+wd/2-3,y-h/2-3],[x+wd/2+3,y-h/2-3],[x+wd/2+3,y-h/2+1],[x+wd/2-3,y-h/2+1]],P.cream);x+=wd+2+r()*3|0}}
 /* floor: tiles that remember the light from the arch */
 const fl=R('#170d2c','#291848','#452864','#7a4474','#c07a72');for(let y=150;y<H;y++)for(let x=0;x<W;x++){const e=(y-140)/85,u=(x-190)/e*.05,b=Math.round(u),v=Math.round(26/(e*3)*4),jn=Math.abs(u-b)<.035/e||(y-150)%17===0,gg=Math.max(0,1-Math.abs(x-100-(y-150)*.3)/(38+e*40));t.px(x,y,fl[clamp(Math.floor(.6+((b+v)&1)*.35+gg*2.1+di(x,y)*.9-(jn?1:0)),0,4)])}
 /* a trolley with what came in last */
 for(const[x,y,a,b,k]of[[4,150,34,16,P.leather],[8,138,24,12,P.teal],[14,129,16,9,P.wine]]){t.poly([[x,y],[x+a,y],[x+a,y+b],[x,y+b]],k);for(const i of[5,a-7])t.line(x+i,y,x+i,y+b-1,k[0],2);t.line(x,y,x+a-1,y,k[2])}t.line(0,167,42,167,C.brass[1],2);t.line(42,126,42,168,C.brass[1],2);for(const x of[8,34]){t.ell(x,171,4,4,P.coal);t.ell(x,171,1.4,1.4,C.brass)}
 /* the counter */
 t.poly([[172,146],[400,146],[400,160],[166,160]],R('#2e1426','#6a2c3c','#a85a50'));t.line(166,160,399,160,INK);t.line(174,147,399,147,hex('#e09a70'));t.line(168,158,399,158,C.brass[0]);
 t.poly([[170,161],[400,161],[400,225],[170,225]],P.night);for(let x=174;x<400;x+=38){t.line(x-2,163,x-2,224,INK);t.poly([[x+2,168],[x+32,168],[x+32,220],[x+2,220]],R('#1c0f30','#32205a','#4c3480'));t.line(x+2,168,x+32,168,C.brass[0]);t.line(x+2,220,x+32,220,INK);t.ell(x+17,194,4,4,C.brass);t.ell(x+17,194,2,2,P.night)}
 t.g.putImageData(t.im,0,0);g.drawImage(t.c,0,0);return c}
function drawStand(g,t,o){if(!standBG)standBG=paintStand();g.drawImage(standBG,0,0);const s=drawPorter(t,o.happy),glowAt=(x,y,c,l)=>{g.fillStyle=c;for(const[r,a]of l){g.globalAlpha=a;g.beginPath();g.arc(x,y,r,0,7);g.fill()}};
 g.drawImage(s.c,0,0,130,108,206,43,130,108);
 /* two hanging lamps */
 for(const[x,y,k]of[[196,40,0],[356,38,2]]){const a=Math.sin(t*.8+k)*1.6,X=Math.round(x+a);g.globalAlpha=1;g.fillStyle='#0e0a1a';for(let i=9;i<y;i++)g.fillRect(Math.round(x+a*(i-9)/(y-9)),i,1,1);g.fillStyle='#43355e';g.fillRect(X-7,y,15,2);g.fillRect(X-5,y-2,11,2);g.fillStyle='#ffb04c';g.fillRect(X-4,y+2,9,6);g.fillStyle='#fff2b8';g.fillRect(X-2,y+2,5,4);g.globalCompositeOperation='lighter';glowAt(X,y+5,'#ffb04c',[[50,.05],[32,.07],[16,.12]]);g.globalCompositeOperation='source-over'}
 g.globalCompositeOperation='lighter';for(const x of[-7,6])glowAt(206+62+x,43+71+Math.sin(t*1.5)*.8,'#ff9a45',[[7,.12]]);
 g.fillStyle='#ffb080';for(const[a,b]of[[46,92],[104,150]]){g.globalAlpha=.06;g.beginPath();g.moveTo(a,30);g.lineTo(b,20);g.lineTo(b+70,225);g.lineTo(a+20,225);g.fill()}
 for(let i=0;i<26;i++){g.globalAlpha=.25+.25*Math.sin(t*2+i);g.fillRect((i*47+t*(3+i%4))%240|0,(i*31+t*4*(i%3+1))%210|0,1,1)}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
/* ---------- level marker, upgrades and events of the third area, 44x44 ---------- */
MARK.boss3=s=>{const P=PO;for(const g of[-1,1]){s.cap(22+g*9,15,22+g*18,9,3.4,2,P.ear);s.cap(22+g*18,9,22+g*17,2,2,.8,P.ear);s.poly([[22+g*12,22],[22+g*20,20],[22+g*17,30]],P.wine)}s.poly([[11,12],[33,12],[36,24],[30,36],[22,42],[14,36],[8,24]],P.vio);s.line(22,13,22,40,P.vio[0]);s.ell(22,21,8,8,C.brass);s.ell(22,21,6,6,C.hot);s.ell(21,20,2.6,2.6,[WHITE,WHITE,WHITE]);for(const g of[-1,1])s.line(22+g*4,35,22+g*9,31,C.hot[1],2)};
{const P=PO,W3=[WHITE,WHITE,WHITE],add={
 ranks(s){for(const[x,y,m]of[[8,12,C.steel],[36,12,C.steel],[22,8,GOLD]]){s.poly([[x-9,y-4],[x+9,y-4],[x+8,y+12],[x,y+24],[x-8,y+12]],m);s.poly([[x-5,y],[x+5,y],[x+4,y+10],[x,y+17],[x-4,y+10]],m===GOLD?BRED:SEA)}s.line(5,41,39,41,C.brass[1],2)},
 teeth(s){s.ell(22,22,18,15,BRED);s.ell(22,23,13,9,BLK);for(let i=0;i<5;i++){const x=11+i*5.5;s.poly([[x-2.6,13],[x+2.6,13],[x,21+(i%2)*2]],BONEW);if(i<4)s.poly([[x+.4,32],[x+5,32],[x+2.7,25-(i%2)*2]],BONEW)}},
 coat(s){s.poly([[14,10],[30,10],[38,40],[30,36],[22,42],[14,36],[6,40]],VIOL);s.poly([[17,12],[27,12],[25,34],[22,38],[19,34]],BLK);s.poly([[13,10],[22,16],[18,21]],P.vio);s.poly([[31,10],[22,16],[26,21]],P.vio);s.cap(14,7,30,7,1.4,1.4,WOOD);s.line(22,7,22,3,C.iron[2],2);spark(s,35,10,3,GOLD[2]);for(let i=0;i<3;i++)s.line(1+i,22+i*6,7+i,22+i*6,C.wax[1])},
 ember(s){s.poly([[6,34],[14,27],[30,27],[38,34],[34,40],[10,40]],C.iron);for(const[x,y]of[[14,31],[21,29],[29,32],[23,34]])s.ell(x,y,4.4,3.4,C.hot);s.ell(22,31,2.4,1.8,W3);for(const[x,o]of[[15,0],[23,2],[30,1]])for(let i=0;i<9;i++)s.ell(x+Math.sin(i*.8+o)*2.6,24-i*2.4,1.5-i*.1,1.2,i<3?C.hot:GOLD)},
 hinge(s){s.poly([[4,7],[20,7],[20,37],[4,37]],C.brass);s.poly([[25,10],[41,4],[41,34],[25,40]],C.brass);for(let i=0;i<4;i++)s.cap(22.5,9+i*8,22.5,14+i*8,2.6,2.6,i%2?C.iron:C.steel);for(const[x,y]of[[9,13],[9,31],[36,12],[35,30]]){s.ell(x,y,2.4,2.4,C.iron)}s.line(7,23,16,20,INK);s.line(16,20,13,26,INK);s.ell(30,42,1.8,1.4,C.steel)},
 spoils(s){s.poly([[6,20],[38,16],[40,38],[9,41]],P.leather);s.line(7,28,39,25,P.leather[0],2);s.poly([[20,22],[26,21],[26,31],[21,32]],GOLD);for(const[x,y]of[[12,16],[19,11],[27,10],[33,13]])s.ell(x,y,4.4,3.4,GOLD);spark(s,10,7,3,GOLD[2]);spark(s,37,6,2,WHITE)},
 pocket(s){s.poly([[6,6],[38,6],[38,14],[6,14]],CLOTH);s.poly([[9,14],[35,14],[32,37],[22,42],[12,37]],P.cream);for(let i=0;i<4;i++)s.line(13+i*6,16,14+i*5,35,P.cream[0]);s.line(9,14,35,14,CLOTH[0],2);s.ell(28,27,2.8,2.8,BLK);s.ell(15,41,2.4,1.6,GOLD);spark(s,37,33,3,GOLD[2])},
 again(s){for(const[x,y,k,m]of[[10,31,.7,SEA],[20,22,.9,SEA],[31,14,1.15,GOLD]]){s.poly([[x-7*k,y+9*k],[x+2*k,y-10*k],[x+8*k,y-2*k],[x+2*k,y+2*k],[x+5*k,y+9*k]],m)}arcOf(s,22,22,19,.4,2.5,C.wax,1)},
 'e-booth'(s){s.poly([[4,9],[40,9],[36,3],[8,3]],P.wine);s.poly([[6,9],[38,9],[38,42],[6,42]],P.vio);s.poly([[10,13],[34,13],[34,28],[10,28]],GLASS);s.ell(22,22,5,6,[P.vio[0],P.vio[0],P.vio[0]]);s.poly([[8,29],[36,29],[36,33],[8,33]],C.brass);s.poly([[17,31],[28,30],[29,37],[18,38]],PARCH);s.line(20,33,26,33,P.wine[1]);s.line(20,35,24,35,P.wine[1])},
 'e-trunk'(s){for(let i=0;i<3;i++)s.ell(8+i*14,40,4,3,C.iron);s.poly([[2,35],[42,35],[42,38],[2,38]],C.iron);s.poly([[6,15],[38,15],[38,35],[6,35]],P.leather);s.poly([[7,9],[37,9],[38,16],[6,16]],P.leather);s.line(6,16,38,16,INK);for(const x of[12,30])s.poly([[x,9],[x+4,9],[x+4,35],[x,35]],P.leather[0]&&C.brass);s.poly([[19,14],[26,14],[26,21],[19,21]],GOLD);s.ell(22,18,1.4,1.8,BLK)},
 'e-waiting'(s){s.poly([[7,6],[31,6],[33,26],[6,26]],P.wine);for(const[x,y]of[[13,12],[20,16],[26,12],[13,20],[26,20]])s.px(x,y,GOLD[1]);s.ell(7,26,5,6,P.wine);s.ell(33,26,5,6,P.wine);s.poly([[6,26],[34,26],[34,35],[6,35]],P.wine);s.line(7,27,33,27,P.wine[2]);for(const x of[9,31])s.cap(x,36,x,41,1.6,1.2,WOOD);s.poly([[20,24],[39,26],[41,38],[24,36]],SEA);s.ell(39,7,4,4,C.hot)},
 'e-locker'(s){for(const[x,y]of[[3,4],[23,4],[3,24],[23,24]]){s.poly([[x,y],[x+18,y],[x+18,y+17],[x,y+17]],C.iron);for(let i=0;i<3;i++)s.line(x+4,y+4+i*2,x+13,y+4+i*2,C.iron[0]);s.ell(x+14,y+12,1.4,1.4,C.brass)}s.poly([[24,25],[40,25],[40,40],[24,40]],C.hot);s.poly([[24,25],[30,28],[30,43],[24,40]],C.iron);s.ell(34,33,3,4,VIOL);s.ell(34,33,1.4,2,W3)},
 'e-fast'(s){s.ell(22,23,17,17,C.brass);s.ell(22,23,13.4,13.4,BONEW);for(let i=0;i<12;i++){const a=i*.5236;s.px(22+Math.cos(a)*11.4,23+Math.sin(a)*11.4,INK)}s.line(22,23,22,13,INK,2);s.line(22,23,15,26,INK,2);arcOf(s,22,23,8,-3,-.6,BRED,1.2);s.poly([[11,19],[18,18],[14,25]],BRED);s.cap(22,3,22,6,2.4,2.4,C.brass)}};
for(const k in add)if(ITEM[k])throw Error('icon twice: '+k);Object.assign(ITEM,add)}
Object.assign(SDEF,{veil:['Umbrella open: soaks 30% of the damage until its Cadence is under half','....uuu....','..uuUuUuu..','.uuUuuuUuu.','uuUuuuuuUuu','u..u.g.u..u','.....g.....','.....g.....','.....g.....','.....g.....','...g.g.....','....gg.....'],
 bared:['Bared: takes more damage until its next turn','...........','rrr.....rrr','.rr..r..rr.','..wrrrrrw..','..w.w.w.w..','....w.w....','..w.w.w.w..','..wrrrrrw..','.rr..r..rr.','rrr.....rrr','...........']});
