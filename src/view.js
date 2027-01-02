/* ---------- 2D layers the renderer lights: sprites, glow, reflections ---------- */
const mk=(a=W,b=H)=>{const c=document.createElement('canvas');c.width=a;c.height=b;return c};
const world=mk(),w=world.getContext('2d'),glow=mk(),q=glow.getContext('2d'),mir=mk(),m2=mir.getContext('2d'),ov=$('ov'),x=ov.getContext('2d');
let mode='title',view={w:1280,h:720,b:3.2,dpr:1,shift:0},lights=[],dark=0;
const light=(X,Y,r,c,v=1)=>{if(lights.length<12)lights.push({X,Y,r,c,v})};
/* gothic skyline, ruined arches and blurred foreground, painted once in pixels */
const LW=520,LO=60;
function skyline(kind){const s=new Spr(LW,H);let z=kind*977+11;const r=()=>(z=z*16807%2147483647)/2147483647,rc=(a,b,c,d,k)=>{for(let j=0;j<d;j++)for(let i=0;i<c;i++)s.px(a+i,b+j,k)};
 const col=[R('#8d3557','#a6455f','#c25c66'),R('#421a3d','#582347','#7d3553')][kind],win=hex(kind?'#ffb65e':'#ffcf85');
 const spire=(cx,wd,h)=>{const t=152-h;for(let y=t;y<154;y++)for(let i=-wd;i<=wd;i++)s.px(cx+i,y,col[i>wd*.45?2:i<-wd*.2?0:1]);
  const sh=wd*(kind?3.4:2.8)|0;for(let k=0;k<sh;k++){const e=wd*(k/sh);for(let i=-Math.round(e);i<=e;i++)s.px(cx+i,t-sh+k,col[i>e*.4?2:0])}
  for(const g of[-1,1]){const a=cx+g*(wd-1);for(let k=0;k<8;k++)for(let i=-(k>>2);i<=k>>2;i++)s.px(a+i,t-8+k,col[1])}
  rc(cx,t-sh-6,1,6,col[1]);rc(cx-1,t-sh-4,3,1,col[1]);
  for(let y=t+7;y<148;y+=13)for(let i=-wd+3;i<=wd-3;i+=5)if(r()>.35){const lit=r()>.55;for(let k=0;k<6;k++)s.px(cx+i,y+k,lit?win:col[0]);for(let k=1;k<6;k++)s.px(cx+i+1,y+k,lit?win:col[0])}};
 if(kind===0){for(let a=0;a<LW;){const wd=4+r()*7|0;a+=wd;spire(a,wd,14+r()*46+(Math.abs(a-LO-190)<70?-6:10)|0);a+=wd+(r()*8|0)}for(let a=0;a<LW;a++)rc(a,152-9-(Math.sin(a*.08)*3|0),1,13,col[1])}
 else{const pier=(a,wd,h)=>{for(let y=152-h;y<154;y++)for(let i=0;i<wd;i++)s.px(a+i,y,col[i>wd*.7?2:i<wd*.35?0:1]);rc(a-3,152-h,wd+6,4,col[1]);rc(a-2,152-h+4,wd+4,2,col[0]);rc(a-3,144,wd+6,8,col[1])};
  const arch=(a,b,y,brk)=>{const c=(a+b)/2,rx=(b-a)/2;for(let i=a;i<=b;i++){const u=Math.abs(i-c)/rx,yy=y-Math.sqrt(Math.max(0,1.02-u))*rx*1.15;if(brk&&i>c+rx*brk+r()*3)continue;for(let k=0;k<9-(r()>.8?2:0);k++)s.px(i,yy+k,col[k<2?2:k>6?0:1])}};
  for(const[a,b,h,k]of[[14,86,96,0],[86,150,78,-.1],[396,452,84,0],[452,512,108,.2]]){pier(a-6,12,h);arch(a+4,b-4,152-h+8,k)}pier(144,11,44);pier(506,12,108);pier(446,12,100);
  spire(50,17,38);spire(484,19,46);
  for(const[a,l]of[[52,30],[118,46],[424,38]])for(let k=0;k<l;k++)s.px(a+(k%4>1?1:0),58+k,col[0]);
  for(let i=0;i<90;i++){const a=r()*LW|0,hh=r()*7+1|0;if(Math.abs(a-LO-200)>75)rc(a,153-hh,2+r()*6|0,hh+1,col[r()*2|0])}}
 s.g.putImageData(s.im,0,0);return s.c}
function foreground(){const c=mk(LW,H+40),g=c.getContext('2d');g.filter='blur(3px)';g.fillStyle='#120713';g.fillRect(0,0,34,300);g.fillRect(24,30,24,12);g.beginPath();g.moveTo(34,0);g.quadraticCurveTo(110,4,128,-20);g.lineTo(34,-20);g.fill();g.fillRect(LW-30,0,40,300);g.beginPath();g.moveTo(LW-30,40);g.quadraticCurveTo(LW-90,20,LW-104,-20);g.lineTo(LW,-20);g.fill();
 g.lineWidth=5;g.strokeStyle='#1a0b1b';for(const[a,b,l]of[[96,-10,92],[430,-10,70]])for(let k=0;k<l;k+=11){g.beginPath();g.ellipse(a+Math.sin(k*.05)*5,b+k,k/11&1?2:5,7,0,0,7);g.stroke()}return c}
/* ---------- the WebGL pipeline ---------- */
let GLX=null;
const COMMON=`precision highp float;varying vec2 vUv;uniform float t;
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
float bay(vec2 p){vec2 a=mod(floor(p),4.);float v=mod(a.x*2.+a.y*3.,4.)*4.+mod(floor(a.x*.5)*2.+floor(a.y*.5)*3.,4.);return (v+.5)/16.;}
`;
const F_BG=COMMON+`uniform sampler2D far,mid;uniform vec2 d;uniform float phase;uniform vec2 sun;
vec4 lay(sampler2D s,vec2 p){return texture2D(s,vec2((p.x+${LO}.)/${LW}.,1.-p.y/225.));}
void main(){vec2 p=floor(vec2(vUv.x*400.,(1.-vUv.y)*225.))+.5;vec2 s=p-d*.92;float y=clamp(s.y/152.,0.,1.);
 vec3 a=vec3(.085,.035,.13),b=vec3(.30,.085,.25),c=vec3(.72,.22,.30),e=vec3(1.,.50,.29),f=vec3(1.05,.80,.50);
 vec3 k=mix(a,b,smoothstep(0.,.32,y));k=mix(k,c,smoothstep(.25,.62,y));k=mix(k,e,smoothstep(.55,.86,y));k=mix(k,f,smoothstep(.82,1.05,y));
 k=mix(k,k*vec3(1.05,.55,.6)+vec3(.05,0.,.0),(phase-1.)*.38);
 float ds=length(s-sun);k+=vec3(1.,.52,.25)*exp(-ds/58.)*.75;
 if(s.y<70.&&h1(floor(s))>.9965)k+=vec3(.9,.8,.8)*(1.-y*2.2)*(.5+.5*sin(t*2.+s.x));
 float disc=step(ds,49.);float bars=step(6.,s.y-sun.y)*step(mod(s.y,7.),(s.y-sun.y)/9.);
 k=mix(k,mix(vec3(1.75,1.2,.72),vec3(1.9,1.55,1.05),step(ds,45.)),disc*(1.-bars*.75));
 vec2 cp=vec2(s.x*.013+t*.012,s.y*.05);float cl=fbm(cp+fbm(cp*1.7+t*.01)*1.2),cu=fbm(cp+vec2(.05,-.16));
 float m=smoothstep(.50,.72,cl)*smoothstep(1.02,.25,y);vec3 cc=mix(vec3(.20,.06,.20),vec3(1.15,.45,.36),smoothstep(-.02,.13,cl-cu)*(.35+.8*exp(-ds/110.)));k=mix(k,cc,m*.88);
 k=floor(k*15.+bay(p))/15.;
 vec4 q=lay(far,p-d*.75);float lit=step(.75,q.r)*step(q.b,.6)*step(.7,q.g);vec3 fc=mix(q.rgb*q.rgb*1.25,vec3(1.,.48,.32),.30+.35*y*y);k=mix(k,mix(fc,vec3(1.7,1.05,.5)*(.8+.2*sin(t*3.+p.x)),lit),q.a);
 k=mix(k,vec3(1.05,.52,.36),smoothstep(105.,152.,p.y)*.42*(.5+fbm(vec2(p.x*.02-t*.04,p.y*.06))));
 q=lay(mid,p-d*.4);lit=step(.9,q.r)*step(.6,q.g);k=mix(k,mix(q.rgb*q.rgb*1.15+vec3(.03,.0,.03),vec3(1.8,.95,.38)*(.75+.25*sin(t*4.+p.x*2.)),lit),q.a);
 gl_FragColor=vec4(max(k,0.),1.);}`;
const F_MAIN=COMMON+`uniform sampler2D bg,spr,glo,mir,near;uniform vec2 cam,res,sun,d;uniform float z,dark,ground;uniform vec4 L[12];uniform vec3 LC[12];
vec4 at(sampler2D s,vec2 p){if(p.x<0.||p.y<0.||p.x>=400.||p.y>=225.)return vec4(0.);return texture2D(s,vec2(p.x/400.,1.-p.y/225.));}
vec3 back(vec2 p){return texture2D(bg,clamp(vec2(p.x/400.,1.-p.y/225.),vec2(.002),vec2(.998))).rgb;}
void main(){vec2 p=cam+vec2(gl_FragCoord.x-res.x*.5,res.y*.5-gl_FragCoord.y)/z,g=floor(p)+.5;vec3 k;float hz=152.;
 vec3 pl=vec3(0.);for(int i=0;i<12;i++){float r=length((p-L[i].xy)*vec2(1.,1.15));float a=max(0.,1.-r/L[i].z);pl+=LC[i]*L[i].w*a*a;}
 if(g.y<hz)k=back(g)+pl*.16;
 else{float e=g.y-hz,pr=e/73.;float rp=(ns(vec2(g.x*.05/(.25+pr),e*.9-t*1.6))-.5)*(1.+pr*7.)+sin(e*1.7-t*2.4+g.x*.03)*(.3+pr*1.2);
  vec3 rf=back(floor(vec2(g.x+rp,hz-1.-e*1.28))+.5);float fr=mix(.92,.42,clamp(pr,0.,1.));
  vec2 st=vec2((g.x-200.)/(e+16.),46./(e+16.));vec2 sc=st*vec2(2.3,5.);sc.x+=step(1.,mod(sc.y,2.))*.5;vec2 cf=abs(fract(sc)-.5);float jn=smoothstep(.44,.5,max(cf.x,cf.y*.96));
  vec3 fl=mix(vec3(.17,.07,.17),vec3(.30,.12,.22),h1(floor(sc))*.7+fbm(st*9.)*.4)*(1.-jn*.55);
  k=fl*(1.-fr*.55)+min(rf,vec3(1.25,.95,.7))*fr*vec3(.86,.60,.66);
  vec4 m=at(mir,vec2(g.x+rp*.8,g.y));k=mix(k,m.rgb*m.rgb*.9+m.rgb*.12,m.a*.62);
  float sp=ns(vec2(g.x*.09/(.3+pr),e*2.1-t*.9));float path=exp(-abs(g.x-sun.x-d.x*.92)/(16.+e*1.1));k+=vec3(1.5,.85,.45)*smoothstep(.74,.86,sp)*(path*1.5+.05);
  k+=pl*(.55+.5*smoothstep(.5,.8,sp));k*=1.-smoothstep(60.,130.,e)*.5;
  k=mix(k,vec3(1.2,.66,.42),exp(-e/2.6)*.6);}
 float mist=fbm(vec2(p.x*.013+t*.05,p.y*.05-t*.015));float mb=exp(-abs(p.y-158.)/17.);k=mix(k,vec3(.98,.50,.42),mb*smoothstep(.38,.8,mist)*.62);
 vec2 sd=p-sun-d*.92;float an=atan(sd.y,sd.x);float ray=smoothstep(.45,.95,ns(vec2(an*9.,t*.12))*.6+ns(vec2(an*21.,-t*.2))*.5);k+=vec3(1.,.55,.32)*ray*exp(-length(sd)/95.)*.26;
 k*=1.-dark*.86;
 vec4 s=at(spr,g);if(s.a>.02){vec3 c=s.rgb;vec2 q=normalize(sun+d*.92-g);float rim=1.-at(spr,g+q*1.6).a,rm2=1.-at(spr,g+q*3.2).a;
  vec3 am=mix(vec3(.80,.62,.80),vec3(1.02,.86,.84),smoothstep(195.,120.,g.y));vec3 o=c*am+c*pl*1.7+pl*.10;o+=vec3(1.25,.66,.36)*(rim*.75+rm2*.22)*(1.-dark*.8)*(.35+c);
  o=mix(o,vec3(.95,.48,.42),mb*smoothstep(.55,.95,mist)*.30*(1.-dark));k=mix(k,o,s.a);}
 vec4 gl=at(glo,g);k+=gl.rgb*gl.a*1.55;
 if(ground>0.){float e=p.y-188.;float cx=length(vec2((p.x-262.)*.5,e*2.4));float cr=abs(ns(vec2(g.x*.16,g.y*.5))-.5);k+=vec3(2.2,.95,.25)*smoothstep(.055,.0,cr)*smoothstep(46.,10.,cx)*step(170.,p.y)*ground;}
 float bk=fbm(vec2(p.x*.01-t*.08,p.y*.03+t*.02));k=mix(k,vec3(.62,.26,.36),smoothstep(178.,235.,p.y)*smoothstep(.42,.85,bk)*.34*(1.-dark));
 vec2 np=p+d*.55;vec4 n=texture2D(near,vec2((np.x+${LO}.)/${LW}.,1.-(np.y+4.)/265.));k=mix(k,vec3(.045,.016,.05),n.a);
 gl_FragColor=vec4(max(k,0.),1.);}`;
const F_BR=COMMON+`uniform sampler2D src;uniform vec2 sp;void main(){vec3 c=max(texture2D(src,vUv).rgb-.92,0.)*1.1;vec2 st=(sp-vUv)/30.;vec2 u=vUv;vec3 r=vec3(0.);float a=1.;float j=h1(gl_FragCoord.xy);u+=st*j;for(int i=0;i<30;i++){vec2 e=step(vec2(0.),u)*step(u,vec2(1.));r+=min(max(texture2D(src,u).rgb-1.02,0.),1.4)*a*e.x*e.y;u+=st;a*=.945;}gl_FragColor=vec4(c+r*vec3(1.,.62,.4)*.05,1.);}`;
const F_BL=COMMON+`uniform sampler2D src;uniform vec2 dir;void main(){vec3 c=texture2D(src,vUv).rgb*.2270;c+=(texture2D(src,vUv+dir*1.385).rgb+texture2D(src,vUv-dir*1.385).rgb)*.3162;c+=(texture2D(src,vUv+dir*3.231).rgb+texture2D(src,vUv-dir*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}`;
const F_OUT=COMMON+`uniform sampler2D src,b1,b2;uniform float ca,flash;uniform vec2 res;void main(){vec2 v=vUv-.5;vec3 c;vec2 o=v*ca;c.r=texture2D(src,vUv+o).r;c.g=texture2D(src,vUv).g;c.b=texture2D(src,vUv-o).b;
 vec3 b=texture2D(b1,vUv).rgb*.62+texture2D(b2,vUv).rgb*.85;c+=b;vec3 hi=max(c-.72,0.);c=min(c,.72)+.28*(1.-exp(-hi/.42));
 float l=dot(c,vec3(.3,.55,.15));c=mix(vec3(l),c,1.10);c=mix(c*c*(3.-2.*c),c,.62);c*=1.-smoothstep(.32,.86,length(v*vec2(1.,.86)))*.62;c+=(h1(gl_FragCoord.xy+fract(t)*91.)-.5)*.022;gl_FragColor=vec4(mix(c,vec3(1.,.95,.88),flash),1.);}`;
/* ---------- the Conservatory's light: the same pipeline with a high white sun, green haze and a glass roof ---------- */
const F_BG2=COMMON+`uniform sampler2D far,mid;uniform vec2 d;uniform float phase;uniform vec2 sun;
vec4 lay(sampler2D s,vec2 p){return texture2D(s,vec2((p.x+${LO}.)/${LW}.,1.-p.y/225.));}
void main(){vec2 p=floor(vec2(vUv.x*400.,(1.-vUv.y)*225.))+.5;vec2 s=p-d*.92;float y=clamp(s.y/152.,0.,1.);
 vec3 k=mix(vec3(.045,.23,.21),vec3(.15,.46,.32),smoothstep(0.,.5,y));k=mix(k,vec3(.50,.76,.40),smoothstep(.4,.86,y));k=mix(k,vec3(.86,.95,.56),smoothstep(.8,1.05,y));
 float ds=length((s-sun)*vec2(1.,1.1));k+=vec3(.95,.9,.45)*exp(-ds/46.)*.95;
 vec2 cp=vec2(s.x*.012-t*.010,s.y*.05);float cl=fbm(cp+fbm(cp*1.7)*1.2);k=mix(k,vec3(.80,.97,.72),smoothstep(.52,.8,cl)*.42*smoothstep(1.,.2,y));
 float disc=step(ds,27.);k=mix(k,mix(vec3(1.7,1.55,.85),vec3(1.95,1.9,1.4),step(ds,23.5)),disc);
 for(int i=0;i<3;i++){float a=float(i)*2.1+.4;float b=abs(fract((s.x-sun.x-(s.y-sun.y)*(.55-float(i)*.55))/74.+float(i)*.31)-.5);k+=vec3(.5,.55,.25)*smoothstep(.16,.0,b)*.10*(.7+.3*sin(t*.5+a));}
 k=floor(k*15.+bay(p))/15.;
 vec4 q=lay(far,p-d*.75);k=mix(k,mix(q.rgb*q.rgb*1.5,vec3(.62,.86,.46),.30+.2*y*y),q.a*(1.-disc*.55));
 k=mix(k,vec3(.70,.90,.52),smoothstep(105.,152.,p.y)*.38*(.5+fbm(vec2(p.x*.02-t*.04,p.y*.06))));
 q=lay(mid,p-d*.4);k=mix(k,q.rgb*q.rgb*1.3+vec3(.0,.025,.02),q.a);
 k=mix(k,k*vec3(.95,.72,.62),(phase-1.)*.3);gl_FragColor=vec4(max(k,0.),1.);}`;
const F_MAIN2=[['pl+=LC[i]*L[i].w*a*a;}','pl+=LC[i]*L[i].w*a*a;}pl=min(pl*.62,vec3(.95));'],['gl.rgb*gl.a*1.55','gl.rgb*gl.a*1.25'],['vec3(.17,.07,.17),vec3(.30,.12,.22)','vec3(.05,.15,.13),vec3(.13,.27,.20)'],['min(rf,vec3(1.25,.95,.7))*fr*vec3(.86,.60,.66)','min(rf,vec3(1.,1.15,.8))*fr*vec3(.46,.72,.60)'],['vec3(1.5,.85,.45)','vec3(1.1,1.1,.6)'],['vec3(1.2,.66,.42)','vec3(.75,.95,.5)'],['vec3(.98,.50,.42)','vec3(.62,.86,.55)'],['vec3(1.,.55,.32)*ray','vec3(.9,1.,.5)*ray'],['vec3(1.25,.66,.36)','vec3(1.15,1.2,.72)'],['vec3(.80,.62,.80),vec3(1.02,.86,.84)','vec3(.66,.80,.76),vec3(1.,1.02,.9)'],['vec3(.95,.48,.42)','vec3(.55,.8,.5)'],['vec3(.62,.26,.36)','vec3(.16,.40,.28)'],['vec3(.045,.016,.05)','vec3(.006,.04,.03)']].reduce((f,[a,b])=>{if(!f.includes(a))throw Error('shader: '+a);return f.split(a).join(b)},F_MAIN),F_BR2=F_BR.replace('vec3(1.,.62,.4)*.05','vec3(.9,1.,.6)*.035');
/* each area: where its sun sits, what drifts in the air, and its pictures */
const PLACE=[{sun:[196,106],motes:['#ff8a4a','#ffd08a'],art:()=>[skyline(0),skyline(1),foreground()],f:[F_BG,F_MAIN,F_BR]},{sun:SUN,motes:['#c8e86a','#fff6b0'],art:()=>[house(0),house(1),fronds()],f:[F_BG2,F_MAIN2,F_BR2]}];
let place=0;const skins=[];
function setPlace(n){place=n;if(!GLX)return;const o=GLX;skins[n]=skins[n]||o.skin(PLACE[n]);[o.mBg,o.mMain,o.mBr]=skins[n]}
let whiteout=0;
function initGL(){if(!window.THREE)return null;const T=THREE;T.ColorManagement.enabled=false;let r;try{r=new T.WebGLRenderer({canvas:$('cv'),antialias:false,powerPreference:'high-performance'})}catch(e){return null}
 r.outputColorSpace=T.LinearSRGBColorSpace;r.autoClear=false;const hf=T.HalfFloatType,rt=(a,b,f)=>new T.WebGLRenderTarget(a,b,{type:hf,minFilter:f,magFilter:f,depthBuffer:false});
 const tex=(c,f=T.NearestFilter)=>{const e=new T.CanvasTexture(c);e.minFilter=e.magFilter=f;e.generateMipmaps=false;return e};
 const N=T.NearestFilter,Ln=T.LinearFilter,o={r,bg:rt(W,H,N),main:rt(4,4,Ln),a:rt(4,4,Ln),b:rt(4,4,Ln),c:rt(4,4,Ln),e:rt(4,4,Ln),spr:tex(world),glo:tex(glow),mir:tex(mir)};
 const cam=new T.OrthographicCamera(-1,1,1,-1,0,1),sc=new T.Scene(),quad=new T.Mesh(new T.PlaneGeometry(2,2));quad.frustumCulled=false;sc.add(quad);
 const mat=(f,u)=>new T.ShaderMaterial({fragmentShader:f,vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',uniforms:Object.fromEntries(Object.entries({t:0,...u}).map(([k,v])=>[k,{value:v}])),depthTest:false,depthWrite:false});
 const v2=()=>new T.Vector2();
 o.skin=({sun,art,f})=>{const[far,mid,near]=art(),S1=new T.Vector2(...sun);return[mat(f[0],{far:tex(far),mid:tex(mid),d:v2(),phase:1,sun:S1}),
  mat(f[1],{bg:o.bg.texture,spr:o.spr,glo:o.glo,mir:o.mir,near:tex(near,Ln),cam:v2(),res:v2(),sun:S1,d:v2(),z:3,dark:0,ground:0,L:Array.from({length:12},()=>new T.Vector4(0,0,1,0)),LC:Array.from({length:12},()=>new T.Vector3())}),mat(f[2],{src:o.main.texture,sp:v2()})]};
 [o.mBg,o.mMain,o.mBr]=skins[0]=o.skin(PLACE[0]);o.mBl=mat(F_BL,{src:null,dir:v2()});o.mOut=mat(F_OUT,{src:o.main.texture,b1:o.a.texture,b2:o.c.texture,ca:0,flash:0,res:v2()});
 o.pass=(m,to)=>{quad.material=m;r.setRenderTarget(to);r.render(sc,cam)};
 o.size=()=>{const a=Math.max(2,view.w*view.dpr|0),b=Math.max(2,view.h*view.dpr|0);r.setPixelRatio(1);r.setSize(a,b,false);o.main.setSize(a,b);const f=(e,k)=>e.setSize(Math.max(1,a/k|0),Math.max(1,b/k|0));f(o.a,4);f(o.b,4);f(o.c,10);f(o.e,10)};
 return o}
/* Tall and square-ish screens see less of the width. The line-up moves in towards the middle so nobody is cut off. */
let narrow=false;const inX=x=>narrow?205+(x-205)*.86:x;
function lineUp(){const n=innerWidth/innerHeight<1.5;if(n===narrow)return;narrow=n;const k=n?.86:1/.86;for(const c of[...IDS.map(i=>G.h[i]).filter(Boolean),...G.foes])if(!c.foe||!c.d.boss){c.hx=205+(c.hx-205)*k;c.x=205+(c.x-205)*k}}
function size(){const s=$('stage');lineUp();if(!document.body.classList.contains('title')&&innerWidth/innerHeight<=1.3)s.style.height=Math.min(innerWidth*.72,Math.max(innerHeight-490,innerHeight*.3))+'px';else s.style.height='';
 const q0=s.getBoundingClientRect(),b={width:q0.width,height:q0.height*(document.body.classList.contains('title')&&innerWidth<innerHeight?.6:1)};if(b.width<2)return;const wide=innerWidth/innerHeight>1.3;view={w:b.width,h:b.height,b:Math.max(b.width/W,b.height/H),dpr:Math.min(devicePixelRatio||1,Math.sqrt(2.2e6*(SET.quality==='high'?1.8:SET.quality==='low'?.22:qual)/(b.width*b.height)),2),shift:document.body.classList.contains('title')?0:wide?Math.min(170,b.height*.24)*.52:Math.max(0,H/2*Math.max(b.width/W,b.height/H)-b.height/2)*.8};
 ov.width=Math.round(b.width*view.dpr);ov.height=Math.round(b.height*view.dpr);if(GLX)GLX.size()}
/* effects that belong to one weapon or one foe; k runs 0 to 1 */
const dot=(x,y,a=1,b=a)=>q.fillRect(Math.round(x),Math.round(y),a,b),stroke=(p,wd=2)=>{q.lineWidth=wd;q.beginPath();p.forEach((a,i)=>i?q.lineTo(...a):q.moveTo(...a));q.stroke()};
const FXD={
 echo(f,k){for(const o of[0,.18]){const e=clamp(k*1.3-o,0,1);if(e<=0)continue;q.globalAlpha=(1-e)*(o?.6:1);q.strokeStyle=o?f.c:f.c2;const l=f.r*1.5,h=o?7:0;stroke([[f.x-l*.7+e*6,f.y+l*.45+h],[f.x+l*.7+e*6,f.y-l*.45+h]],o?2:4*(1-e)+1)}light(f.x,f.y,f.r*2,f.c,1-k)},
 bite(f,k){const c=Math.min(1,k*2.6),g=(1-c)*f.r*.8,n=5;q.globalAlpha=k>.6?(1-k)*2.5:1;for(const d of[-1,1])for(let i=0;i<n;i++){const X=f.x+(i-2)*f.r*.32,h=f.r*(.55-Math.abs(i-2)*.09);q.fillStyle=i&1?f.c:f.c2;for(let j=0;j<h;j++){const wd=Math.max(1,(1-j/h)*f.r*.26);q.fillRect(X-wd/2,f.y+d*(g+f.r*.42-j*.9),wd,1)}}light(f.x,f.y,f.r*2.2,f.c,(1-k)*1.4)},
 weight(f,k){q.globalAlpha=1-k;q.fillStyle=f.c2;const r=f.r*(.4+EZ.out(k));for(let i=0;i<8;i++){const a=i*.785+.39,s=Math.max(1,6*(1-k));dot(f.x+Math.cos(a)*r-s/2,f.y+Math.sin(a)*r*.8-s/2+k*k*14,s)}q.fillStyle=f.c;q.fillRect(f.x-r,f.y+f.r*.6,r*2,Math.max(1,4*(1-k)));light(f.x,f.y,f.r*2.4,f.c,(1-k)*1.4)},
 palm(f,k){q.globalAlpha=(1-k)*.6;q.fillStyle=f.c2;const z=f.r/28*(1+k*.5);const o=(a,b,r,s)=>{q.beginPath();q.ellipse(f.x+a*z,f.y+b*z,r*z,s*z,0,0,7);q.fill()};o(0,6,9,8);for(const[a,b]of[[-9,-6],[-3,-11],[4,-11],[10,-5]])o(a,b,2.6,6);q.globalAlpha=(1-k)*.8;o(-12,6,5,2.6);q.strokeStyle=f.c;q.lineWidth=1;q.beginPath();q.arc(f.x,f.y,f.r*(.6+EZ.out(k)*.7),0,7);q.stroke();light(f.x,f.y,f.r*2,f.c,(1-k)*.6)},
 clock(f,k){q.globalAlpha=1-k;q.strokeStyle=f.c;q.lineWidth=2;const r=f.r*(.75+.25*EZ.out(k));q.beginPath();q.arc(f.x,f.y,r,0,7);q.stroke();q.fillStyle=f.c2;for(let i=0;i<12;i++){const a=i*.5236;dot(f.x+Math.cos(a)*(r-4)-1,f.y+Math.sin(a)*(r-4)-1,i%3?1:3)}q.strokeStyle=f.c2;const a=-1.57-k*7;stroke([[f.x,f.y],[f.x+Math.cos(a)*r*.75,f.y+Math.sin(a)*r*.75]],2);stroke([[f.x,f.y],[f.x+Math.cos(a*.3-1)*r*.45,f.y+Math.sin(a*.3-1)*r*.45]],2);light(f.x,f.y,f.r*2,f.c,1-k)},
 bolt(f,k){q.globalAlpha=1-k*k;for(let n=0;n<4;n++){const z=Math.floor(k*7)+n*13,a=n*1.57+z,p=[[f.x,f.y]];for(let i=1;i<5;i++)p.push([f.x+Math.cos(a)*f.r*i*.3+Math.sin(z*7.1+i*3)*5,f.y+Math.sin(a)*f.r*i*.24+Math.cos(z*5.3+i*4)*5]);q.strokeStyle=n&1?f.c:f.c2;stroke(p,n&1?1:2)}light(f.x,f.y,f.r*2.4,f.c,(1-k)*1.5)},
 /* the crow or a hook: a crown of water, then rain */
 spray(f,k){const r=f.r*(.3+EZ.out(k)*.9);q.globalAlpha=1-k;q.strokeStyle=f.c;q.lineWidth=2;q.beginPath();q.ellipse(f.x,f.y+f.r*.3,r,r*.32,0,0,7);q.stroke();for(let i=0;i<11;i++){const a=-2.9+i*.27,l=r*(.7+(i%3)*.3),X=f.x+Math.cos(a)*l,Y=f.y+Math.sin(a)*l*1.1+k*k*34;q.fillStyle=i&1?f.c:f.c2;dot(X-1,Y-1,2,i%3?2:4)}light(f.x,f.y,f.r*2.4,f.c,(1-k)*1.3)},
 line(f,k){const n=20,a=f.h.x+16,b=f.h.y-32;q.globalAlpha=1-Math.max(0,k*4-3);for(let i=0;i<=n;i++){const u=i/n;q.fillStyle=i&1?f.c:'#59658a';dot(lerp(a,f.o.x,u)-1,lerp(b,f.o.y,u)+Math.sin(u*3.14)*8*(1-k),2)}},
 chime(f,k){for(let i=0;i<5;i++){const a=i*1.257-1.57+k*.8,r=f.r*(.35+EZ.out(k)*.85),X=f.x+Math.cos(a)*r,Y=f.y+Math.sin(a)*r*.8-k*8;q.globalAlpha=1-k;q.fillStyle=i&1?f.c:f.c2;dot(X-2,Y,4,3);dot(X+1,Y-6,1,7);dot(X+1,Y-6,4,2)}light(f.x,f.y,f.r*2,f.c,1-k)},
 pulse(f,k){q.strokeStyle=f.c2;for(let i=0;i<3;i++){const u=clamp(k*1.5-i*.22,0,1);if(u<=0)continue;q.globalAlpha=(1-u)*.9;q.strokeStyle=i&1?f.c2:f.c;q.lineWidth=2;const r=f.r*u*1.2,p=[];for(let j=0;j<=16;j++){const a=j/16*6.283;p.push([f.x+Math.cos(a)*r*(j&1?1:.72),f.y+Math.sin(a)*r*(j&1?1:.72)])}stroke(p)}light(f.x,f.y,f.r*2,f.c,1-k)},
 /* a lantern closing on its target: hoops of light turning through each other */
 cage(f,k){for(let j=0;j<3;j++){const sq=Math.abs(Math.cos(j*1.05+k*4)),r=f.r*(1.15-EZ.out(k)*.45);q.globalAlpha=1-k;q.strokeStyle=j&1?f.c2:f.c;q.lineWidth=j?1:2;q.beginPath();j&1?q.ellipse(f.x,f.y,r*Math.max(.08,sq),r,0,0,7):q.ellipse(f.x,f.y,r,r*Math.max(.08,sq),0,0,7);q.stroke()}q.fillStyle=f.c2;for(let i=0;i<8;i++){const a=i*.785+k*3;dot(f.x+Math.cos(a)*f.r-1,f.y+Math.sin(a)*f.r-1,k<.6?3:1)}light(f.x,f.y,f.r*2,f.c,(1-k)*.6)},
 claw(f,k){const g=Math.min(1,k*3),th=k<.3?1:1-(k-.3)/.7;for(let i=-1;i<2;i++)for(const[wd,c]of[[4,f.c],[1.6,f.c2]]){q.fillStyle=c;q.globalAlpha=th;for(let j=0;j<24*g;j++){const u=j/24,z=Math.sin(u*3.14)*wd*th;dot(f.x+(u-.5)*f.r*1.5+i*f.r*.28-z/2,f.y+(u-.5)*f.r*1.9-i*f.r*.2+Math.sin(u*3.14)*4,Math.max(1,z))}}light(f.x,f.y,f.r*2.2,f.c,(1-k)*1.4)},
 smoke(f,k){for(let i=0;i<9;i++){const a=i*2.4,r=f.r*(.2+k*.8)*(.5+(i%3)*.25),s=Math.round((5-i%3)*(1-k)+1);q.globalAlpha=(1-k)*.7;q.fillStyle=i&1?f.c:f.c2;dot(f.x+Math.cos(a+k)*r-s/2,f.y+Math.sin(a+k)*r*.6-k*16-s/2,s)}light(f.x,f.y,f.r*2,f.c,(1-k)*1.1)},
 flame(f,k){for(const g of[-1,1])for(let i=0;i<7;i++){const s=Math.round((6-i*.6)*(1-k))+1,X=f.x+g*(f.r*(1-k)*.9)-g*i*2,Y=f.y+f.r*.4-i*4-k*10;q.globalAlpha=1-k;q.fillStyle=i<3?f.c2:f.c;dot(X-s/2+Math.sin(i+k*12)*2,Y,s)}light(f.x,f.y,f.r*2,f.c,(1-k)*.6)},
 ember(f,k){for(let i=0;i<14;i++){const a=i*2.399,y=(k*1.4+i/14)%1;q.globalAlpha=(1-k)*(1-y);q.fillStyle=i%3?'#ffb05c':'#e6ffb8';dot(f.x+Math.cos(a)*(12-y*6),f.y-2-y*48,i%4?2:3)}light(f.x,f.y-22,56,'#ffb05c',(1-k)*1.2)},
 pillar(f,k){const wd=Math.round(18*Math.sin(Math.min(1,k*1.4)*Math.PI)**.6||0);for(let i=0;i<3;i++){q.globalAlpha=[.18,.3,.7][i]*(1-k*.6);q.fillStyle=i===2?'#fff6ea':f.c;const u=Math.max(0,wd-i*7);q.fillRect(f.x-u/2|0,f.y-88,u,90)}light(f.x,f.y-20,80,f.c,(1-k)*1.6)},
 wave(f,k){const X=lerp(f.x,f.x1,k);q.globalAlpha=(1-k*.5)*.85;q.strokeStyle=f.c;q.lineWidth=2;q.beginPath();q.ellipse(X,lerp(f.y,168,k),6+f.r*.3*k,f.r+30*k,0,1.7,4.6);q.stroke();light(X,f.y,60,f.c,.8)},
 /* the gold parry signal: a closing diamond and a ring, so it reads by shape as well as colour */
 gold(f,k){const X=Math.round(f.o.x),Y=Math.round(f.o.y);q.globalAlpha=1;for(const[r,wd]of[[44*(1-k)+7,3],[28*(1-k)+4,2]]){q.strokeStyle=wd>2?'#ffc93c':'#fff0a0';stroke([[X,Y-r],[X+r,Y],[X,Y+r],[X-r,Y],[X,Y-r],[X+r,Y]],wd)}q.fillStyle='#fff0a0';dot(X-3,Y-3,7);light(X,Y,150,'#ffc93c',1.8)}};
/* glow and grading, the last step of every picture */
function shine(flash){const o=GLX,bl=(s,d,X,Y)=>{o.mBl.uniforms.src.value=s.texture;o.mBl.uniforms.dir.value.set(X/s.width,Y/s.height);o.pass(o.mBl,d)};bl(o.a,o.b,1,0);bl(o.b,o.a,0,1);bl(o.a,o.b,2,0);bl(o.b,o.a,0,2);bl(o.a,o.e,2,0);bl(o.e,o.c,0,1);bl(o.c,o.e,2,0);bl(o.e,o.c,0,2);
 o.mOut.uniforms.ca.value=calm?0:.0012+shake*.0011;o.mOut.uniforms.flash.value=flash;o.mOut.uniforms.t.value=clockT;o.pass(o.mOut,null)}
/* ---------- draw one frame ---------- */
let eye={ox:0,oy:0,z:3},clockT=0,qual=1,slowF=0,seen=0;
const stageHeroes=()=>IDS.map(i=>{const c=G.h[i];c.gy=c.hy;return c}).sort((a,b)=>a.y-b.y);
/* what a hero's drawing needs to know about the fight */
const looks=c=>c.id==='ode'?{song:Math.ceil(G.notes/4)}:c.id==='fathom'?{bird:BIRD.on?0:1}:c.id==='vigil'?{lit:c.alive?G.sp:0,orb:c.alive?1:0,...c.vis}:c.id==='maul'?{charge:c.ch,...c.vis}:c.id==='ocellus'?{n:c.eyes,open:c.open||0,hot:c.eyes>=OCE.max?1:0}:c.id==='sagitta'?{mask:c.dusk>0?2:1,hot:c.dusk>0?1:0}:c.id==='velella'?{fill:.12+.88*c.fill}:undefined;
function render(dt=1/60){clockT+=dt;if(mode==='title'){if(GLX)TITLE(titleKind(),clockT);else{x.setTransform(view.dpr,0,0,view.dpr,0,0);x.imageSmoothingEnabled=false;x.drawImage(bg,view.w/2-W*view.b/2,view.h/2-H*view.b/2,W*view.b,H*view.b)}return}
 const T=now,hs=stageHeroes();lights=[];dark=0;shade3=0;
 for(const g of[w,q,m2])g.clearRect(0,0,W,H);
 clipDark=0;for(const c of hs){c.cl=null;if(c.clip&&runClip(c))continue;const lk=looks(c);if(c.id==='sagitta')lk.rope=ropeFor(c,c.po,c.x,c.y);c.spr.clear();HERO[c.id](c.spr,c.po,T+ALL.indexOf(c.id)*41,lk);c.spr.done(c.flash>now)}
 const bell=G.boss.d.boss&&(G.boss.hp>0||G.on||G.boss.d.fin&&!G.boss.gone);
 if(bell){const b=G.boss,fl=b.flash>now?b.d.clip?2:1:0;/* the wyrm is a lot of drawing: a new picture 30 times a second is enough, it moves and hits on time either way */b.keep=b.d.clip&&b.pic&&b.pic.n===bspr.n&&b.pic.fl===fl&&!(b.po.die>0)&&clockT-b.pic.t<.03;if(!b.keep)bspr.clear();drawBoss(bspr,now);if(!b.keep){bspr.done(fl);b.pic={n:bspr.n,t:clockT,fl}}b.keep=false;if(!b.fly){m2.save();m2.translate(0,b.d.clip?b.y*2+3:372);m2.scale(1,-1);m2.drawImage(bspr.c,0,0);m2.restore()}w.drawImage(bspr.c,0,0);q.globalAlpha=b.d.clip?CAST[b.id].glow:1;q.drawImage(bspr.e,0,0);q.globalAlpha=1;if(b.d.clip)lights3(b);else if(b.id==='perennial')light(N.x-4,150,86,'#ffe98a',.35+N.lamp*.7);else light(B.x-10,100,70+b.phase*14,'#ff7a35',(.5+b.phase*.22+B.glow*.5)*B.dim);for(const i of[0,1])if(b.id==='bell'&&B.gl[i])light(B.f[i].x,B.f[i].y,90,['','#ffffff','#ff3020','#ffc93c'][B.gl[i]],1.6)}
 const fs=G.foes.filter(f=>!f.d.boss&&(f.alive||f.po.die<1)),fighters=[...hs,...fs].sort((a,b)=>a.y-b.y);
 for(const f of fs){drawFoe(f,now);if(react.on&&!react.src.includes(f)){f.spr.g.globalCompositeOperation='source-atop';f.spr.g.fillStyle='#2a0f2688';f.spr.g.fillRect(0,0,f.spr.w,f.spr.h);f.spr.g.globalCompositeOperation='source-over'}}
 for(const c of fighters){const X=Math.round(c.x+(c.mx||0)),Y=Math.round(c.y+(c.mz||0)),g=Math.max(c.gy||Y,Y);m2.save();if(c.cl){const a=c.cl.a;if(a){m2.translate(0,(a.fl||c.hy)*2+3);m2.scale(1,-1);putClip(m2,c.spr.c,a)}}else if(c.foe){m2.translate(0,Y*2+3);m2.scale(1,-1);m2.globalAlpha=c.vis??1;m2.drawImage(c.spr.c,X-offX(c.spr),Y-offY(c.spr)-Math.round(c.my||0));m2.globalAlpha=1}else{m2.translate(0,g*2+3);m2.scale(1,-1);m2.drawImage(c.spr.c,X-atX(c),Y-atY(c))}m2.restore();
  if(c.cl&&!c.cl.a)continue;if(c.cl){const a=c.cl.a;w.globalAlpha=.4;w.fillStyle='#1c0d1b';w.fillRect(a.x-11|0,Math.round(a.fl),24,2);w.globalAlpha=1;continue}
  const r=c.foe?c.d.wide+(c.id==='ringer'?6:0):11,sy=c.foe?Y:c.gy;w.globalAlpha=.4*(c.foe?(1-c.po.die)*(c.d.clip?c.vis:1):1);w.fillStyle='#1c0d1b';w.fillRect(X-r,sy,r*2+2,2);w.fillRect(X-r*.6|0,sy+2,r*1.4|0,1);w.globalAlpha=1}
 drawBehind();{const k=hs.find(c=>c.cl),r=k&&k.cl;if(r){if(r.pre)r.pre(w);if(r.b){w.drawImage(r.b.c,0,0);q.globalAlpha=.4;q.drawImage(r.b.e,0,0);q.globalAlpha=1}for(const m of r.behind||[]){w.globalAlpha=q.globalAlpha=m.al;w.drawImage(m.s.c,0,m.dy);q.globalAlpha=m.al*.35;q.drawImage(m.s.e,0,m.dy);w.globalAlpha=q.globalAlpha=1}}}
 for(const c of fighters){const X=Math.round(c.x+(c.mx||0)),Y=Math.round(c.y+(c.mz||0)-(c.my||0));
  if(c.foe){const v3=c.d.clip?c.vis:1;w.globalAlpha=v3;w.drawImage(c.spr.c,X-offX(c.spr),Y-offY(c.spr));w.globalAlpha=1;q.globalAlpha=(react.on&&!react.src.includes(c)?.35:1)*(c.d.clip?CAST[c.id].glow*v3:1);q.drawImage(c.spr.e,X-offX(c.spr),Y-offY(c.spr));q.globalAlpha=1;if(c.d.clip)lights3(c);if(c.glint)light(c.tip.x,c.tip.y,80,['','#ffffff','#ff3020','#ffc93c'][c.glint],.4);else if(c.alive)light(X-6,Y-c.d.tall*.5,36,c.d.col,.16);
   if(react.src.includes(c)){q.fillStyle='#ff5a4a';const y=Y-c.d.tall-(c.id==='cantor'?6:12)+Math.round(Math.sin(now*8));for(let i=0;i<5;i++)q.fillRect(X-4+i,y+i,9-i*2,1)}
   continue}
  if(c.cl){if(!c.cl.noEcho)for(const e of c.cl.echo){putClip(w,e.c,e,e.al);putClip(q,e.c,e,e.al*.5)}const a=c.cl.a;if(a){putClip(w,c.spr.c,a,c.cl.vis??1);putClip(q,c.spr.e,a,c.cl.vis??1);light(a.x,a.y-30,46,DEF[c.id].col,.6)}continue}
  w.drawImage(c.spr.c,X-atX(c),Y-atY(c));q.drawImage(c.spr.e,X-atX(c),Y-atY(c));light(X+(c.id==='vesper'?16:c.id==='bastion'?14:0),Y-24,c.id==='hex'?46:34,DEF[c.id].col,c.alive?.5:0);
  if(c.shield>0){q.strokeStyle='#d9954a';q.globalAlpha=.55+.2*Math.sin(now*4);q.beginPath();q.ellipse(X,Y-24,21,29,0,0,7);q.stroke();q.globalAlpha=.1;q.fillStyle='#ffb85a';q.fill();q.globalAlpha=1}
  if((react.on&&react.tg.includes(c)&&c.alive||G.active===c&&pick)){q.fillStyle=react.on?'#ff5a4a':DEF[c.id].col;const y=Y-66+Math.round(Math.sin(now*6));for(let i=0;i<4;i++)q.fillRect(X-3+i,y+i,7-i*2,1)}}
 drawBird(now);drawOver();drawPins();drawClips();if(clipOn){{const k=hs.find(c=>c.cl),r=k&&k.cl;if(r&&r.post)r.post(w,q)}w.drawImage(CL.c,0,0);q.globalAlpha=.42;q.drawImage(CL.e,0,0);q.globalAlpha=1;clipOn=false}
 /* the rope the twins share */
 const tw=fs.filter(f=>f.id==='treble'||f.id==='tenor');if(tw.length===2&&tw.every(f=>f.alive)){const[a,b]=tw.map(f=>f.hand),L=Math.hypot(b.x-a.x,b.y-a.y),sag=Math.max(2,34-L*.22),n=L|0;for(let i=0;i<=n;i++){const k=i/n,x0=Math.round(lerp(a.x,b.x,k)),y0=Math.round(lerp(a.y,b.y,k)+Math.sin(k*Math.PI)*sag);w.fillStyle='#1c0d1b';w.fillRect(x0,y0-1,1,4);w.fillStyle=i%4<2?'#e0b67e':'#a8774e';w.fillRect(x0,y0,1,2)}}
 /* brackets round the foe you are aiming at */
 if(pick&&!sel&&G.target&&G.target.alive&&foes().length>1){const f=G.target,o=Math.round(Math.sin(now*5)),r=(f.d.wide||20)+6+o;q.fillStyle='#ffc46b';for(const g of[-1,1]){q.fillRect(f.x+g*r-(g>0?5:0),f.y+3,6,2);q.fillRect(f.x+g*r,f.y-3,2,7)}for(const n of spreadTargets(f)){q.globalAlpha=.55;q.fillRect(n.x-6,n.y+4,12,1);q.globalAlpha=1}}
 if(pick&&sel){const a=allies(G.active)[selI];if(a){const r=19+Math.round(Math.sin(now*5));q.fillStyle='#fff2d8';for(const g of[-1,1]){q.fillRect(a.x+g*r-(g>0?5:0),a.y+3,6,2);q.fillRect(a.x+g*r,a.y-3,2,7)}}}
 for(const f of fx){const k=clamp((now-f.t)/f.d,0,1);q.fillStyle=q.strokeStyle=f.c||'#fff';
  if(f.k==='dark')dark=Math.sin(k*Math.PI)**.4||0;
  else if(f.k==='ring'){q.globalAlpha=1-k;q.lineWidth=2;const r=f.r*EZ.out(k)+1;q.beginPath();q.ellipse(f.x,f.y,r,r*(f.flat?.14:1),0,0,7);q.stroke();q.globalAlpha=(1-k)*.35;q.beginPath();q.ellipse(f.x,f.y,r*.8,r*.8*(f.flat?.14:1),0,0,7);q.stroke();light(f.x,f.y,f.r*1.8,f.c,(1-k)*1.3)}
  else if(f.k==='arc'){const a=lerp(f.a0,f.a1,Math.max(0,k*1.4-.4)),e=lerp(f.a0,f.a1,EZ.out(k));for(let i=0;i<4;i++){q.globalAlpha=(1-k)*(1-i*.22);q.lineWidth=i?2:4*(1-k)+1;q.beginPath();q.arc(f.x,f.y,Math.max(1,f.r-i*4),Math.min(a,e),Math.max(a,e));q.stroke()}light(f.x,f.y,90,f.c,(1-k)*1.4)}
  else if(f.k==='beam'){const h=Math.max(1,Math.round(7*(1-k)));q.fillRect(f.x,f.y-h/2|0,f.x1-f.x,h);light(f.x1,f.y,90,f.c,(1-k)*1.5)}
  else if(f.k==='orb'){const X=Math.round(f.o.x),Y=Math.round(f.o.y+(f.oy||0));q.fillRect(X-4,Y-2,8,4);q.fillRect(X-2,Y-4,4,8);q.fillStyle='#fff6ea';q.fillRect(X-2,Y-2,4,4);light(X,Y,80,f.c,1.5);if(!paused)parts.push({x:X,y:Y,vx:rnd(20,-60),vy:rnd(20,-20),l:.35,c:f.c,s:1})}
  else if(FXD[f.k])FXD[f.k](f,k);
  else if(f.k==='star'){const r=Math.round(30*Math.sin(k*Math.PI)),X=Math.round(f.o.x),Y=Math.round(f.o.y);q.fillRect(X-r,Y-1,r*2,2);q.fillRect(X-1,Y-r,2,r*2);const e=r>>1;for(let i=-e;i<=e;i++){q.fillRect(X+i,Y+i,1,1);q.fillRect(X+i,Y-i,1,1)}light(X,Y,f.s?70:110,f.c,(f.s?.75:1.8)*Math.sin(k*Math.PI))}q.globalAlpha=1}
 gloom=lerp(gloom,react.on?.5:0,.14);dark=Math.max(dark,gloom,clipDark,shade3);
 for(const p of parts){q.globalAlpha=Math.min(1,p.l*3);q.fillStyle=p.c;q.fillRect(p.x|0,p.y|0,p.s,p.s)}
 for(let i=0;i<46;i++){const a=(i*53.7+T*(7+i%5*3))%W,b=(i*37.3-T*(4+i%4*2.5)%230+Math.sin(T*.8+i)*7+460)%230;q.globalAlpha=(.4+.5*Math.sin(T*3+i))*.8;if(q.globalAlpha>0){q.fillStyle=PLACE[place].motes[i%3?0:1];q.fillRect(W-a|0,b|0,i%7?1:2,1)}}q.globalAlpha=1;
 const tc=cam,z=tc.z*view.b,hw=view.w/2/z,hh=view.h/2/z,sh=shake&&!calm?shake/3:0,cx=clamp(tc.x,hw,W-hw)+rnd(sh,-sh),cy=clamp(tc.y,Math.min(hh,H-hh),H-hh)+view.shift/z+rnd(sh,-sh);
 if(GLX){const o=GLX,D=[cx-200,cy-112];o.spr.needsUpdate=o.glo.needsUpdate=o.mir.needsUpdate=true;const u=o.mMain.uniforms,bu=o.mBg.uniforms;bu.t.value=clockT;bu.d.value.set(...D);bu.phase.value=lerp(bu.phase.value,G.boss.d.boss?G.boss.phase:1+(encounter.mood||0),.03);o.pass(o.mBg,o.bg);
  u.t.value=clockT;u.cam.value.set(cx,cy);u.res.value.set(o.main.width,o.main.height);u.z.value=z*view.dpr;u.d.value.set(...D);u.dark.value=dark;u.ground.value=lerp(u.ground.value,foes().some(f=>f.ground>0)||fx.some(f=>f.k==='crack')?1:0,.1);
  for(let i=0;i<12;i++){const l=lights[i];if(l){u.L.value[i].set(l.X,l.Y,l.r,l.v);const n=parseInt(l.c.slice(1),16);u.LC.value[i].set((n>>16)/255,(n>>8&255)/255,(n&255)/255)}else u.L.value[i].set(0,0,1,0)}
  o.pass(o.mMain,o.main);const zz=z,sx=(PLACE[place].sun[0]+D[0]*.92-cx)*zz/view.w+.5,sy=.5-(PLACE[place].sun[1]+D[1]*.92-cy)*zz/view.h;o.mBr.uniforms.sp.value.set(sx,sy);o.pass(o.mBr,o.a);
  shine(whiteout*(SET.soft?.25:1))}
 x.setTransform(view.dpr,0,0,view.dpr,0,0);x.clearRect(0,0,view.w,view.h);const ox=view.w/2-cx*z,oy=view.h/2-cy*z;eye={ox,oy,z};
 if(!GLX){x.imageSmoothingEnabled=false;for(const c of[place>1?terminusPic():place?gardenPic():bg,world])x.drawImage(c,ox,oy,W*z,H*z);x.globalCompositeOperation='lighter';x.drawImage(glow,ox,oy,W*z,H*z);x.globalCompositeOperation='source-over'}
 x.textAlign='center';x.lineJoin='round';const f=clamp(view.b/3,.62,1.5)*SET.text;for(const p of pops){const k=(now-p.t)/p.d,s=k<.12?1.6-k*5:1,num=typeof p.s==='number'||/^\d/.test(p.s);x.font=`400 ${Math.round(p.z*s*f*(num?1.5:1.25))}px "Jersey 20",sans-serif`;x.globalAlpha=k>.7?Math.max(0,(1-k)/.3):1;const a=clamp(ox+p.x*z,60,view.w-60),b=clamp(oy+(p.y-EZ.out(k)*16)*z,40,view.h-20);x.lineWidth=7*f;x.strokeStyle='#170a18';x.strokeText(p.s,a,b);x.fillStyle=p.c;x.fillText(p.s,a,b)}x.globalAlpha=1;drawSignal(ox,oy,z)}
/* ---------- interface ---------- */
const WORDS=['','I','II','III'];
function build(){$('party').innerHTML=IDS.map((i,k)=>`<div class="card" id="c-${i}" style="--c:${DEF[i].col};--f:url(${FACE[i]})"><div class="pf"></div><img class="ce" src="${icon('s:el-'+DEF[i].el)}" alt="${EL[DEF[i].el].n}" title="${EL[DEF[i].el].n}"><button class="ult" id="u-${i}" aria-label="${AB[i].ult.n}" title="${AB[i].ult.n}"><span>${k+1}</span></button><div class="hp"><h3>${DEF[i].name}</h3><span id="hp-${i}"></span></div><span class="bar"><s id="eb-${i}"></s><b id="hb-${i}"></b><u id="sb-${i}"></u></span><small id="bf-${i}"></small></div>`).join('');for(const i of IDS)$('u-'+i).onclick=()=>ult(i);buildFoes()}
/* one plate over each foe's head; the button under it is the foe itself */
function buildFoes(){const solo=G.boss.d.boss;$('boss').hidden=!solo;if(solo)$('bn').innerHTML=`<img src="${icon('s:el-'+G.boss.d.el)}" alt="${EL[G.boss.d.el].n}">${G.boss.name}`;$('stage').classList.toggle('many',!solo);$('foes').innerHTML=solo?'':G.foes.map((f,k)=>`<button class="foe" id="f-${k}" aria-label="Target ${f.name} ${f.tag}"><span class="nm"><img src="${icon('s:el-'+f.d.el)}" alt="${EL[f.d.el].n}"><b>${f.name}</b>${f.tag?' <i>'+f.tag+'</i>':''}</span><span class="bar"><em id="fe-${k}"></em><b id="fh-${k}"></b></span><span class="bar cad"><b id="fc-${k}"></b><u id="fx-${k}" class="xt"></u></span><span class="sts" id="fs-${k}"></span></button>`).join('');G.foes.forEach((f,k)=>{const e=$('f-'+k);if(e)e.onclick=()=>aim(f)})}
function foeStates(f){return[f.falter&&['falter'],f.charge&&['charge'],f.song&&['song'],guarded(f)&&['guard'],f.mark&&['seam',f.mark],f.wet>0&&['wet',f.wet],f.slow&&['slow',f.slow],f.dull>0&&['dull',f.dull],f.torn>0&&['torn',f.torn],f.ground&&['ground',f.ground],f.solo&&['solo'],f.pin>0&&['pin',f.pin],f.web&&RULE.arms&&['web'],f.chill&&['chill'],f.d.veil&&!f.falter&&f.veil!==0&&['veil'],f.bared>0&&['bared'],f.rage&&['rage',f.rage],f.fire>1&&['fire','+'+(f.fire-1)*12+'%'],f.hour&&['hour',f.hour],f.posed&&['posed'],f.id==='vivarium'&&!f.bare&&!f.falter&&['shell']].filter(Boolean)}
/* which other foes the active hero's basic would also hit */
const spreadTargets=f=>{const c=G.active;return!c?[]:c.id==='bastion'?beside(foes(),f):c.id==='maul'&&c.ch>1||c.stance?foes().filter(o=>o!==f):[]};
const setHTML=(id,h)=>{const e=$(id);if(e&&e._h!==h){e._h=h;e.innerHTML=h}};
function ult(i){const c=G.h[i];if(!G.on||paused||hold||!c.alive||c.e<DEF[i].maxE||!coach.ok('ult'))return;if(pick){sel=false;pick({k:'ult',c:i})}else if(!ultQ.includes(c)){ultQ.push(c);say(AB[i].ult.n+' queued',.8);drawOrder()}}
let sel=false,uim='';const allies=c=>alive().filter(a=>a!==c||c.id==='tallow'||c.id==='velella');
const healOf=a=>healing(a,EMBER.skill,mend(G.h.tallow,'skill'));const tideHeal=a=>Math.min(stat(a,'hp')-a.hp,cupHeal(G.h.velella));let selI=0;const moveSel=d=>{const n=allies(G.active).length;selI=(selI+d+n)%n;ui()};
function act(k,t){if(!pick||paused||!coach.ok(k))return;const c=G.active;if(k==='skill'){if(!canSpend())return void snd('ui-no',{g:-3});if(c.id==='maul'&&c.ch>2)return say('Fully charged',.8);if(NEEDS(c)&&!t){if(!allies(c).length)return say('No ally to help');const o=allies(c),best1=v=>o.reduce((m,a,i)=>v(a)>v(o[m])?i:m,0);selI=c.id==='tallow'?best1(healOf):c.id==='velella'?best1(a=>tideHeal(a)>=1?1e6+tideHeal(a)/stat(a,'hp'):['Attacker'].includes(ROLE[a.id][0])*stat(a,'atk')):c.id==='vigil'?best1(a=>['Attacker'].includes(ROLE[a.id][0])*stat(a,'atk')):Math.max(0,o.findIndex(a=>!a.pulled));sel=true;return ui()}}sel=false;pick({k,t})}
function ui(){const b=$('btns'),c=G.active;if(G.drill)setHTML('sp',drillBar());else $('sp')._h='',$('sp').innerHTML=`<span>Skill points${G.sp<0?' owed':''}</span>`+Array.from({length:Math.max(spMax(),G.sp)},(_,i)=>`<i class="${i<G.sp?'f':i<-G.sp?'o':''}"></i>`).join('');
 const undo=!!pick&&c&&!c.foe&&c.paid+c.gave>0;
 const m=react.on?'react':pick&&c&&!c.foe?(sel?'sel'+selI:'act')+c.id+G.sp:'idle';
 if(m!==uim||m.startsWith('act')){uim=m;b.style.setProperty('--c',c&&!c.foe?DEF[c.id].col:'#ffc46b');b.classList.toggle('undo',m.startsWith('act')&&undo);b.classList.toggle('three',m.startsWith('sel')&&allies(c).length>2||m.startsWith('act')&&undo);
  if(m==='react'){b.innerHTML=`<button class="big"><b>Parry</b><kbd>${keyName('parry')}</kbd></button><button class="big"><b>Dodge</b><kbd>${keyName('dodge')}</kbd></button>`;b.children[0].onpointerdown=()=>press('parry');b.children[1].onpointerdown=()=>press('dodge')}
  else if(m.startsWith('sel')){const o=allies(c);b.innerHTML=o.map((a,i)=>`<button data-m="${i}" class="${i===selI?'at':''}" style="--c:${DEF[a.id].col}"><b>${DEF[a.id].name}${i===selI?`<kbd>${keyName(byPad?'confirm':'skill')}</kbd>`:''}</b>${c.id==='tallow'?(healOf(a)>=1?'Heals '+n0(healOf(a)):stat(a,'hp')-a.hp<1?'Already at full HP':'No Ember. Parry or dodge first.'):c.id==='velella'?`${tideHeal(a)>=1?'Heals '+n0(tideHeal(a))+'. ':''}Hits drain ${n0(VEL.cad*100)}% more Cadence.`:c.id==='vigil'?`Skills hit ${LATE.dmg}% harder.`:a.pulled?'Already pulled forward. Gets the boost only.':'Acts next, boosted.'}</button>`).join('');o.forEach((a,i)=>b.children[i].onclick=()=>act('skill',a))}
  else if(m.startsWith('act')){const a=AB[c.id],dk=k=>duskHave().some(x=>DUSK[x][0]===c.id&&DUSK[x][1]===k)?`<img class="dk" src="${icon('d:'+duskHave().find(x=>DUSK[x][0]===c.id&&DUSK[x][1]===k))}" alt="Duskmark">`:'',full=c.id==='maul'&&c.ch>2,fal=k=>breaks(c,k).length?'<i class="brk">Falter</i>':'';b.innerHTML=`<button data-m="basic"><b>${a.basic.n}${dk('basic')}<kbd>${keyName('basic')}</kbd>${fal('basic')}</b>${a.basic.d(c)}${c.ch?'':' +1 point.'}</button><button data-m="skill" ${!canSpend()||full?'disabled':''}><b>${a.skill.n}${dk('skill')}<kbd>${keyName('skill')}</kbd>${fal('skill')}</b>${c.id==='maul'&&c.ch?full?'Fully charged.':`Charge again: ${n0(rendAll(c.ch+1)*100)}% ATK${c.ch<2?', and it reaches everyone':''}.`:a.skill.d(c)}</button>`+(undo?`<button data-m="undo"><b>Undo<kbd>${keyName('back')}</kbd></b>+${c.paid+c.gave} point${c.paid+c.gave>1?'s':''}</button>`:'');for(const e of b.children)e.onclick=()=>e.dataset.m==='undo'?undoCharge():act(e.dataset.m)}
  else b.innerHTML=''}
 drawOrder()}
const undoCharge=()=>{if(pick&&!paused&&G.active&&G.active.paid+G.active.gave>0)pick({k:'undo'})};
/* the turn order. Pointing at a move, or choosing who it helps, shows the order it would lead to: faces slide to their new places,
   arrows mark whoever moves, and an enemy the move is sure to defeat is crossed out. Each face keeps its own element, so it can slide */
const seats=new Map;let orderWas='';
function drawOrder(){const box=$('order');if(!G.on||G.drill){if(seats.size||box.firstChild){box.textContent='';seats.clear();orderWas=''}return}
 const c=G.active,mine=!!pick&&c&&!c.foe,act1=!mine?null:hint||(sel?{k:'skill',t:allies(c)[selI]}:null),a=forecast(8),b=act1?forecast(8,act1):a,seat=(l,u)=>{const i=l.filter(x=>!x.ult).findIndex(x=>x.u===u);return i<0?9:i},L=[...b],shown=new Map,rest=a.filter(x=>!(b.gone||[]).includes(x.u));
 for(const f of b.gone||[]){const i=a.findIndex(x=>x.u===f);if(i>=0)L.splice(Math.min(i,L.length),0,{u:f,gone:true})}
 const l=L.slice(0,8).map(({u,ult,gone})=>{const id=u.foe?'f'+u.slot:u.id,n=shown.get(u)||0,d=act1&&!ult&&!gone&&!n?seat(rest,u)-seat(b,u):0;if(!ult)shown.set(u,n+1);
  return{k:ult?'ult-'+id:id+'-'+n,cls:ult?'ul':gone?'gone':(d>0?'mu1':d<0?'md1':'')+(u.foe&&u.falter?' fal':''),t:u.foe?u.name+' '+u.tag:DEF[u.id].name+(ult?"'s ultimate":''),c:u.foe?'#ff5a4a':DEF[u.id].col,f:faceOf(u),b:ult?'Ult':gone?'':d?d>0?'\u25B2':'\u25BC':u.foe&&u.tag?u.tag:''}}),is=JSON.stringify(l.map(x=>[x.k,x.cls,x.b,x.t]));
 if(is===orderWas)return;orderWas=is;const glide=!calm&&auto,was=new Map;if(glide)for(const[k,e]of seats)was.set(k,[e.offsetLeft,e.offsetTop]);
 const live1=new Set(l.map(x=>x.k));for(const[k,e]of seats)if(!live1.has(k)){e.remove();seats.delete(k)}
 l.forEach((x,i)=>{let e=seats.get(x.k);if(!e){e=document.createElement('i');e.append(document.createElement('b'));seats.set(x.k,e)}if(box.children[i]!==e)box.insertBefore(e,box.children[i]||null);e.className=x.cls;e.title=x.t;e.style.setProperty('--c',x.c);e.style.setProperty('--f',`url(${x.f})`);e.firstChild.textContent=x.b;e.firstChild.hidden=!x.b});
 if(glide)for(const[k,e]of seats){const o=was.get(k);if(!o){e.animate([{opacity:0},{opacity:1}],220);continue}const dx=o[0]-e.offsetLeft,dy=o[1]-e.offsetTop;if(dx||dy)e.animate([{transform:`translate(${dx}px,${dy}px)`,zIndex:1},{transform:'none',zIndex:1}],{duration:320,easing:'cubic-bezier(.2,.8,.3,1)'})}}
const point1At=e=>{if(e.pointerType==='touch')return;const b=e.target.closest&&e.target.closest('button'),m=b&&b.dataset.m,c=G.active;let h=null;if(pick&&c&&!c.foe&&b&&!b.disabled){if(b.classList.contains('ult'))h={k:'ult',c:G.h[b.id.slice(2)]};else if(m!==undefined)h=sel?{k:'skill',t:allies(c)[+m]}:m==='undo'||c.id==='maul'&&m==='skill'||m==='skill'&&NEEDS(c)?null:{k:m}}if(JSON.stringify([h&&h.k,h&&h.t&&h.t.id,h&&h.c&&h.c.id])!==JSON.stringify([hint&&hint.k,hint&&hint.t&&hint.t.id,hint&&hint.c&&hint.c.id])){hint=h;drawOrder()}};
for(const i of['btns','party']){$(i).addEventListener('pointerover',point1At);$(i).addEventListener('pointerleave',()=>{if(hint){hint=null;drawOrder()}})}
/* how the hero whose turn it is matches up with a foe */
const edge=f=>!pick||!G.active||G.active.foe||!RULE.el?'':['',' str',' wk'].at(versus(DEF[G.active.id].el,f.d.el));
/* what Harrow's arrow took on top of a hit, still to be seen for a moment */
function extra(e,f){const u=now-(f.moreT??-9);if(u>.8||!(f.more>0)){if(e.style.opacity!=='0')e.style.opacity='0';return}e.style.opacity=String(Math.min(1,(.8-u)*3));e.style.left=f.cad/f.maxCad*100+'%';e.style.width=Math.min(f.more,f.maxCad-f.cad)/f.maxCad*100+'%'}
/* everything one attack did to all enemies together */
function showTally(){const t=G.tally,e=$('tally'),u=t?now-(t.t??-99):99,on=G.on&&t&&t.n>=1&&u<2.4;e.classList.toggle('on',!!on);if(on){const s=n0(t.n)+(t.h>1?`<i>${t.h} hits</i>`:'<i>1 hit</i>');setHTML('tally',s)}}
function live(){showTally();const b=G.boss;$('boss').className=edge(b);
 if(b.d.boss){$('bh').style.width=$('bg2').style.width=b.hp/b.max*100+'%';$('bc').style.width=(b.falter?0:b.cad/b.maxCad*100)+'%';extra($('bx'),b);setHTML('bs',foeStates(b).map(a=>stat1(...a)).join('')+(G.drill?'':b.falter?' Faltered':' Cadence '+n0(b.cad)))}
 else G.foes.forEach((f,k)=>{const e=$('f-'+k);if(!e)return;e.hidden=!f.alive||!G.on;const wpx=clamp(46*eye.z,narrow?52:66,190),px=clamp(eye.ox+f.x*eye.z-wpx/2,3,Math.max(3,view.w-wpx-3)),py=Math.max(narrow?46:4,eye.oy+(f.y-f.d.tall-20)*eye.z);e.style.width=wpx+'px';e.style.height=(f.d.tall+22)*eye.z+'px';e.style.translate=`${px}px ${py}px`;e.className='foe'+(pick&&G.target===f?' on':'')+(react.on&&!react.src.includes(f)?' dim':'')+edge(f);$('fh-'+k).style.width=$('fe-'+k).style.width=f.hp/f.max*100+'%';$('fc-'+k).style.width=(f.falter?0:f.cad/f.maxCad*100)+'%';extra($('fx-'+k),f);setHTML('fs-'+k,foeStates(f).map(a=>stat1(...a)).join(''))});
 const sb=$('btns');if(sb.dataset.sig!==(sig?''+sig.type:''))sb.dataset.sig=sig?sig.type:'';
 $('streak').textContent=G.streak>1?'Parry streak '+G.streak:'';betLine();
 if(now>sayT&&$('say').textContent)$('say').textContent='';
 for(const i of IDS){const c=G.h[i],mx=stat(c,'hp'),r=c.e>=DEF[i].maxE&&c.alive,u=$('u-'+i);if(!u)continue;$('hp-'+i).textContent=n0(c.hp)+'/'+n0(mx);$('hb-'+i).style.width=`calc(${c.hp/mx*100}% - 4px)`;$('eb-'+i).style.width=G.h.tallow||arm('ember')?`calc(${Math.min(100,(c.hp+c.ember)/mx*100)}% - 4px)`:0;$('sb-'+i).style.width=Math.min(100,c.shield/mx*100)+'%';u.style.setProperty('--p',c.e/DEF[i].maxE*100+'%');u.className='ult'+(r?' rdy':'');u.disabled=!r||!G.on;$('c-'+i).className='card'+(G.active===c?' on':'')+(c.alive?'':' dead');
  setHTML('bf-'+i,[...c.buffs.map(b=>stat1(b.n,b.t)),c.shield>0?stat1('shield',n0(c.shield)):'',c.heat?stat1('heat','+'+c.heat*12+'%'):'',c.lit?stat1('letter','+15%'):'',c.glow?stat1('glow','+25%'):'',c.plus?stat1('plus'):'',c.dug?stat1('dug','-'+c.dug*8+'%'):'',c.sly?stat1('sly'):'',i==='bastion'&&G.slab?stat1('slab'):'',i==='vigil'&&G.heavy?stat1('heavy'):'',G.hush&&wears(c,'evensong')?stat1('hush'):'',i==='ocellus'&&c.stance?stat1('stance',n0(oceRel(c)*100)+'%'):'',i==='ocellus'&&G.on?stat1('eyes',c.eyes+'/'+OCE.max):'',c.dusk>0?stat1('violet',c.dusk):'',c.petal?stat1('petal','+'+c.petal*6+'%'):'',c.flow?stat1('flow','+'+c.flow*25+'%'):'',i==='ode'&&G.on?stat1('notes',G.notes+'/'+songMax()):'',c.ch?stat1('charged',c.ch):'',i==='vigil'&&G.on&&(G.perf||G.keen)?stat1('lamp',Math.min(2,G.perf)?'+'+Math.min(2,G.perf):''):'',c.spring?stat1('spring','+'+c.spring*15+'%'):'',i==='tallow'&&G.flame?stat1('flame','+'+n0(G.flame*20)+'%'):'',c.ember>=1&&(G.h.tallow||arm('ember'))?stat1('ember',n0(c.ember)):'',...(RUN&&!practice?RUN.boosts.map(b=>stat1(b)):[])].filter(Boolean).join(''))}}
/* ---------- character window: everyone in practice, your roster during a run ---------- */
let who='vesper',tab='Story';const pspr=new Spr(130,100);
function win(){const list=practice?ALL:roster();if(practice&&tab==='Refrains')tab='Story';if(!list.includes(who))who=list[0];const inFight=G.on,c=inFight&&G.h[who]||{...mkHero(who),buffs:[]},d=DEF[who];$('dlg').style.setProperty('--c',d.col);$('dn').textContent=d.name;
 $('dc').innerHTML=list.map(i=>`<button style="--c:${DEF[i].col}" aria-pressed="${i===who}" data-i="${i}">${DEF[i].name}</button>`).join('')+'<button id="dx">Close</button>';$('dt').innerHTML=['Story','Stats','Abilities','Weapon',...(practice?[]:['Refrains'])].map(t=>`<button aria-pressed="${t===tab}" data-t="${t}">${t}</button>`).join('');
 const swap=IDS.includes(who)||inFight?'':!practice&&isAway(who)?`<p>${d.name} is away and misses ${RUN.away.n>1?RUN.away.n+' more fights':'the next fight'}.</p>`:`<p>${d.name} is ${practice?'not in the practice team':'on the bench'}. Swap in for:</p><div class="row">${(practice?IDS:RUN.team).map(i=>`<button style="--c:${DEF[i].col}" data-out="${i}">${DEF[i].name}</button>`).join('')}</div>`;
 const owned=k=>practice||owns(RUN.own,who,k),rk=k=>practice?0:RUN.rank[who+k]||0;
 $('db').innerHTML=swap+(tab==='Story'?`<h3>${CARD[who][0]}</h3><p class="lore">${CARD[who][1]}</p><p>${elTag(d.el)} \u00b7 ${ROLE[who][0]} \u00b7 ${d.weap}<br>${ROLE[who][1]}</p>`+`<h3>Look</h3><div class="row looks"><button data-look="0" aria-pressed="${!worn(who)}">Their own</button><button data-look="1" aria-pressed="${worn(who)}" ${hasSkin(who)?'':'disabled'}>${hasSkin(who)?SKN[who]:'A skin, out of a Mirror'}</button></div>`:tab==='Stats'?`<div class="elw">${wheel(d.el)}<p>${d.name} is ${elTag(d.el)}. Strong against ${elTag(RING[(RING.indexOf(d.el)+1)%6])}: 25% more damage and 50% more Cadence drained. Weak against ${elTag(RING[(RING.indexOf(d.el)+5)%6])}: 20% less damage. It never changes damage taken.</p></div><dl>`+Object.keys(LAB).map(k=>`<div><dt>${LAB[k]}</dt><dd>${n0(stat(c,k))}${PCT.includes(k)?'%':''}</dd></div>`).join('')+'</dl>':tab==='Abilities'?[['basic','Basic, gains 1 skill point'],['skill','Skill, costs 1 skill point'],['ult',`Ultimate, costs ${d.maxE} energy`],['pas','Passive']].map(([k,l])=>`<h3>${AB[who][k].n}</h3><p><small>${l}</small><br>${AB[who][k].d(c)}</p>${duskHave().filter(x=>DUSK[x][0]===who&&DUSK[x][1]===k).map(x=>`<p class="dmark"><img class="ico" src="${icon('d:'+x)}" alt=""><span><b>Duskmark.</b> ${DUSK[x][2]}</span></p>`).join('')}`).join('')+'<p><small>Numbers use current stats, before enemy DEF.</small></p>':tab==='Refrains'?`<p>Every free upgrade belongs to a Refrain, and level II counts as two. Enough of one kind adds more. Pairs do not count.</p>${refRows()||'<p>None yet.</p>'}`:`<p>${d.weap}${inFight?'. Weapons are locked during a fight.':'. Pick one.'}</p>`+d.W.map((v,k)=>`<button class="wp" data-w="${k}" aria-pressed="${gear[who]===k}" ${inFight||!owned(k)?'disabled':''}><img class="ico${owned(k)?'':' lock'}" src="${icon('w:'+who+':'+k)}" alt=""><span><b class="h3">${v.n}${rk(k)?' +'+rk(k):''}${gear[who]===k?' · equipped':''}</b><small>${v.general?`For ${DEF[who].name} and ${DEF[DEF[who].mate].name}`:'Signature weapon'}</small><br>${owned(k)?'':`<small>${k===SIG[who]?DEED[who][0]+' Or find it in a weapon chest.':'Not found yet. Look in weapon chests.'}</small><br>`}${Object.keys(v.b).map(s=>{const q=n0(weaponStat(who,k,s));return(q>0?'+':'')+q+(PCT.includes(s)?'% ':' ')+LAB[s]}).join(', ')}<br>${v.t}</span></button>`).join(''))}
$('dlg').onclick=e=>{const t=e.target.closest('button');if(!t)return;if(t.id==='dx')return $('dlg').close();if(t.dataset.i)who=t.dataset.i;if(t.dataset.t)tab=t.dataset.t;if(t.dataset.look)wearSkin(who,+t.dataset.look);
 if(t.dataset.w&&!G.on){const k=+t.dataset.w;if(practice){gear[who]=k;if(G.h[who])G.h[who].hp=stat(G.h[who],'hp');store.set('gear',gear)}else equip(who,k)}
 if(t.dataset.out&&!G.on){const o=t.dataset.out;if(practice){IDS=IDS.map(i=>i===o?who:i);store.set('team',IDS);reset()}else enlist(who,o)}syncPractice();keep($('dlg'),win)};
for(const d of['dlg','help'])$(d).addEventListener('close',()=>{paused=false;if(mode==='camp')paintCamp()});
function openWin(){if(react.on){say('Finish defending first',.8);return}if(G.on&&G.active&&!G.active.foe)who=G.active.id;win();paused=true;$('dlg').showModal()}
