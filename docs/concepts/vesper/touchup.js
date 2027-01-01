/* Vesper's touch-up, two versions. Same coat, scarf, colours, poses and weapons. Loaded into the built game by render.py, not part of it.
   Both: longer hair, a fuller face with lashes and lips, a waist. A: hair loose down the back. B: a long braid over the scarf and a coat that flares */
window.VESPER=v=>function(s,p,t){const C1=C,o=[60,88],drop=Math.max(Math.cos(p.lF*.01745)*10+Math.cos(p.kF*.01745)*11,Math.cos(p.lB*.01745)*10+Math.cos(p.kB*.01745)*11),hip=[o[0],o[1]-drop],br=Math.sin(t*2.6)*.5,ch=pt(hip,180-p.lean,13+br),nk=pt(ch,180-p.lean,3),hd=pt(nk,180-p.lean-p.hd,5),sw=Math.sin(t*3)*2,w=i=>Math.sin(t*2.4-i*.9)*1.5;
 const leg=(a,k,m)=>{const n=pt(hip,a,10),f=pt(n,k,10);s.cap(...hip,...n,3.1,2.2,m);s.cap(...n,...f,2.2,1.4,C1.iron);s.line(n[0]-1,n[1]+1,n[0]+1.5,n[1]+.6,C1.cream[1]);s.cap(f[0],f[1]+.5,f[0]+3,f[1]+1,1.2,.8,C1.iron);s.px(f[0]-1,f[1]+2,C1.iron[2])};
 const eB=pt(ch,p.aB,7),hB=pt(eB,p.eB,7);s.cap(...ch,...eB,2,1.7,C1.coat);s.cap(...eB,...hB,1.7,1.2,C1.coat);s.ell(...hB,1.5,1.5,C1.skin);
 const n=[nk[0]-1,nk[1]+2];
 /* hair behind everything but the back arm */
 if(v==='A'){s.poly([[hd[0]-1,hd[1]-6],[hd[0]-6,hd[1]-4],[hd[0]-9,hd[1]+2+w(1)*.5],[hd[0]-13,hd[1]+9+w(2)],[hd[0]-19,hd[1]+14+w(3)],[hd[0]-13,hd[1]+15+w(3)],[hd[0]-15,hd[1]+21+w(4)],[hd[0]-8,hd[1]+17+w(3)],[hd[0]-7,hd[1]+22+w(4)],[hd[0]-3,hd[1]+13+w(2)],[hd[0]+1,hd[1]+4]],C1.ash);
  for(const[a,b,c,d]of[[-5,0,-11,12],[-3,2,-7,15]])s.line(hd[0]+a,hd[1]+b,hd[0]+c,hd[1]+d+w(2),C1.ash[0])}
 leg(p.lB,p.kB,C1.coat);
 s.poly([n,[n[0]-9,n[1]+1+sw*.4],[n[0]-20,n[1]+5+sw],[n[0]-23,n[1]+10-sw],[n[0]-12,n[1]+7],[n[0],n[1]+4]],C1.rose);
 /* coat tails */
 if(v==='B'){s.poly([[hip[0]-3,hip[1]-3],[hip[0]+2,hip[1]-2],[hip[0]-1,hip[1]+13],[hip[0]-8,hip[1]+17+sw*.3],[hip[0]-17+sw*.7,hip[1]+15],[hip[0]-11,hip[1]+6]],C1.coat);s.line(hip[0]-1,hip[1]+13,hip[0]-8,hip[1]+17+sw*.3,C1.cream[1]);s.line(hip[0]-8,hip[1]+17+sw*.3,hip[0]-17+sw*.7,hip[1]+15,C1.cream[1]);s.line(hip[0]-5,hip[1]+1,hip[0]-10+sw*.4,hip[1]+14,C1.coat[2])}
 else{s.poly([[hip[0]-3,hip[1]-3],[hip[0]+1,hip[1]-2],[hip[0]-4,hip[1]+12],[hip[0]-13+sw*.6,hip[1]+15],[hip[0]-10,hip[1]+6]],C1.coat);s.line(hip[0]-4,hip[1]+13,hip[0]-13+sw*.6,hip[1]+15,C1.cream[1])}
 leg(p.lF,p.kF,C1.coat);
 /* body: shoulders, a waist, hips */
 const wa=pt(hip,180-p.lean,5);s.cap(...hip,...wa,3.5,2.5,C1.coat);s.cap(...wa,...ch,2.5,4,C1.coat);s.line(hip[0]+1,hip[1]-1,wa[0]+1.4,wa[1],C1.cream[1]);s.line(wa[0]+1.4,wa[1],ch[0]+2.6,ch[1]-1,C1.cream[1]);s.cap(wa[0]-2.4,wa[1]+2,wa[0]+2.6,wa[1]+2,1.1,1.1,C1.rose);s.px(wa[0]+2,wa[1]+2,C1.gilt[2]);
 if(v==='B'){s.poly([[hip[0]-1,hip[1]-2],[hip[0]+4,hip[1]-2],[hip[0]+9+sw*.4,hip[1]+8],[hip[0]+1,hip[1]+11]],C1.coat);s.line(hip[0]+4,hip[1]-1,hip[0]+9+sw*.4,hip[1]+8,C1.cream[2]);s.line(hip[0]+1,hip[1]+11,hip[0]+9+sw*.4,hip[1]+8,C1.cream[1])}
 else{s.poly([[hip[0],hip[1]-1],[hip[0]+4,hip[1]-1],[hip[0]+7+sw*.3,hip[1]+9],[hip[0]+1,hip[1]+10]],C1.coat);s.line(hip[0]+4,hip[1],hip[0]+7+sw*.3,hip[1]+9,C1.cream[2])}
 s.cap(...ch,...nk,1.6,1.6,C1.skin);s.cap(nk[0]-2,nk[1]+1.4,nk[0]+2.6,nk[1]+1.4,1.5,1.5,C1.rose);
 /* head: face turned toward the enemy, chin, eye with a lash, brow, lips */
 const h=[Math.round(hd[0]),Math.round(hd[1])],X=(x,y,c)=>s.px(h[0]+x,h[1]+y,c);
 s.ell(h[0]-1.4,h[1]-.8,4.8,4.6,C1.ash);
 s.poly([[h[0]-1,h[1]-2],[h[0]+4.6,h[1]-2],[h[0]+4.8,h[1]+1],[h[0]+3.6,h[1]+4],[h[0]+1.6,h[1]+5],[h[0]-.6,h[1]+3]],[C1.skin[1],C1.skin[1],C1.skin[2]]);
 X(5,1,C1.skin[2]);X(5,-1,C1.skin[2]);X(3,0,INK);X(4,0,INK);X(2,-1,INK);X(4,1,C1.coat[2]);X(3,1,C1.china[2]);X(2,2,C1.skin[2]);X(4,3,C1.rose[1]);X(0,2,C1.gilt[2]);
 /* fringe swept to one side, a lock in front of the ear */
 s.poly([[h[0]-5,h[1]-3],[h[0]-3.6,h[1]-5.4],[h[0]-2,h[1]-6.2],[h[0]+3,h[1]-6.2],[h[0]+6,h[1]-3],[h[0]+5,h[1]-1],[h[0]+2,h[1]-3],[h[0]-.6,h[1]-1],[h[0]-3,h[1]+1]],C1.ash);
 s.line(h[0]-1,h[1]-1,h[0]-1,h[1]+5,C1.ash[1]);s.px(h[0]-1,h[1]+6,C1.ash[0]);s.line(h[0]-3,h[1]-5,h[0]+2,h[1]-5,C1.ash[2]);
 if(v==='B'){/* braid: from the back of the head over the scarf, tied in rose */let b=[h[0]-5,h[1]+1];for(let i=0;i<8;i++){s.ell(b[0]+(i%2?.8:-.6),b[1],2.3-i*.14,1.9,C1.ash);s.px(b[0]+(i%2?-1:1),b[1]+1,C1.ash[0]);b=[b[0]-1.5+w(i)*.22-p.lean*.02,b[1]+2.7]}s.ell(...b,1.5,1.3,C1.rose);s.poly([[b[0]-1,b[1]],[b[0]+1,b[1]],[b[0]-.6,b[1]+5],[b[0]-3,b[1]+4]],C1.ash)}
 const eF=pt(ch,p.aF,7),hF=pt(eF,p.eF,7),tip=pt(hF,p.w,25);WEAP.vesper[wk('vesper')](s,hF,p.w,t);
 s.cap(...ch,...eF,2.3,1.8,C1.coat);s.cap(...eF,...hF,1.9,1.4,C1.coat);s.ell(...pt(eF,p.eF,5.4),1.7,1.7,C1.cream);s.ell(...hF,1.5,1.5,C1.skin);return{hand:hF,tip}};
