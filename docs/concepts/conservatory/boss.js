/* concept only: the Perennial. She wears the glasshouse as a gown, and her petals are its windows */
const pCol=R('#7a1746','#c23268','#e8638c','#eba08c','#7fc49c','#3f9c88'),N={},GL=R('#e0a030','#f4cf6a','#fbeeb8');
const pAng=[180,236,124,290,70],pLen=[76,82,82,74,74],pWid=[25,25,25,22,22],AREST=[[-46,-74],[50,-70]];
const resetN=o=>Object.assign(N,{x:300,y:190,lean:0,hd:0,lamp:.45,slump:0,eye:0,crack:0,roots:1,rise:0,tilt:0,pet:pAng.map(()=>({o:1,on:1,gl:0,da:0})),A:AREST.map(([x,y])=>({x:300+x,y:190+y,sp:0,g:0}))},o);resetN();
/* one petal: ten panes in an iron frame. o: 0 folded into the bud, 1 open; it turns edge-on halfway */
function petalAt(s,c,a,l,wd,t,{gl:G0=0,sh=0,stub=0,flash=0}={}){const n=5,W0=k=>wd*Math.sin(Math.PI*Math.pow(k,.72))*(1+.12*Math.sin(k*9)),at=(k,g)=>pt(pt(c,a,l*k),a+90*g,W0(k)*Math.abs(g)),m=stub?1.4:n;
 for(let i=0;i<m;i++)for(const g of[1,-1]){const k0=i/n,k1=Math.min((i+1)/n,stub?.3:1),wv=Math.sin(t*1.6-i*.9+sh*2+g*.5),ci=clamp(i+(wv>.72?1:0)+(g>0?1:0),0,5),col=G0>.05&&G0*1.4>i/n?V.sun[wv>.2?2:1]:flash?V.glass[2]:pCol[ci];s.poly([pt(c,a,l*k0),at(k0,g),at((k0+k1)/2,g),at(k1,g),pt(c,a,l*k1)],F1(col));
   if(i&&i<4&&!stub){const q0=pt(c,a,l*(k0+.05)),q1=mid2(q0,at(k1-.04,g),.62);s.line(...q0,...q1,pCol[Math.min(5,ci+2)])}}
 const fr=G0>.5?C.brass[2]:V.pat[0],f2=G0>.5?V.sun[2]:V.pat[2];for(let i=1;i<m;i++)for(const g of[1,-1])s.line(...pt(c,a,l*i/n*.94),...at(i/n+.03,g),fr);
 if(!stub){for(const g of[1,-1])for(let i=0;i<16;i++)s.line(...at(i/16,g),...at((i+1)/16,g),g>0?f2:fr);s.line(...c,...pt(c,a,l),fr);s.line(...pt(c,a+1,l*.1),...pt(c,a+1,l*.9),f2);leafAt(s,pt(c,a,l-2),a,7,2,V.straw)}
 else for(const g of[1,-1])shardLike(s,at(.24,g*.6),a+g*12,12,3,pCol.slice(1,4))}
const ik=(a,b,l,g)=>{const d=Math.min(l*1.98,Math.hypot(b[0]-a[0],b[1]-a[1]))||1,k=Math.atan2(b[0]-a[0],b[1]-a[1])*57.2958,h=Math.acos(clamp(d/2/l,-1,1))*57.2958;return pt(a,k+h*g,l)};
drawBoss=function(s,t){const br=Math.sin(t*1.3),sl=N.slump,y0=N.y+N.rise,x=N.x,wst=[x+N.lean*.3,y0-58+sl*8],ch=[wst[0]+N.lean+sl*-9,wst[1]-27+sl*7-br*.8],hd=[ch[0]-3+N.lean*.3-sl*9,ch[1]-17+N.hd+sl*9];
 const each=(fn,front)=>N.pet.forEach((p,i)=>{if((p.o<.5)!==front)return;const a=lerp(180+(pAng[i]-180)*.06,pAng[i],EZ.io(p.o))+p.da+N.tilt+Math.sin(t*1.1+i)*1.6*p.o+sl*(pAng[i]-180)*.25,z=Math.max(.14,Math.abs(p.o*2-1));petalAt(fn,front?[wst[0]+(i-2)*1.6,wst[1]+4]:ch,a,pLen[i]*(.82+.18*p.o)*(p.on<1?Math.max(.4,p.on):1),pWid[i]*z*(front?.8:1)*Math.max(.4,p.on),t,{gl:p.gl,sh:i,stub:p.on<.3})});
 /* roots that lifted the building off its floor */
 for(const[a,b,h]of[[-30,-62,12],[-16,-38,6],[24,46,9],[34,70,14],[8,14,3]]){const w0=Math.sin(t*1.2+a)*3,P0=curve([x+a,y0-6],[x+(a+b)/2,y0-h-14+w0],[x+b*N.roots+w0,190+2],9);vine(s,P0,5,1.4,V.bark);for(let i=3;i<9;i+=3)leafAt(s,P0[i],(b<0?230:130)+w0*3,7,2.2)}
 /* the gown: a glass dome with a whole garden shut inside */
 const GW=47,GH0=60,DX=v=>GW*Math.sqrt(Math.max(0,1-Math.pow(v/GH0,2.3)))*(1+.10*(1-v/GH0)),gp=(u,v)=>[x+u*DX(v)+N.lean*.3*v/GH0,y0-v];
 for(let v=0;v<GH0;v++){const w0=DX(v),c=x+N.lean*.3*v/GH0;for(let u=-w0|0;u<=w0;u++){const e=Math.hypot(u*.9,(v-24)*1.15)/(30+N.lamp*26)+(((u+v)&1)?.06:-.06);s.px(c+u,y0-v,e<.16+N.lamp*.12?GL[2]:e<.34+N.lamp*.14?GL[1]:e<.6?V.leaf[2]:e<.86?V.leaf[1]:e<1.15?V.leaf[0]:V.deep[0])}}
 for(let i=0;i<13;i++){const u=-.86+i*.143,h=18+(i*7%5)*6,b=gp(u,1);if(i%3===0)fern(s,b,180+Math.sin(t*1.4+i)*5-u*10,h+8,7,6,V.deep,u*-30);else leafAt(s,b,180+Math.sin(t*1.6+i)*5-u*22,h,4,i&1?V.vine:V.deep)}
 for(const[u,v,r0]of[[-.62,15,3.4],[.5,20,4],[.72,9,3],[-.3,31,3],[.2,8,3.2],[-.8,6,2.6]])bloom(s,gp(u,v+Math.sin(t*1.5+u*9)),r0,V.petal,5,u*90);
 for(let i=0;i<7;i++){const a=t*(.6+i*.1)+i*2,q0=gp(Math.cos(a)*.6,24+Math.sin(a*1.7)*16);s.px(...q0,V.sun[2]);s.px(q0[0]+1,q0[1],V.sun[1])}
 for(const u of[-1,-.72,-.38,.38,.72,1]){let q0=gp(u,0);for(let v=4;v<=GH0;v+=4){const e=gp(u*Math.min(1,1),Math.min(v,GH0-.5));s.line(...q0,...e,u<0?V.pat[1]:V.pat[2],1);s.line(q0[0]-1,q0[1],e[0]-1,e[1],V.pat[0]);q0=e}}
 for(const v of[16,33,48]){for(let u=-1;u<1;u+=.05){const a=gp(u,v),b=gp(u+.05,v);s.line(a[0],a[1]+(1-u*u)*4,b[0],b[1]+(1-(u+.05)**2)*4,u>.3?V.pat[2]:V.pat[1])}}
 for(const[u,v,l]of[[.55,38,9],[.84,20,10],[-.55,24,7],[-.86,8,8]]){const a=gp(u,v);s.line(a[0],a[1],a[0]-4,a[1]+l,V.glass[2]);s.line(a[0]+2,a[1],a[0]-1,a[1]+l-2,V.glass[1])}
 if(N.crack>0)for(let i=0;i<N.crack*7;i++){const a=gp(-.8+i*.27,12+(i*17%34)),z=5+i%3*2;s.poly([[a[0]-z,a[1]],[a[0]-1,a[1]-z],[a[0]+z,a[1]-2],[a[0]+2,a[1]+z]],F1(V.deep[0]));for(const g of[20,130,250])s.line(...a,...pt(a,g+i*30,z+5),V.glass[2])}
 /* the door it still has, lit from inside */
 const D=gp(-.12,0);s.poly([[D[0]-10,D[1]],[D[0]-10,D[1]-19],[D[0]-6,D[1]-26],[D[0],D[1]-29],[D[0]+6,D[1]-26],[D[0]+10,D[1]-19],[D[0]+10,D[1]]],C.brass);s.poly([[D[0]-8,D[1]],[D[0]-8,D[1]-18],[D[0],D[1]-27],[D[0]+8,D[1]-18],[D[0]+8,D[1]]],F1(N.lamp>.2?GL[1]:V.deep[1]));s.line(D[0],D[1]-27,D[0],D[1],C.brass[0],1);for(const v of[7,14,20])s.line(D[0]-8,D[1]-v,D[0]+8,D[1]-v,C.brass[0]);s.px(D[0]-2,D[1]-10,C.brass[2]);s.px(D[0]+2,D[1]-10,C.brass[2]);
 for(let u=-1.03;u<=1.03;u+=.03){const a=gp(u,0);s.ell(a[0],a[1]+(1-u*u)*2,2.2,2.2,C.brass)}for(let i=-5;i<=5;i++)leafAt(s,[x+i*9,y0+2],(i<0?290:70)+Math.sin(t*2+i)*8,8,2.4);
 /* far arm */
 const arm=(i)=>{const h=N.A[i],g=i?1:-1,sh=[ch[0]+g*9,ch[1]-1],e=ik(sh,[h.x,h.y],37,i?-1:1),d=Math.atan2(h.x-e[0],h.y-e[1])*57.2958,w0=[h.x,h.y];vine(s,curve(sh,mid2(sh,e,.5).map((v,k)=>v+(k?-2:0)),e,6),3.6,2.8,V.pat);s.ell(...e,3.4,3.4,C.brass);vine(s,curve(e,mid2(e,w0,.5),w0,6),2.8,2.2,V.pat);let q0=sh;for(let k=1;k<=8;k++){const c=k<5?mid2(sh,e,k/4):mid2(e,w0,(k-4)/4),z=[c[0]+(k&1?3:-3),c[1]];s.line(...q0,...z,V.leaf[1],1);if(k%2)leafAt(s,z,d+(k&2?70:-70),7,2.2);q0=z}
  const m=h.g?gl({glint:h.g},V.glass):V.glass;s.ell(...w0,3.6,3.6,C.brass);for(const[o,l]of[[-1.5,15],[-.5,20],[.5,19],[1.5,14]])shardLike(s,pt(w0,d+o*24,2),d+o*(13+h.sp*16),l,2.4,[m[0],m[1],m[2]])};
 arm(1);
 /* body: a corset of iron ribs, a throat full of light */
 s.poly([[wst[0]-9,wst[1]+4],[wst[0]+9,wst[1]+4],[wst[0]+5,wst[1]-7],[ch[0]+11,ch[1]-2],[ch[0]+5,ch[1]-7],[ch[0]-6,ch[1]-7],[ch[0]-11,ch[1]-2],[wst[0]-5,wst[1]-7]],V.deep);
 for(const k of[-1,-.45,.1,.6,1]){s.line(wst[0]+k*7,wst[1]+3,wst[0]+k*4.5,wst[1]-8,V.pat[k>.3?2:1]);s.line(wst[0]+k*4.5,wst[1]-8,ch[0]+k*9.5,ch[1]-3,V.pat[k>.3?2:1])}s.line(wst[0]-6,wst[1]-8,wst[0]+6,wst[1]-8,C.brass[1],2);s.ell(ch[0]-1,ch[1]+5,3+N.lamp*2,3.6+N.lamp*2,F1(V.sun[N.lamp>.6?2:1]));
 for(let i=0;i<7;i++)leafAt(s,[wst[0]+(i-3)*3,wst[1]+2],(i-3)*24,12,3.4,V.petal);for(const g of[-1,1])for(let i=0;i<3;i++)leafAt(s,[ch[0]+g*8,ch[1]-3],180-g*(40+i*28)+br*2,13-i*2,3.6,V.petal);
 /* a china face, eyes shut until she is angry */
 s.cap(ch[0],ch[1]-5,hd[0]+1,hd[1]+6,2.2,2,V.skin);const hr=Math.sin(t*1.2)*2;for(const[u,l]of[[7,34],[9,26],[4,40]])vine(s,curve([hd[0]+3,hd[1]-3],[hd[0]+u+5,hd[1]+l*.4],[hd[0]+u+4+hr,hd[1]+l],7),2.2,.8,V.vine,2,t);
 s.ell(hd[0]+1.5,hd[1]-1,8,9.5,V.vine);s.ell(hd[0]-1,hd[1],6.6,8.4,C.china);s.ell(hd[0]-2.4,hd[1]+4,3.6,4,C.china);
 for(const u of[-4,1.5]){if(N.eye>.4){s.ell(hd[0]+u,hd[1]+.5,1.7,1.5*N.eye,V.sun);s.px(hd[0]+u,hd[1]+.5,V.sun[2])}else{s.line(hd[0]+u-1.6,hd[1]+1,hd[0]+u+1.6,hd[1]+1,INK);s.px(hd[0]+u-2,hd[1],INK)}s.line(hd[0]+u,hd[1]+3,hd[0]+u,hd[1]+5+(u<0?1:0),C.brass[1])}s.line(hd[0]-2.5,hd[1]+6,hd[0]-.5,hd[1]+6,V.petal[0]);
 for(const[a,l]of[[128,13],[232,13],[155,17],[205,17],[180,20]])leafAt(s,[hd[0]+.5,hd[1]-6],a+br,l,3.6,V.petal);s.ell(hd[0]+.5,hd[1]-7,2.6,2.6,V.sun);
 arm(0);
 const G=ghost(s,{rim:hex('#f2fff0'),al:.9,behind:true});each(G,false);each(s,true)};
Object.assign(FOE,{perennial:{...FOE.bell,name:'The Perennial',el:'storm',col:'#ff9ab4',cad:120}});
