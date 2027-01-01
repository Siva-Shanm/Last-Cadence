/* concept only: who runs the shop in the last station. Same rules as the other two: dark robe, hidden face, lamp eyes, odd hat. Canvas 130x120, counter at y=104 */
(()=>{const P={night:R('#151230','#2a2452','#4c4486'),wine:R('#2c0c26','#5a1a3c','#96365a'),leather:R('#4a2418','#8a4a2a','#c8824a'),teal:R('#12323e','#24606a','#4c9a94'),cream:R('#a8846c','#e0c89c','#fff2d0'),coal:R('#0e0a1a','#221a34','#43355e'),vio:R('#2a1748','#54318a','#8c62c4'),fire:R('#ff5a2c','#ffb648','#fff2b8'),ear:R('#b0783c','#e8b460','#ffe6a6'),mous:R('#8a7a92','#c8bccc','#f6eef4')};
for(const c of P.fire)EM.add(c);const F=m=>[m,m,m],S=Math.sin,C0=Math.cos;
const face=(s,x,y,t,o={})=>{const bl=S(t*.9+(o.p||0))>.97;s.ell(x,y,o.w||14,o.h||11,BLK);for(const g of o.at||[-7,6])s.ell(x+g,y,o.r||3.3,bl?.7:o.r||3.3,o.c||[C.hot[1],C.hot[2],C.hot[2]])};
const robe=(s,x,y,m,w=0)=>{s.poly([[x-31-w,106],[x-27,y+15],[x-14,y+2],[x+14,y+2],[x+27,y+15],[x+32+w,106]],m);for(const a of[-19,-7,8,20])s.line(x+a,y+15,x+a*1.3,106,m[0])};
const arm=(s,x,y,f,m,hx)=>{s.cap(x+f*23,y+20,x+f*hx,96,6,5.4,m);s.ell(x+f*(hx+1),99,4.4,3.4,C.ash)};
globalThis.KEEP3={
/* 1. everything nobody came back for, stacked on the head. Something in the hatbox is awake */
porter(s,t){const b=S(t*1.5)*.8,x=62,y=76+b,w=S(t*.8)*1.2,m=P.night;robe(s,x,y,m);
 for(const i of[-1,1])for(let k=0;k<3;k++)s.ell(x+i*6,y+25+k*9,1.9,1.9,C.brass);
 /* collar of tickets */
 for(let i=-4;i<=4;i++){const a=x+i*6.2,c=y+9+Math.abs(i)*1.1;s.poly([[a-3,c],[a+3,c],[a+3+i*.3,c+9],[a-3+i*.3,c+9]],i&1?P.cream:P.ear);s.px(a+i*.2|0,c+6|0,P.leather[0])}
 face(s,x,y-5,t,{w:15,h:11});
 /* moustache, waxed */
 for(const f of[-1,1]){s.cap(x+f*2,y+1,x+f*11,y+5,3.4,2.6,P.mous);s.cap(x+f*11,y+5,x+f*18,y+1,2.4,1.2,P.mous);s.cap(x+f*18,y+1,x+f*18,y-3,1.1,.7,P.mous)}s.ell(x,y-1,3,2.5,C.ash);
 /* cap brim, then the pile, each one leaning its own way */
 const bx=(cx,cy,bw,bh,k,m)=>{const d=bw*k;s.poly([[cx-bw,cy-bh-d],[cx+bw,cy-bh+d],[cx+bw,cy+d],[cx-bw,cy-d]],m);return v=>cy+(v-cx)*k};
 s.poly([[x-21,y-12],[x-16,y-18],[x+16,y-18],[x+21,y-12],[x+12,y-10],[x-12,y-10]],P.wine);s.line(x-16,y-17,x+16,y-17,C.brass[1],2);s.ell(x,y-15,3,2.6,C.brass);
 let g=bx(x+w*.4,y-18,26,16,.05,P.leather);for(const q of[-15,15]){const c=x+q;s.line(c,g(c)-16,c,g(c),P.leather[0],3);s.px(c|0,g(c)-8|0,C.brass[2]);s.px(c|0,g(c)-7|0,C.brass[2])}s.line(x-26,g(x-26)-12,x+26,g(x+26)-12,P.leather[0]);s.poly([[x-7,y-31],[x+5,y-30],[x+5,y-23],[x-7,y-24]],P.cream);s.line(x-5,y-28,x+3,y-27,P.wine[1]);for(const[a,c]of[[-25,-32],[25,-29],[-25,-20],[25,-18]])s.ell(x+a,y+c,2,2,C.brass);
 /* round hatbox with its lid ajar */
 const hx=x-3+w,hy=y-36;s.poly([[hx-18,hy-16],[hx+18,hy-16],[hx+18,hy],[hx-18,hy]],P.wine);for(let i=-15;i<18;i+=7)s.line(hx+i,hy-14,hx+i,hy,P.cream[i%2?1:0],2);s.ell(hx,hy-16,18,4,BLK);const bl=S(t*1.3+2)>.94;for(const a of[-6,0])s.ell(hx+a,hy-16,1.8,bl?.5:1.8,P.fire.map(()=>C.hot[2]));
 s.poly([[hx-19,hy-21],[hx+19,hy-26],[hx+20,hy-21],[hx-18,hy-16]],P.wine);s.line(hx-18,hy-17,hx+20,hy-22,C.brass[1]);s.cap(hx+18,hy-13,hx+25,hy-4,2,1.6,P.coal);s.cap(hx+25,hy-4,hx+22,hy+3+S(t*2)*2,1.6,1,P.coal);
 /* the small one on top, held by a strap */
 const sx=x+2+w*1.6,sy=hy-23;g=bx(sx,sy,12,9,-.13,P.teal);s.line(sx-3,sy-9,sx-3,sy,P.teal[0],2);s.cap(sx-4,sy-11,sx-2,sy-14,1,1,C.brass);s.cap(sx-2,sy-14,sx+3,sy-14.6,1,1,C.brass);s.cap(sx+3,sy-14.6,sx+4,sy-12,1,1,C.brass);
 s.line(x+25,y-31,x+30,y-20+w,C.rope[1]);s.poly([[x+27,y-20+w],[x+33,y-20+w],[x+34,y-9+w],[x+26,y-9+w]],P.ear);s.px(x+30,y-18+w|0,P.wine[0]);s.line(x+28,y-13+w,x+32,y-13+w,P.wine[1]);
 arm(s,x,y,-1,m,30);arm(s,x,y,1,m,29);
 /* counter: numbered brass tags on a hook, an umbrella nobody came back for */
 s.line(108,106,108,74,C.brass[1],2);s.cap(108,74,114,74,1.2,1.2,C.brass);for(const[a,c]of[[103,84],[111,80],[114,91],[105,95]]){s.line(108,c-5,a,c,C.rope[0]);s.ell(a,c+2,3.6,3.6,C.brass);s.px(a,c+2,INK)}s.ell(108,105,9,2.4,C.brass);
 s.cap(6,102,25,99,2.6,1.2,P.vio);s.line(25,99,29,98,C.brass[1]);s.cap(3,102,1,98,1.2,1.2,C.brass)},
/* 2. a birdcage for a hat, and the last warm thing in the station asleep in it */
cage(s,t){const b=S(t*1.4)*.8,x=65,y=72+b,m=P.coal;robe(s,x,y,m,2);
 /* collar of black feathers with warm tips */
 for(let r=0;r<2;r++)for(let i=-6;i<=6;i++){const a=i*13+S(t*1.2+i)*2,q=a*Math.PI/180,c=x+i*3.9,d=y+5+r*6+Math.abs(i)*.9,l=14-r;s.poly([[c-3,d],[c+3,d],[c+S(q)*l+1,d+C0(q)*l],[c+S(q)*l-1,d+C0(q)*l]],r?P.coal:P.wine);s.px(c+S(q)*l|0,d+C0(q)*l|0,P.fire[1])}
 s.poly([[x-5,y+17],[x+5,y+17],[x+3,y+25],[x-3,y+25]],C.brass);s.ell(x,y+20,2.2,2.6,[C.hot[1],C.hot[2],C.hot[2]]);
 face(s,x,y-5,t,{w:14,h:12,r:3.1,at:[-7,5]});/* a long beak of a nose */s.poly([[x-5,y-5],[x+3,y-4],[x-4,y+4],[x-19,y+11+b*.4],[x-12,y+2]],C.ash);s.line(x-5,y-2,x-17,y+9,C.ash[0]);
 /* the brim is the tray */
 s.poly([[x-25,y-15],[x+25,y-15],[x+21,y-9],[x-21,y-9]],C.brass);s.line(x-24,y-15,x+24,y-15,C.brass[2]);for(let i=-20;i<=20;i+=8)s.ell(x+i,y-8+Math.abs(i%16?0:1),1.5,2.4,i%16?C.brass:P.wine);
 /* behind the bars: dark, a perch, and the bird */
 const top=y-58;for(let j=-15;j>-58;j--){const k=(-15-j)/43,wd=k<.5?21:21*Math.sqrt(Math.max(0,1-((k-.5)/.5)**2));for(let i=-wd;i<=wd;i++)s.px(x+i,y+j,Math.hypot(i,(j+32)*.9)<16+S(t*2)*1.5?P.wine[Math.hypot(i,(j+32)*.9)<10?1:0]:BLK[0])}
 const p=S(t*1.1)*.7,ex=x+1,ey=y-30;s.line(x-17,ey+9,x+17,ey+9,C.brass[0],2);for(let i=-2;i<3;i++)s.cap(ex+7,ey+3,ex+15+Math.abs(i),ey+10+i*3+S(t*3+i)*1.3,2,.8,[P.fire[0],P.fire[0],P.fire[1]]);s.ell(ex,ey+1+p*.3,9,7.4+p*.4,P.fire);s.ell(ex+2,ey+2,5.6,4.2,[P.fire[0],P.fire[0],P.fire[1]]);s.ell(ex-7,ey-4+p,5.4,4.8,P.fire);s.poly([[ex-12,ey-4+p],[ex-10,ey-1+p],[ex-16,ey-1+p]],C.brass);s.line(ex-9,ey-4+p,ex-6,ey-3+p,INK);for(const a of[-1,0,1])s.line(ex-5,ey-8+p,ex-3+a*3,ey-13+p+Math.abs(a),P.fire[1]);
 for(const i of[-21,-14,-7,0,7,14,21]){let q=null;for(let k=0;k<=12;k++){const v=k/12,hh=-15-v*43,r=v<.5?1:Math.sqrt(Math.max(0,1-((v-.5)/.5)**2)),n=[x+i*r,y+hh];if(q)s.line(...q,...n,Math.abs(i)>15?C.brass[1]:C.brass[i<0?2:1]);q=n}}for(const h of[-27,-37])s.line(x-21,y+h,x+21,y+h,C.brass[h===-27?0:1]);
 s.ell(x,top-1,4,2.6,C.brass);for(let a=0;a<6.28;a+=.25)s.px(x+C0(a)*4,top-7+S(a)*4,C.brass[a>3?2:1]);s.poly([[x+21,y-36],[x+30,y-33+S(t)*1.5],[x+30,y-17+S(t)*1.5],[x+21,y-17]],[C.brass[0],C.brass[0],C.brass[1]]);
 /* embers that fall off the bird */
 for(let i=0;i<5;i++){const k=(t*.22+i*.2)%1;s.px(x-20+i*11+S(t*2+i)*3|0,y-14+k*44|0,P.fire[k<.5?1:0])}
 arm(s,x,y,1,m,31);s.cap(x-23,y+20,x-34,y+27,5.6,4.8,m);s.cap(x-34,y+27,x-37,y+15,4.4,3.8,m);s.ell(x-38,y+11,3.8,3.8,C.ash);
 /* a feather from the bird, for sale */
 {const fx=x-40,fy=y+7;s.line(fx+1,fy+3,fx-4,fy-20,P.fire[2]);s.poly([[fx-1,fy-2],[fx-10,fy-12],[fx-9,fy-23],[fx-4,fy-27],[fx,fy-18],[fx+2,fy-8]],P.fire);s.line(fx,fy,fx-5,fy-22,P.fire[2])}
 s.poly([[97,97],[121,95],[122,105],[98,106]],P.cream);s.poly([[99,92],[119,91],[121,96],[97,97]],P.ear);s.line(101,100,117,99,P.wine[1]);s.line(101,103,113,102,P.wine[1]);s.cap(8,104,8,97,5,4,P.wine);s.ell(8,95,4,1.4,BLK)},
/* 3. is the Steeper from conservatory/keepers.js, with the samovar below */
};
/* the samovar, drawn into its own picture so that it can cover the old mushrooms */
globalThis.samovar=(s,t)=>{const x=114;s.poly([[x-7,104],[x+7,104],[x+4,98],[x-4,98]],C.brass);s.ell(x,86,11,13,C.brass);s.line(x-10,82,x+10,82,C.brass[0]);s.line(x-10,91,x+10,91,C.brass[0]);s.ell(x,86,4,4.6,P.wine);s.ell(x,86,1.8,2,P.cream);s.poly([[x-8,74],[x+8,74],[x+5,69],[x-5,69]],C.brass);s.cap(x,68,x,63,2.4,1.6,C.brass);s.ell(x,61,2,2,P.wine);for(const f of[-1,1]){s.cap(x+f*10,82,x+f*14,79,1.2,1.2,C.brass);s.ell(x+f*14,78,1.4,2.4,P.wine)}s.cap(x-9,95,x-14,96,1.6,1.2,C.brass);s.line(x-12,93,x-12,97,C.brass[1]);for(let i=0;i<7;i++){const k=(t*.3+i/7)%1;s.ell(x+S(t*1.3+i*2)*4*k+k*3,58-k*40,1.5+k*4,1.5+k*4,k>.8?F(hex('#6a4674')):F(hex(k>.45?'#8c6492':'#c8a8cc')))}};
})();
