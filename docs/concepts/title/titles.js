/* Title screen drafts. Not part of the game: draw.py injects this into the built page.
   showTitle(1..4) picks a design, drawTitle(t) paints one frame of it through the game's own bloom and grading. */
(()=>{
const LW2=520,OFF=60;
const T_BG=COMMON+`uniform sampler2D far,mid,fg;uniform vec2 d;uniform vec2 sun;uniform float kind;
vec4 lay(sampler2D s,vec2 p){return texture2D(s,vec2((p.x+60.)/520.,1.-p.y/225.));}
`;
/* 1: a sun that stopped just above the horizon, every place of the game standing against it */
const BG1=T_BG+`void main(){vec2 p=floor(vec2(vUv.x*400.,(1.-vUv.y)*225.))+.5;vec2 s=p-d*.9;float y=clamp(s.y/152.,0.,1.);
 vec3 k=mix(vec3(.10,.05,.34),vec3(.36,.08,.52),smoothstep(0.,.30,y));k=mix(k,vec3(.86,.13,.48),smoothstep(.22,.56,y));k=mix(k,vec3(1.05,.40,.26),smoothstep(.50,.80,y));k=mix(k,vec3(1.15,.80,.36),smoothstep(.76,1.02,y));
 float ds=length(s-sun);k+=vec3(1.,.42,.20)*exp(-ds/64.)*.85;
 if(s.y<92.&&h1(floor(s))>.9945)k+=vec3(1.,.85,.9)*(1.-y*1.5)*(.45+.55*sin(t*2.+s.x*1.7));
 float a=atan(s.y-sun.y,s.x-sun.x);float ry=smoothstep(.0,.9,sin(a*22.+sin(a*5.)*2.))*smoothstep(58.,90.,ds)*exp(-ds/150.);k+=vec3(.85,.34,.16)*ry*.42;
 float disc=step(ds,60.);vec3 sc=mix(vec3(1.35,.30,.30),vec3(1.5,1.12,.50),smoothstep(46.,-46.,s.y-sun.y));sc*=mix(1.18,1.,step(ds,57.));
 float bars=step(4.,s.y-sun.y)*step(mod(s.y,8.),(s.y-sun.y)/8.);k=mix(k,sc,disc*(1.-bars*.72));
 vec2 cp=vec2(s.x*.011+t*.014,s.y*.055);float cl=fbm(cp+fbm(cp*1.7+t*.01)*1.25),cu=fbm(cp+vec2(.05,-.17));float m=smoothstep(.49,.66,cl)*smoothstep(1.05,.2,y);
 vec3 cc=mix(vec3(.30,.05,.42),vec3(1.35,.50,.44),smoothstep(-.03,.12,cl-cu)*(.35+.85*exp(-ds/120.)));k=mix(k,cc,m*.86*(1.-disc*.35));
 k=floor(k*17.+bay(p))/17.;
 vec4 q=lay(far,p-d*.7);k=mix(k,mix(q.rgb*1.1,vec3(1.1,.46,.34),.28+.25*y),q.a);
 k=mix(k,vec3(1.25,.62,.36),smoothstep(118.,152.,p.y)*step(p.y,170.)*.45*(.45+fbm(vec2(p.x*.02-t*.05,p.y*.06))));
 q=lay(mid,p-d*.4);float lit=step(.93,max(q.r,q.g))*step(.5,q.g);k=mix(k,q.rgb*mix(1.12,1.75+.3*sin(t*3.+p.x*.7),lit),q.a);
 if(p.y>151.&&p.y<200.&&q.a<.5){float e=p.y-151.;float w=ns(vec2(p.x*.07,e*1.3-t*1.1));float path=exp(-abs(p.x-sun.x-d.x*.9)/(12.+e*1.4));vec3 wa=mix(vec3(.90,.28,.40),vec3(.34,.08,.38),e/34.);wa+=vec3(1.5,.85,.40)*smoothstep(.45,.75,w)*(path*1.3+.08);k=floor(wa*17.+bay(p))/17.;}
 q=lay(fg,p-d*.1);k=mix(k,q.rgb*1.15,q.a);gl_FragColor=vec4(max(k,0.),1.);}`;
/* 2: the sun is a stained-glass clock, sinking, one second short of the hour */
const BG2=T_BG+`vec3 gem(float i){i=mod(i,12.);float v=mod(i,3.);
 if(i<3.)return v<1.?vec3(1.10,.50,.08):v<2.?vec3(1.02,.20,.07):vec3(.86,.05,.13);
 if(i<6.)return v<1.?vec3(.80,.06,.38):v<2.?vec3(.52,.07,.62):vec3(.30,.08,.70);
 if(i<9.)return v<1.?vec3(.10,.14,.80):v<2.?vec3(.05,.30,.95):vec3(.04,.52,.86);
 return v<1.?vec3(.03,.50,.42):v<2.?vec3(.08,.60,.20):vec3(.48,.72,.10);}
void main(){vec2 p=floor(vec2(vUv.x*400.,(1.-vUv.y)*225.))+.5;vec2 s=p-d*.7,v=s-sun;float r=length(v),y=clamp(s.y/160.,0.,1.);float a=atan(v.x,-v.y)/6.28318;if(a<0.)a+=1.;float w=a*12.;
 vec3 k=mix(vec3(.045,.02,.17),vec3(.16,.05,.36),smoothstep(0.,.55,y));k=mix(k,vec3(.52,.12,.50),smoothstep(.5,1.02,y));
 if(h1(floor(s))>.992)k+=vec3(.9,.85,1.)*(.4+.6*sin(t*2.+s.x*1.3))*(1.-y*.7);
 vec3 gc=mix(gem(floor(w)),gem(floor(w)+step(.5,fract(w))*2.-1.),abs(fract(w)-.5)*.6);
 float beam=.55+.45*sin(w*6.28318*1.5+1.)*sin(w*3.1+t*.25);k+=gc*exp(-max(0.,r-92.)/60.)*.62*beam;
 vec2 cp=vec2(s.x*.012+t*.012,s.y*.06);float cl=fbm(cp+fbm(cp*1.8)*1.2);k=mix(k,gc*.42+vec3(.10,.03,.16),smoothstep(.52,.72,cl)*.7*smoothstep(1.,.3,y));
 if(r<89.){float ring=r<24.?0.:r<46.?1.:r<68.?2.:3.;float n=ring<1.?6.:ring<2.?12.:ring<3.?24.:36.;float c=floor(a*n+ring*.5);float cell=h1(vec2(c,ring*7.+3.));
  vec3 g=gem(floor(w)+floor(cell*2.6)-1.);g*=.50+cell*cell*1.05;if(cell>.90)g=vec3(1.15,.82,.30);g+=vec3(1.,.62,.22)*exp(-r/22.)*1.0;g*=.86+.28*ns(v*.16+t*.10);g*=.85+.3*sin(t*.9+cell*6.283);
  float e1=abs(fract(a*n+ring*.5)-.5);float lead=step(.5-1.05/(max(r,6.)*6.283/n),e1);for(int i=0;i<3;i++){float q=i==0?24.:i==1?46.:68.;lead=max(lead,step(abs(r-q),1.));}
  k=mix(g*1.12,vec3(.05,.02,.08),lead);}
 k=floor(k*17.+bay(p))/17.;
 vec4 q=lay(mid,s);float hi=step(.95,q.r);k=mix(k,q.rgb*mix(.92,1.12,hi),q.a);
 q=lay(far,p-d*.4);float lit=step(.93,max(q.r,q.g))*step(.5,q.g);k=mix(k,q.rgb*mix(1.,1.7,lit),q.a);
 gl_FragColor=vec4(max(k,0.),1.);}`;
/* 3: night coming on, one fire, everyone round it */
const BG3=T_BG+`void main(){vec2 p=floor(vec2(vUv.x*400.,(1.-vUv.y)*225.))+.5;vec2 s=p-d*.9;float y=clamp(s.y/158.,0.,1.);
 vec3 k=mix(vec3(.02,.05,.22),vec3(.06,.14,.42),smoothstep(0.,.45,y));k=mix(k,vec3(.38,.13,.52),smoothstep(.42,.76,y));k=mix(k,vec3(1.05,.30,.42),smoothstep(.74,.95,y));k=mix(k,vec3(1.2,.62,.34),smoothstep(.92,1.04,y));
 float band=exp(-pow((s.y-28.-s.x*.12+sin(s.x*.02)*9.)/24.,2.));float mw=fbm(vec2(s.x*.022,s.y*.05)+3.);k+=mix(vec3(.10,.22,.60),vec3(.60,.22,.62),mw)*band*mw*1.25;
 float au=0.;for(int i=0;i<3;i++){float f=float(i);float c=46.+f*13.+sin(s.x*.021+t*.16+f*2.)*13.+sin(s.x*.05-t*.1+f)*5.;float h=c-s.y;au+=smoothstep(0.,9.,h)*exp(-h/20.)*(.5+.5*ns(vec2(s.x*.16+f*9.,t*.35)));}k+=vec3(.03,.95,.62)*au*.42;
 float st=h1(floor(s));if(st>.988)k+=mix(vec3(.7,.85,1.2),vec3(1.2,.9,.7),h1(floor(s)+7.))*(st>.9965?1.5:.75)*(1.-y)*(.55+.45*sin(t*2.4+s.x*2.));
 /* the sun that never finished setting. It is also a clock, one second short of the hour, and the second hand keeps trying */
 vec2 v=s-vec2(281.,111.);float sr=length(v);k+=vec3(1.,.34,.22)*exp(-max(0.,sr-46.)/30.)*.62;
 if(sr<48.){vec3 c=mix(vec3(1.32,.95,.40),vec3(1.25,.30,.26),smoothstep(-40.,44.,v.y));if(sr>45.)c=vec3(1.5,1.15,.62);float a=atan(v.x,-v.y);vec3 dk=vec3(.13,.01,.13);
  if(abs(sr-42.)<.6)c=dk;float n=a/6.28318*12.,e=abs(n-floor(n+.5))*6.28318/12.*sr;bool big=mod(floor(n+.5),3.)<.5;if(sr<40.&&sr>(big?32.:35.)&&e<(big?1.7:.9))c=dk;
  vec2 h=vec2(-.866,-.5),m=vec2(0.,-1.);float u=dot(v,h),w=abs(v.x*h.y-v.y*h.x);if(u>-6.&&u<21.&&w<(u>14.?(21.-u)*.55:1.5))c=dk;u=dot(v,m);w=abs(v.x);if(u>-7.&&u<33.&&w<(u>26.?(33.-u)*.5:1.3))c=dk;
  float f=fract(t),g=-.16+(f<.14?sin(f/.14*3.14159)*.11:0.);vec2 z2=vec2(sin(g),-cos(g));u=dot(v,z2);w=abs(v.x*z2.y-v.y*z2.x);if(u>-10.&&u<37.&&w<.75)c=vec3(1.7,.10,.16);if(sr<3.6)c=dk;if(sr<1.8)c=vec3(1.6,1.2,.6);k=c;}
 k=floor(k*17.+bay(p))/17.;
 vec4 q=lay(far,p-d*.7);float lit=step(.93,max(q.r,q.g))*step(.5,q.g);k=mix(k,q.rgb*mix(1.05,1.7,lit),q.a);
 k=mix(k,vec3(.90,.32,.50),smoothstep(126.,160.,p.y)*.34*(.4+fbm(vec2(p.x*.02-t*.04,p.y*.06))));
 q=lay(mid,p-d*.4);k=mix(k,q.rgb,q.a);
 q=lay(fg,p-d*.1);vec2 f=(p-sun)*vec2(1.,2.3);float gl=exp(-length(f)/74.)*(.92+.08*sin(t*9.)+.06*sin(t*17.));k=mix(k,q.rgb*(vec3(.42,.36,.80)+vec3(2.9,1.25,.42)*gl*1.5),q.a);
 vec2 h=(p-sun)*vec2(1.,1.);k+=vec3(1.1,.40,.12)*exp(-length(h+vec2(0.,12.))/42.)*.62*(.92+.08*sin(t*11.));
 gl_FragColor=vec4(max(k,0.),1.);}`;
const T_MAIN=COMMON+`uniform sampler2D bg,spr,glo,mir,near;uniform vec2 cam,res,sun,d;uniform float z,water,fire,kind,glow;uniform vec3 rimC,amb,mistC,rayC;
vec4 at(sampler2D s,vec2 p){if(p.x<0.||p.y<0.||p.x>=400.||p.y>=225.)return vec4(0.);return texture2D(s,vec2(p.x/400.,1.-p.y/225.));}
vec3 back(vec2 p){return texture2D(bg,clamp(vec2(p.x/400.,1.-p.y/225.),vec2(.002),vec2(.998))).rgb;}
void main(){vec2 p=cam+vec2(gl_FragCoord.x-res.x*.5,res.y*.5-gl_FragCoord.y)/z,g=floor(p)+.5;vec3 k=back(g);vec2 S=sun+d*.9;
 if(water>0.&&g.y>water){float e=g.y-water;float rp=(ns(vec2(g.x*.05,e*.8-t*1.5))-.5)*(2.+e*.16)+sin(e*1.6-t*2.2+g.x*.04)*(.5+e*.02);vec3 rf=back(floor(vec2(g.x+rp,water-1.-e*1.55))+.5);
  k=rf*(.88-e*.0045)+vec3(.015,.01,.05);float sp=ns(vec2(g.x*.10,e*1.9-t*.9));k+=rf*smoothstep(.70,.86,sp)*.9;vec4 m=at(mir,vec2(g.x+rp*.6,g.y));k=mix(k,m.rgb*.42,m.a*.72);k=mix(k,vec3(1.1,.75,.85),exp(-e/1.4)*.55);k=floor(k*18.+bay(g))/18.;}
 float mist=fbm(vec2(p.x*.013+t*.05,p.y*.05-t*.015));float mb=exp(-abs(p.y-164.)/15.);k=mix(k,mistC,mb*smoothstep(.40,.8,mist)*.42);
 vec2 sd=p-S;float an=atan(sd.y,sd.x);float ray=smoothstep(.45,.95,ns(vec2(an*9.,t*.12))*.6+ns(vec2(an*21.,-t*.2))*.5);k+=rayC*ray*exp(-length(sd)/110.)*.34;
 vec4 s=at(spr,g);if(s.a>.02){vec2 q=normalize(S-g+vec2(0.,fire*-14.));float rim=1.-at(spr,g+q*1.6).a,r2=1.-at(spr,g+q*3.3).a;float nr=fire>.5?1.5*exp(-length((g-S)*vec2(1.,.8))/70.):1.;vec3 o=s.rgb*(amb+rimC*fire*nr*.42);o+=rimC*(rim*.95+r2*.32)*(.35+s.rgb)*nr;k=mix(k,o,s.a);}
 if(fire>.5){vec2 f=g-S;float h=-f.y/46.;if(h>-.12&&h<1.25){float wv=(ns(vec2(f.x*.10,g.y*.075+t*3.4))-.5)*34.*max(h,0.)+(ns(vec2(f.x*.30+9.,g.y*.20+t*5.5))-.5)*20.*max(h,0.);float wd=17.*pow(max(0.,1.-h/1.15),.75)*(1.-.35*smoothstep(.12,-.12,h));float u=abs(f.x+wv)/max(wd,.01);
   if(u<1.){float q=(1.-u)*(1.12-h*.72);vec3 c=q>.62?vec3(2.1,1.9,1.25):q>.36?vec3(2.0,1.25,.36):q>.16?vec3(1.85,.60,.12):vec3(1.25,.17,.13);k=c;}}}
 vec4 gl=at(glo,g);k+=gl.rgb*gl.a*glow;
 vec2 np=p+d*.5;vec4 n=texture2D(near,vec2((np.x+60.)/520.,1.-(np.y+4.)/265.));k=mix(k,n.rgb*n.rgb,n.a);
 gl_FragColor=vec4(max(k,0.),1.);}`;
/* ---------- painted layers ---------- */
let seed=7;const r=()=>(seed=seed*16807%2147483647)/2147483647;
const S2=()=>new Spr(LW2,H),fin=s=>{s.g.putImageData(s.im,0,0);return s.c};
const box=(s,a,b,c,e,k)=>{for(let j=0;j<e;j++)for(let i=0;i<c;i++)s.px(a+i,b+j,k)};
const spire=(s,cx,wd,base,h,m,win,cap=2.8)=>{const t=base-h;for(let y=t;y<=base+2;y++)for(let i=-wd;i<=wd;i++)s.px(cx+i,y,m[i>wd*.4?2:i<-wd*.2?0:1]);const sh=wd*cap|0;for(let k=0;k<sh;k++){const e=Math.round(wd*k/sh);for(let i=-e;i<=e;i++)s.px(cx+i,t-sh+k,m[i>e*.35?2:0])}box(s,cx,t-sh-6,1,6,m[1]);
 for(let y=t+6;y<base-6;y+=12)for(let i=-wd+3;i<=wd-3;i+=5)if(r()>.3)for(let k=0;k<5;k++){s.px(cx+i,y+k,win);s.px(cx+i+1,y+k,win)}};
/* the Belfry: a tall open tower with its bell hanging in the arch */
function belfry(s,X,base,z,m,win,bell){const u=v=>Math.round(v*z),w=u(15),h=u(88),t=base-h;
 spire(s,X-u(30),u(7),base,u(34),m,win);spire(s,X+u(29),u(8),base,u(44),m,win);spire(s,X-u(46),u(5),base,u(20),m,win);box(s,X-u(46),base-u(16),u(92),u(17),m[0]);for(let i=-44;i<46;i+=6)if(r()>.4)box(s,X+u(i),base-u(11),2,u(5),win);
 for(let y=t;y<=base+2;y++)for(let i=-w;i<=w;i++)s.px(X+i,y,m[i>w*.45?2:i<-w*.2?0:1]);
 box(s,X-w-2,t,w*2+5,3,m[2]);box(s,X-w-2,t+u(32),w*2+5,3,m[2]);
 for(let y=0;y<u(27);y++){const a=u(9),q=y<a?Math.sqrt(a*a-(a-y)*(a-y))|0:a;for(let i=-q;i<=q;i++)s.d[(t+u(5)+y)*s.w+X+i]=hex('#ffc56a')}
 const by=t+u(12);for(let y=0;y<u(15);y++){const q=u(3)+Math.round((y/u(15))**2*u(5));for(let i=-q;i<=q;i++)s.px(X+i,by+y,bell)}box(s,X-1,by+u(15),3,3,bell);box(s,X,t+u(5),1,u(8),bell);
 const sh=u(38);for(let k=0;k<sh;k++){const e=Math.round((w+1)*k/sh);for(let i=-e;i<=e;i++)s.px(X+i,t-sh+k,m[i>e*.3?2:0])}box(s,X,t-sh-u(9),1,u(9),m[1]);box(s,X-2,t-sh-u(6),5,1,m[1]);for(const g of[-1,1])for(let k=0;k<u(13);k++){const e=k*.22|0;for(let i=-e;i<=e;i++)s.px(X+g*w+i,t-u(13)+k,m[1])}
 for(let y=t+u(40);y<base-u(20);y+=u(13))for(const i of[-u(7),0,u(7)])if(r()>.2)box(s,X+i-1,y,3,u(6),win)}
/* the Conservatory: a ribbed glass dome lit from inside */
function dome(s,X,base,z,rib,gl,win){const R0=Math.round(38*z),bh=Math.round(15*z);const fill=(cx,cy,rad,sq)=>{for(let y=-rad;y<=0;y++)for(let x=-rad;x<=rad;x++){const q=x*x+(y*y)/(sq*sq);if(q<=rad*rad){const e=q>(rad-1.6)**2,a=Math.abs(x)/Math.sqrt(Math.max(1,rad*rad-(y/sq)**2)),ln=[0,.33,.66].some(v=>Math.abs(a-v)<.9/Math.max(6,rad*Math.sqrt(1-(y/sq/rad)**2)))||((-y)%Math.max(6,rad/4|0))===0;s.px(cx+x,cy+y,e||ln?rib:gl[clamp((r()*.7+(1-(-y/rad))*2.3)|0,0,2)])}}};
 for(const g of[-1,1]){fill(X+g*Math.round(R0*1.05),base-Math.round(5*z),Math.round(17*z),1);box(s,X+g*Math.round(R0*1.05)-Math.round(17*z),base-Math.round(5*z),Math.round(34*z),Math.round(7*z),rib)}
 fill(X,base-bh,R0,1.05);for(let y=base-bh;y<=base+2;y++)for(let i=-R0;i<=R0;i++){const v=(i+R0)%7===0||y<base-bh+2;s.px(X+i,y,v?rib:gl[r()>.5?2:1])}
 const ty=base-bh-Math.round(R0*1.05);box(s,X-4,ty-6,9,7,rib);box(s,X-2,ty-5,5,4,win);for(let k=0;k<6;k++)box(s,X-(5-k),ty-6-(6-k>0?k:0),1,1,rib);box(s,X,ty-15,1,9,rib);
 for(let i=0;i<R0*1.1;i++){const x=X-R0*.8+r()*R0*1.6,y=base-r()*R0*.8;if(s.d[(y|0)*s.w+(x|0)])for(let k=0;k<4;k++)s.px(x+(r()*5-2),y+k,hex(['#1d6a4a','#ff8fb0','#2f8f55'][r()*3|0]))}}
/* a place nobody has reached yet: a theatre front, only a shape in the haze */
function theatre(s,X,base,z,m){const u=v=>Math.round(v*z);box(s,X-u(22),base-u(20),u(44),u(21),m);for(let k=0;k<u(10);k++)box(s,X-u(24)+k*2,base-u(20)-k,u(48)-k*4,1,m);box(s,X-u(9),base-u(37),u(18),u(12),m);for(let k=0;k<u(9);k++)box(s,X-u(9)+k,base-u(37)-k,Math.max(1,u(18)-k*2),1,m)}
const tuft=(s,x,y,m,n=5,h=6)=>{for(let i=0;i<n;i++){const a=(i-(n-1)/2)*.45+.25,l=h*(.6+r()*.6);for(let k=0;k<l;k++)s.px(x+i-n/2+a*k*k/l*1.4,y-k,m[k>l*.6?2:k>l*.3?1:0])}};
/* ---------- the four designs ---------- */
const spr={},hero=(id,x,y,pose,o={})=>({id,x,y,pose:typeof pose==='string'?POSE[id][pose]:{...POSE[id].idle,...pose},...o});
const ridge=x=>193-7*Math.sin((x-120)/88)-(x>300?(x-300)*.05:0)+Math.max(0,150-x)*.03;
const wait0={};
const LOOK={ode:{song:3},fathom:{bird:1},vigil:{lit:8,orb:1},maul:{charge:0}};
const D={
 1:{sun:[286,92],bg:BG1,water:0,fire:0,glow:.8,burst:'.022',rim:[1.5,.72,.34],amb:[.60,.44,.72],mist:[1.15,.45,.42],ray:[1.,.52,.22],
  art(){seed=11;const f=S2(),m=S2(),g=S2();const far=R('#8a2f6c','#a63d6d','#c85a6e');for(let x=0;x<LW2;x++){const h=12+Math.sin(x*.021)*7+Math.sin(x*.057+1)*4;for(let y=152-h|0;y<154;y++)f.px(x,y,far[0])}theatre(f,OFF+300,150,1,far[1]);for(let a=0;a<LW2;a+=14+r()*20|0){const w=3+r()*4|0;if(Math.abs(a-OFF-300)>44)spire(f,a,w,150,8+r()*20|0,far,hex('#ffb66e'))}
   belfry(m,OFF+229,154,1.08,R('#3a1048','#561a58','#8a2c62'),hex('#fff0a0'),hex('#451050'));dome(m,OFF+360,154,1.12,hex('#0d4a4a'),R('#1d9a6a','#5fdc7c','#d8ff8a'),hex('#f4ffc0'));
   for(let x=0;x<LW2;x++){const h=3+Math.sin(x*.05)*2+Math.sin(x*.13)*1.5;if(Math.abs(x-OFF-290)>26)for(let y=153-h|0;y<157;y++)m.px(x,y,hex(y<154-h+1?'#b03a68':'#4a154f'))}
   /* the hill they are standing on, and the road that brought them */
   const hl=R('#1c0a33','#35104a','#5a1a5c','#a8336a','#ff8a5a');for(let x=0;x<LW2;x++){const t=ridge(x-OFF);for(let y=t|0;y<H;y++){const e=y-t,n=Math.sin(x*.31+y*1.7)*.5+Math.sin(x*.11-y*.6)*.5;g.px(x,y,hl[e<1.2?4:e<3?3:e<10+n*4?2:e<24+n*6?1:0])}}
   for(let i=0;i<190;i++){const x=r()*LW2,t=ridge(x-OFF);tuft(g,x,t+1+r()*r()*30,r()>.3?R('#5a1a5c','#b8386c','#ffa060'):R('#35104a','#6a2060','#d0486a'),3+r()*4|0,4+r()*6)}
   for(let i=0;i<95;i++){const x=r()*LW2,y=ridge(x-OFF)+2+r()*30,c=r()>.25?R('#c4163c','#ff4058','#ffb08a'):R('#d88a20','#ffd050','#fff2b0');for(let k=0;k<5;k++)g.px(x,y-k,hex('#2a4a40'));g.ell(x,y-6,1.8,1.4,c);g.px(x,y-6,hex('#3a0a20'))}
   return[fin(f),fin(m),fin(g)]},near(c){for(let i=0;i<46;i++){const x=i*12+r()*9,h=10+r()*22;c.fillStyle='#2b0d3a';c.beginPath();c.moveTo(x-4,268);c.quadraticCurveTo(x,250-h*.5,x+7+r()*9,246-h);c.quadraticCurveTo(x+5,250-h*.4,x+4,268);c.fill()}},
  cast:[['fathom',136],['tallow',167],['bastion',194],['hex',225],['vesper',259],['ode',300],['vigil',337],['maul',374]].map(([i,x])=>hero(i,x,Math.round(ridge(x))+1,i==='vesper'?{aF:36,eF:60,w:118}:'idle')),
  over(t){q.fillStyle='#4a1040';for(let i=0;i<7;i++){const x=(290+i*13+Math.sin(i*4)*9+t*3.2)%430,y=46+Math.sin(i*2.3)*12+Math.sin(t+i),f=Math.sin(t*7+i*2)>0?1:-1;w.fillStyle='#3a0f3c';w.fillRect(x|0,y|0,2,1);w.fillRect((x|0)-2,(y|0)-f,2,1);w.fillRect((x|0)+2,(y|0)-f,2,1)}
   for(let i=0;i<34;i++){const x=(i*61.7+t*(15+i%5*5))%430-10,y=60+(i*43.3)%140+Math.sin(t*1.3+i)*9;q.globalAlpha=.85;q.fillStyle=['#ff5a78','#ffc46b','#ff9a6a'][i%3];q.fillRect(x|0,y|0,Math.sin(t*4+i)>0?2:1,1)}q.globalAlpha=1}},
 2:{sun:[302,98],bg:BG2,water:164,fire:0,glow:.75,burst:'.016',rim:[1.3,.95,.85],amb:[.74,.68,.92],mist:[.62,.24,.78],ray:[.62,.42,.85],
  art(){seed=5;const f=S2(),m=S2();const X=OFF+302,Y=98,G2=R('#7a3e1c','#e09a38','#ffe9a0');
   for(let y=-102;y<=102;y++)for(let x=-102;x<=102;x++){const d=Math.hypot(x,y);if(d>=87.5&&d<=101){const l=(x*.5-y*.8)/d;m.px(X+x,Y+y,d<89.5||d>99?hex('#2a0e22'):d>96.5?G2[l>.1?2:1]:d<91.5?G2[1]:hex(l>0?'#5a2a4a':'#42183e'))}}
   for(let i=0;i<60;i++){const a=i*Math.PI/30,big=i%5===0;for(let k=0;k<(big?6:3);k++)for(let j=big?-1:0;j<=(big?1:0);j++)m.px(X+Math.sin(a)*(97-k-1)+Math.cos(a)*j,Y-Math.cos(a)*(97-k-1)+Math.sin(a)*j,G2[2])}
   /* roman numerals on enamel plates */
   ['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'].forEach((n,i)=>{const a=i*Math.PI/6,cx=X+Math.sin(a)*78,cy=Y-Math.cos(a)*78,wd=[...n].reduce((s,c)=>s+(c==='I'?3:7),0)-1;m.ell(cx,cy,wd/2+4,7.5,R('#1c0a2a','#2a1038','#3d1a4c'));let x=Math.round(cx-wd/2);const y=Math.round(cy)-4;for(const c of n){const L=(a,b,e,g)=>m.line(a,b,e,g,hex('#ffe9a6'),1);if(c==='I'){box(m,x,y,2,9,hex('#ffe9a6'));x+=3}else if(c==='V'){L(x,y,x+3,y+8);L(x+1,y,x+3,y+8);L(x+6,y,x+3,y+8);x+=7}else{L(x,y,x+5,y+8);L(x+1,y,x+6,y+8);L(x+5,y,x,y+8);x+=7}}});
   /* the hands: one second short of the hour, for good */
   const hand=(a,l,wd,tail)=>{const sx=Math.sin(a),sy=-Math.cos(a);for(let k=-tail;k<l;k++){const u=k/l,e=k<0?2:Math.max(.6,wd*(u<.72?.55+.2*Math.sin(u*9):2.4*(1-u)/.28*.6));for(let j=-e-1;j<=e+1;j+=.5)m.px(X+sx*k-sy*j,Y+sy*k+sx*j,Math.abs(j)>e?hex('#1a0818'):G2[j*(sx+.4)>0?2:1])}};
   hand(-Math.PI/3-.01,46,4.4,12);hand(-.012,72,3.6,16);m.ell(X,Y,6,6,G2);m.ell(X,Y,2.5,2.5,R('#5a1030','#c02848','#ff7a80'));
   const cl=R('#120726','#1f0c3a','#3a1656');for(let x=0;x<LW2;x++){const h=5+Math.sin(x*.045)*3+Math.sin(x*.11+2)*2;for(let y=164-h|0;y<166;y++)f.px(x,y,cl[0])}return[fin(f),fin(m),fin(S2())]},near(){},
  cast:[['vigil',176],['bastion',215],['hex',250],['vesper',288],['ode',330],['maul',372]].map(([i,x],k)=>hero(i,x,[193,199,194,202,194,199][k],'idle')),
  over(t){/* the second hand keeps trying */const a=-.16+(t%1<.14?Math.sin((t%1)/.14*Math.PI)*.10:0)+Math.sin(t*40)*.004,sx=Math.sin(a),sy=-Math.cos(a);q.globalAlpha=1;for(let k=-18;k<82;k++){q.fillStyle=k>76?'#fff0c0':'#ff3a4a';q.fillRect(Math.round(302+DX+sx*k),Math.round(98+DY+sy*k),1,1)}
   for(let i=0;i<30;i++){const u=(t*(.05+i%4*.02)+i*.137)%1,an=i*2.4,rd=30+u*150;q.globalAlpha=(1-u)*.9;q.fillStyle=['#ff4a6a','#ffc83a','#4aff9a','#4ab8ff','#c86aff','#ff8a3a'][i%6];const s=i%4?2:3;q.fillRect(302+Math.cos(an+u)*rd|0,98+Math.sin(an+u)*rd*.8|0,s,s)}q.globalAlpha=1}},
 3:{sun:[268,186],bg:BG3,water:0,fire:1,glow:1.05,burst:'.026',rim:[1.75,.80,.30],amb:[.46,.42,.76],mist:[.72,.26,.52],ray:[.9,.34,.10],
  art(){seed=23;const f=S2(),m=S2(),g=S2();const cl=R('#2a1650','#3a1c60','#5c2670');for(let x=0;x<LW2;x++){const h=9+Math.sin(x*.03)*5+Math.sin(x*.08+1)*3;for(let y=158-h|0;y<176;y++)f.px(x,y,cl[0])}belfry(f,OFF+217,160,.8,cl,hex('#ffc860'),cl[0]);dome(f,OFF+290,160,.6,hex('#10363e'),R('#12705c','#2cb070','#a4f484'),hex('#eaffb0'));
   /* a great tree, hung with lanterns */
   const tr=R('#0c0820','#1a0f34','#3a1a48');const br=(x,y,a,l,w1,n)=>{let X=x,Y=y;for(let k=0;k<l;k++){const e=lerp(w1,w1*.6,k/l);m.ell(X,Y,e,e,tr);a+=(r()-.5)*.16;X+=Math.cos(a);Y+=Math.sin(a)}if(n>0)for(const s of[-1,1])br(X,Y,a+s*(.35+r()*.4),l*(.6+r()*.2),w1*.58,n-1)};br(OFF+394,192,-1.75,48,9,0);br(OFF+385,146,-2.35,38,6,3);br(OFF+387,140,-1.7,36,5.5,3);br(OFF+388,158,-2.75,30,4,2);
   for(let i=0;i<620;i++){const a=r()*6.283,q2=Math.sqrt(r()),x=OFF+374+Math.cos(a)*q2*54,y=48+Math.sin(a)*q2*34;m.ell(x,y,2+r()*3,1.6+r()*2,R(...[['#0e0a28','#1c1240','#3a1f5c'],['#120c30','#2a1650','#5a2868'],['#160c30','#40205c','#8a3a6a']][r()*3|0]))}
   const gd=R('#241634','#38224a','#5a3a5e','#80546a');for(let x=0;x<LW2;x++){const t=170+Math.sin(x*.03)*2;for(let y=t|0;y<H;y++){const e=y-t,n=Math.sin(x*.09+y*.8)+Math.sin(x*.23-y*1.3)*.7+h2(x>>1,y)*1.1;g.px(x,y,gd[e<1.5?3:n>1.1?2:n>-.5?1:0])}}
   for(let i=0;i<150;i++){const x=r()*LW2,y=173+r()*52;tuft(g,x,y,R('#2e2a4c','#4a4a5e','#8a8a6a'),3+r()*3|0,3+r()*5)}
   for(let i=0;i<9;i++){const a=i/9*6.283,x=OFF+268+Math.cos(a)*19,y=190+Math.sin(a)*5;g.ell(x,y,3.4,2.4,R('#3a2c44','#6a5468','#b08a7a'))}for(const[a,b]of[[-12,3],[12,2],[-7,-3],[8,-2]])g.cap(OFF+268+a,188+b,OFF+268-a*.4,183,2.4,2,R('#3a1c20','#7a3a2a','#d07a3a'));
   return[fin(f),fin(m),fin(g)]},near(c){c.fillStyle='#160c2c';for(let i=0;i<60;i++){const x=i*9+r()*8,h=6+r()*16;c.beginPath();c.moveTo(x-3,268);c.quadraticCurveTo(x,254-h*.4,x+(r()-.5)*16,250-h);c.quadraticCurveTo(x+3,254,x+4,268);c.fill()}},
  cast:[hero('hex',180,182,'idle'),hero('ode',345,180,'idle',{flip:1}),hero('vigil',317,184,'idle',{flip:1}),hero('fathom',146,192,{lF:12,lB:-14}),hero('maul',377,193,'idle',{flip:1}),hero('vesper',210,197,{lean:-6,aF:44,eF:70,aB:-30,eB:-8,lF:84,kF:14,lB:70,kB:-20,w:150,hd:8}),hero('tallow',240,201,'idle'),hero('bastion',302,202,{lean:6,aF:40,eF:84,lF:82,kF:6,lB:66,kB:4,hd:6},{flip:1})],
  over(t){const L=[[334,76,'#ffb84a'],[349,94,'#ff7a5a'],[367,82,'#ffd86a'],[386,98,'#ff9a4a']];for(const[a,b,c]of L){const s=Math.round(Math.sin(t*1.1+a)*1.5),y=b;w.fillStyle='#1a0f34';w.fillRect(a,y-26,1,26);w.fillStyle='#2a1230';w.fillRect(a-3+s,y-1,8,11);w.fillRect(a-1+s,y-3,4,2);q.fillStyle=c;q.globalAlpha=.95;q.fillRect(a-2+s,y+1,6,7);q.fillStyle='#fff4c8';q.fillRect(a+s,y+3,2,3);for(const[r1,al]of[[9,.16],[15,.08]]){q.globalAlpha=al;q.fillStyle=c;q.beginPath();q.arc(a+1+s,y+4,r1,0,7);q.fill()}}
   for(let i=0;i<54;i++){const u=(t*(.10+i%5*.025)+i*.0731)%1,x=268+Math.sin(i*7.3+u*5+t*.3)*(6+u*46)+u*(i%7-3)*6,y=170-u*172;q.globalAlpha=Math.min(1,(1-u)*1.6);q.fillStyle=u<.25?'#fff0a0':u<.6?'#ffa03a':'#ff5a3a';const s=u<.35&&i%3===0?2:1;q.fillRect(x|0,y|0,s,s)}q.globalAlpha=1}}};
const h2=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v)};
let DX=0,DY=0,cur=0;const made={};
function make(n){const c=D[n],T=THREE,o=GLX,tex=(k,f)=>{const e=new T.CanvasTexture(k);e.minFilter=e.magFilter=f;e.generateMipmaps=false;return e},N=T.NearestFilter;
 const mat=(f,u)=>new T.ShaderMaterial({fragmentShader:f,vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',uniforms:Object.fromEntries(Object.entries({t:0,...u}).map(([k,v])=>[k,{value:v}])),depthTest:false,depthWrite:false}),v3=a=>new T.Vector3(...a);
 const[f,m,g]=c.art(),nr=mk(LW2,H+40),ng=nr.getContext('2d');ng.filter='blur(1.6px)';c.near(ng);const S=new T.Vector2(...c.sun);
 return{bg:mat(c.bg,{far:tex(f,N),mid:tex(m,N),fg:tex(g,N),d:new T.Vector2(),sun:S,kind:n}),main:mat(T_MAIN,{bg:o.bg.texture,spr:o.spr,glo:o.glo,mir:o.mir,near:tex(nr,T.LinearFilter),cam:new T.Vector2(),res:new T.Vector2(),sun:S,d:new T.Vector2(),z:3,water:c.water,fire:c.fire,glow:c.glow,kind:n,rimC:v3(c.rim),amb:v3(c.amb),mistC:v3(c.mist),rayC:v3(c.ray)}),br:mat(F_BR.replace('*.05,1.)','*'+c.burst+',1.)'),{src:o.main.texture,sp:new T.Vector2()})}}
window.showTitle=n=>{cur=n;if(n<4)made[n]=made[n]||make(n)};
const old=render;
window.drawTitle=t=>{if(cur===4)return four(t);const c=D[cur],M=made[cur],o=GLX;size();lights=[];for(const g of[w,q,m2])g.clearRect(0,0,W,H);
 const wide=view.w/view.h>1.25,tc={x:wide?200+Math.sin(t*.13)*4:268,y:116+Math.sin(t*.17)*1.5},z=1.04*view.b,hw=view.w/2/z,hh=view.h/2/z,cx=clamp(tc.x,hw,W-hw),cy=clamp(tc.y,Math.min(hh,H-hh),H-hh);DX=(cx-200)*.7;DY=(cy-112)*.7;
 const cast=[...c.cast].sort((a,b)=>a.y-b.y);for(const a of cast){const s=spr[a.id]=spr[a.id]||new Spr(130,100);s.clear();HERO[a.id](s,a.pose,t+ALL.indexOf(a.id)*41,LOOK[a.id]);s.done();const X=a.x,Y=a.y,put=(g,im)=>{g.save();if(a.flip){g.translate(X*2+0,0);g.scale(-1,1)}g.drawImage(im,X-60,Y-88);g.restore()};
  m2.save();m2.translate(0,Y*2+3);m2.scale(1,-1);put(m2,s.c);m2.restore();w.globalAlpha=.45;w.fillStyle='#14061c';w.fillRect(X-11,Y,24,2);w.globalAlpha=1;put(w,s.c);put(q,s.e)}
 c.over(t);const dd=[cx-200,cy-112];o.spr.needsUpdate=o.glo.needsUpdate=o.mir.needsUpdate=true;const b=M.bg.uniforms,u=M.main.uniforms;b.t.value=t;b.d.value.set(...dd);o.pass(M.bg,o.bg);u.t.value=t;u.cam.value.set(cx,cy);u.res.value.set(o.main.width,o.main.height);u.z.value=z*view.dpr;u.d.value.set(...dd);o.pass(M.main,o.main);
 M.br.uniforms.sp.value.set((c.sun[0]-cx)*z/view.w+.5,.5-(c.sun[1]-cy)*z/view.h);M.br.uniforms.t.value=t;o.pass(M.br,o.a);post(t);x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,ov.width,ov.height)};
function post(t){const o=GLX,bl=(s,d,X,Y)=>{o.mBl.uniforms.src.value=s.texture;o.mBl.uniforms.dir.value.set(X/s.width,Y/s.height);o.pass(o.mBl,d)};bl(o.a,o.b,1,0);bl(o.b,o.a,0,1);bl(o.a,o.b,2,0);bl(o.b,o.a,0,2);bl(o.a,o.e,2,0);bl(o.e,o.c,0,1);bl(o.c,o.e,2,0);bl(o.e,o.c,0,2);o.mOut.uniforms.ca.value=.0012;o.mOut.uniforms.flash.value=0;o.mOut.uniforms.t.value=t;o.pass(o.mOut,null)}
/* 4: wherever the player has got to, drawn by the game itself. This is the Conservatory's turn */
function four(t){if(!four.on){four.on=1;setPlace(1);reset({foes:['perennial'],place:1});mode='battle';G.on=false}now=t;mode='battle';for(const[i,X]of[['hex',176],['bastion',208],['vesper',240]]){const c=G.h[i];c.x=c.hx=X;c.y=c.hy=i==='bastion'?199:194}cam.x=200;cam.y=112;cam.z=1.04;const on=pick;pick=null;old(0);pick=on}
})();
