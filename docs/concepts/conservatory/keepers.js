/* concept only, round 2: Conservatory shopkeepers in the spirit of the Belfry's (dark robe, hidden face, lamp eyes, odd hat). Canvas 130x120, counter at y=104 */
const Q={moss:R('#142a26','#24483a','#477650'),teal:R('#0f2a34','#1d4a54','#3f8080'),plum:R('#24142e','#43264e','#74477a'),clay:R('#6a2c24','#ad5638','#e08e58'),leaf:R('#1d5236','#37874a','#86c95e'),wood:R('#2a1720','#54302a','#8a5638'),cap:R('#4a1734','#8c2c48','#cc5a58'),cream:R('#a08468','#dcc8a0','#fbf0d0'),beard:R('#7c7a88','#b8b8c0','#ecebe6'),fern:R('#2f5a34','#5c8f42','#a8d070'),glass:R('#3f7a78','#74b8aa','#c8f0dc')};
const F3=m=>[m,m,m];
/* lamp eyes and a long nose under a hat, like the first keeper */
function lampFace(s,x,y,t,o={}){const bl=Math.sin(t*.9)>.97;s.ell(x,y,o.w||12,o.h||10,BLK);for(const g of o.at||[-6,4])s.ell(x+g,y,o.r||2.8,bl?.7:o.r||2.8,o.c||[C.hot[1],C.hot[2],C.hot[2]])}
const GLOW=R('#8fd65a','#dcff9a','#f8ffd8');for(const c of GLOW)EM.add(c);
const leafQ=(s,x,y,a,l,w,m=Q.leaf)=>{const q=a*Math.PI/180,c=Math.cos(q),d=Math.sin(q);s.poly([[x,y],[x+c*l*.45-d*w,y+d*l*.45+c*w],[x+c*l,y+d*l]],F3(m[1]));s.poly([[x,y],[x+c*l*.45+d*w,y+d*l*.45-c*w],[x+c*l,y+d*l]],F3(m[2]));s.line(x,y,x+c*l*.8,y+d*l*.8,m[0])};
const KEEP2={
/* 1. a cracked flowerpot for a hat, ivy growing out of the hole, moss for a beard */
potter(s,t){const b=Math.sin(t*1.6)*.8,x=62,y=66+b,m=Q.moss;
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
 s.cap(107,103,121,103,2,1.4,Q.cream);s.ell(112,97,5.4,5.4,C.brass);s.ell(112,97,2.8,2.8,dk2(C.brass));s.line(120,102,122,97,Q.cream[1]);s.px(122,96,INK)},
/* 2. a cabinet of seed drawers on their back, a folded leaf for a hood, brass scales */
seeds(s,t){const b=Math.sin(t*1.5)*.8,x=68,y=60+b,m=Q.teal;
 /* the cabinet */
 const cx=x+3,cy=18+(b|0);s.poly([[cx-36,cy],[cx+36,cy],[cx+36,106],[cx-36,106]],F3(Q.wood[1]));s.poly([[cx-39,cy-5],[cx+39,cy-5],[cx+37,cy],[cx-37,cy]],Q.wood);
 for(let r=0;r<6;r++)for(let c=0;c<5;c++){const u=cx-34+c*14,v=cy+3+r*13;s.poly([[u,v],[u+11,v],[u+11,v+10],[u,v+10]],F3(Q.wood[(r*3+c*5)%4===0?2:1]));s.line(u,v,u+11,v,Q.wood[2]);s.line(u,v+10,u+11,v+10,INK);s.line(u+11,v,u+11,v+10,Q.wood[0]);s.px(u+5,v+6,C.brass[2]);s.px(u+6,v+6,C.brass[1]);s.line(u+3,v+3,u+8,v+3,Q.cream[1])}
 /* three drawers left open, things growing out of them */
 for(const[c,r,k]of[[0,1,0],[4,0,1],[4,3,2]]){const u=cx-34+c*14,v=cy+3+r*13;s.poly([[u-1,v+4],[u+12,v+4],[u+12,v+12],[u-1,v+12]],F3(Q.wood[2]));s.line(u-1,v+12,u+12,v+12,INK);s.px(u+5,v+8,C.brass[2]);for(const a of[-140,-90,-45])leafQ(s,u+6,v+4,a,9+k,2.6,k&1?Q.fern:Q.leaf);if(k!==1)s.ell(u+6,v-5,2.4,2.4,k?C.brass:R('#8c2c48','#cc5a78','#ffb0b8'))}
 for(const[u,l,c]of[[cx-39,14,Q.glass],[cx+40,20,R('#8a4a1c','#dd9a3a','#ffe08a')]]){s.line(u,cy-3,u,cy+l,C.rope[1]);s.poly([[u-3,cy+l],[u+3,cy+l],[u+4,cy+l+10],[u-4,cy+l+10]],c);s.line(u-2,cy+l-1,u+2,cy+l-1,Q.wood[2],2)}
 /* cloak and scarf */
 s.poly([[x-25,106],[x-21,y+20],[x-11,y+6],[x+12,y+6],[x+22,y+20],[x+27,106]],m);for(const a of[-13,-2,10])s.line(x+a,y+18,x+a*1.4,106,m[0]);
 lampFace(s,x-1,y-3,t,{w:13,h:12,r:3.4});for(const g of[-7,3])for(let i=0;i<28;i++){const a=i/28*6.283;s.px(Math.round(x+g+Math.cos(a)*4.4),Math.round(y-3+Math.sin(a)*4.4),C.brass[1])}s.px(x-2,y-3,C.brass[1]);
 s.cap(x-2,y+1,x-15,y+6+b*.4,2.6,1.2,C.ash);s.poly([[x-14,y+8],[x+14,y+7],[x+16,y+14],[x-15,y+15]],Q.cap);s.poly([[x+4,y+13],[x+13,y+13],[x+15,y+32],[x+7,y+31]],Q.cap);s.line(x+7,y+28,x+15,y+29,C.brass[1],2);
 /* one big leaf folded over the head, its tip curling forward */
 s.poly([[x-19,y+9],[x-17,y-9],[x-9,y-21],[x+3,y-27],[x+13,y-19],[x+18,y-6],[x+19,y+9],[x+13,y+6],[x+12,y-7],[x+3,y-15],[x-7,y-13],[x-13,y-4],[x-14,y+7]],Q.leaf);
 s.cap(x+1,y-24,x-9,y-33,5,3,Q.leaf);s.cap(x-9,y-33,x-18,y-32,3,1.4,Q.leaf);s.cap(x-18,y-32,x-21,y-28,1.4,.8,Q.leaf);s.line(x-17,y-33,x+2,y-25,Q.leaf[0]);s.line(x+2,y-25,x+16,y+4,Q.leaf[0]);for(const[a,c,d,e]of[[-2,-26,-10,-15],[-6,-24,-15,-6],[5,-22,4,-15],[10,-15,12,-7]])s.line(x+a,y+c,x+d,y+e,Q.leaf[0]);s.ell(x-21,y-25,1.6,2,Q.glass);
 /* scales in one hand, the other on the counter */
 s.cap(x+18,y+24,x+25,94,5.4,5,m);s.ell(x+25,98,4.4,3.4,C.ash);s.cap(x-18,y+23,x-32,y+31,5.4,4.6,m);s.cap(x-32,y+31,x-40,y+17,4.4,3.8,m);s.ell(x-42,y+12,3.8,3.8,C.ash);
 const sx=x-44,sy=y+8,k=Math.sin(t*1.3)*2;s.line(sx,sy-3,sx,sy+3,C.brass[2],2);s.line(sx-12,sy+k,sx+12,sy-k,C.brass[1],2);for(const[g,h]of[[-12,k],[12,-k]]){s.line(sx+g,sy+h,sx+g-4,sy+h+13,C.brass[0]);s.line(sx+g,sy+h,sx+g+4,sy+h+13,C.brass[0]);s.ell(sx+g,sy+h+14,5.4,2.4,C.brass);s.ell(sx+g,sy+h+12,2.6,1.4,g<0?Q.fern:Q.cap)}
 s.poly([[108,93],[119,92],[120,106],[109,106]],Q.cream);leafQ(s,114,103,-90,8,2.4);s.line(109,96,119,95,Q.cap[1],2)},
/* 3. a mushroom cap for a hat, a long plaited beard, always pouring tea */
steeper(s,t){const b=Math.sin(t*1.4)*.8,x=66,y=64+b,m=Q.plum;
 s.poly([[x-29,106],[x-25,y+15],[x-13,y+3],[x+14,y+3],[x+26,y+15],[x+31,106]],m);for(const a of[-17,-6,8,19])s.line(x+a,y+15,x+a*1.3,106,m[0]);
 s.poly([[x-23,y+15],[x-12,y+3],[x+13,y+3],[x+24,y+15],[x+15,y+19],[x,y+21],[x-14,y+19]],Q.moss);for(let i=-20;i<=20;i+=5)s.ell(x+i,y+17-Math.abs(i)*.1,2.4,2.8,C.brass);
 lampFace(s,x,y-6,t,{w:14,h:12,r:3.4,at:[-7,7]});for(const g of[-7,7])for(let i=-4;i<5;i++)for(let j=-4;j<0;j++)s.px(x+g+i,y-6+j,INK);
 /* beard, plaited and tied */
 s.poly([[x-11,y-2],[x+11,y-2],[x+9,y+9],[x+4,y+16],[x-4,y+16],[x-9,y+9]],Q.beard);s.cap(x-2,y,x-9,y+4,3,1.8,Q.beard);s.cap(x+2,y,x+9,y+4,3,1.8,Q.beard);for(let i=0;i<4;i++){s.ell(x+(i&1?1.4:-1.4),y+18+i*5,4.6-i*.6,3.4,Q.beard)}s.line(x-3,y+35,x+3,y+35,C.brass[1],2);s.ell(x,y+39,2.4,3,Q.beard);
 s.ell(x,y-2,4.4,3.6,C.ash);
 /* the cap: wide, drooping, gills glowing faintly underneath */
 s.poly([[x-34,y-18],[x+34,y-18],[x+25,y-8],[x+12,y-11],[x-12,y-11],[x-25,y-8]],Q.cream);for(let i=-28;i<=28;i+=4)s.line(x+i,y-15,x+i*.8,y-11,Q.cream[0]);
 s.poly([[x-39,y-10],[x-34,y-21],[x-23,y-32],[x-8,y-39],[x+8,y-40],[x+23,y-33],[x+34,y-22],[x+39,y-10],[x+31,y-14],[x+14,y-17],[x-14,y-17],[x-31,y-14]],Q.cap);
 for(const[a,c,r]of[[-20,-25,4.4],[-3,-32,5],[14,-25,4],[27,-20,2.6],[-31,-17,2.2],[4,-22,2.2],[-9,-22,1.8],[16,-34,2]])s.ell(x+a,y+c,r,r*.7,Q.cream);
 s.line(x+33,y-11,x+33,y+1,C.rope[1]);s.ell(x+33,y+5,3.4,4.4,C.brass);s.ell(x+33,y+5,1.8,2.4,[C.hot[1],C.hot[2],C.hot[2]]);
 /* teapot tipped over a cup */
 s.cap(x+22,y+19,x+27,96,5.8,5.2,m);s.ell(x+27,99,4.4,3.4,C.ash);s.cap(x-21,y+19,x-30,y+29,5.8,5,m);s.cap(x-30,y+29,x-34,y+17,4.8,4.2,m);
 const px=x-42,py=y+14;s.ell(px,py,9,7.4,Q.glass);s.cap(px-7,py+1,px-14,py+3,2.4,1.5,Q.glass);s.cap(px-14,py+3,px-15,py+7,1.4,1.2,Q.glass);s.line(px-6,py-6,px+6,py-7,C.brass[1],2);s.ell(px,py-9,2,2,C.brass);s.cap(px+8,py-4,px+13,py-1,1.4,1.4,Q.glass);s.cap(px+13,py-1,px+9,py+4,1.4,1.4,Q.glass);s.ell(x-33,y+14,4,3.8,C.ash);leafQ(s,px-2,py+2,-30,7,2,Q.fern);
 for(let j=py+8;j<98;j++){s.px(px-15,j,C.brass[2]);s.px(px-16,j,C.brass[1])}s.poly([[px-22,97],[px-9,97],[px-11,105],[px-20,105]],Q.cream);s.line(px-22,97,px-9,97,C.brass[1]);
 for(const[q,h,r]of[[118,11,7],[108,6,4]]){s.cap(q,105,q,105-h,2,1.6,Q.cream);s.poly([[q-r,105-h],[q-r+2,101-h],[q,99-h],[q+r-2,101-h],[q+r,105-h]],Q.cap);s.px(q-1,102-h,Q.cream[2])}}};
function dk2(m){return[m[0],m[0],m[1]]}
