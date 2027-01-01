/* Drawing kit for the concept areas. Injected into the built page, not part of the game.
   Smooth outlines, five-tone shading lit from the left (where the light of each place is), patterns as functions of the pixel */
/* pose of the one being drawn: lean in degrees (to the left), sq squash */
const QP={lean:0,sq:0},QV=(o,k,d=0)=>o&&o.q&&o.q[k]!==undefined?o.q[k]:d;
const A3=(()=>{const TAU=Math.PI*2,S=Math.sin,C0=Math.cos,BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],bayer=(x,y)=>BY[(y&3)*4+(x&3)]/16;
const ramp=(...a)=>a.map(hex),glow=(...a)=>{const r=a.map(hex);for(const c of r)EM.add(c);return r};
const sm=(P,closed=1,n=7)=>{const o=[],L=P.length,g=i=>closed?P[(i+L)%L]:P[clamp(i,0,L-1)];for(let i=0;i<(closed?L:L-1);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;o.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t2+(3*b[q]-a[q]-3*c[q]+d[q])*t3)))}}if(!closed)o.push(P[L-1]);return o};
/* fill a polygon. m: tones dark to light, or a function(x,y,fx,fy) that gives a colour. o.b brighter or darker, o.di how much dither */
const fill=(s,P,m,o={})=>{let a=1e9,b=-1e9;for(const q of P){a=Math.min(a,q[1]);b=Math.max(b,q[1])}const fn=typeof m==='function',n=m.length,di=o.di??.55;
 for(let y=Math.ceil(a);y<=b;y++){const xs=[];for(let i=0;i<P.length;i++){const u=P[i],v=P[(i+1)%P.length];if((u[1]<=y)!==(v[1]<=y))xs.push(u[0]+(y-u[1])/(v[1]-u[1])*(v[0]-u[0]))}xs.sort((i,j)=>i-j);
  for(let i=0;i+1<xs.length;i+=2){const l=Math.round(xs[i]),r=Math.round(xs[i+1]);for(let x=l;x<=r;x++){const fx=(x-l)/(r-l||1),fy=(y-a)/(b-a||1);if(fn){const c=m(x,y,fx,fy);if(c)s.px(x,y,c);continue}
   const v=(o.v?o.v(fx,fy,x,y):1-fx*.72-fy*.42)+(o.b||0);s.px(x,y,m[clamp(Math.floor(v*n+(bayer(x,y)-.5)*di),0,n-1)])}}}};
const blob=(s,P,m,o)=>fill(s,sm(P),m,o);
/* a tube along points, r(k) its radius. Light falls from the upper left */
const along=(P,st=.45)=>{const o=[];let d=0,T=0;for(let i=1;i<P.length;i++)T+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1e-6,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;for(let q=0;q<l;q+=st)o.push([a[0]+(b[0]-a[0])*q/l,a[1]+(b[1]-a[1])*q/l,nx,ny,(d+q)/T,d+q]);d+=l}return o};
const tube=(s,P,r,m,o={})=>{const R0=typeof r==='function'?r:k=>lerp(r[0],r[1],k),n=m.length,pat=o.pat;for(const[x,y,nx,ny,k,d]of along(P)){const w=R0(k);for(let a=-w;a<=w;a+=.5){const u=w?a/w:0,lit=-(nx*.72+ny*.7)*u,c=pat&&pat(k,u,d);const v=.5+lit*.52+(o.b||0);const X=x+nx*a,Y=y+ny*a;s.px(X,Y,c||m[clamp(Math.floor(v*n+(bayer(X|0,Y|0)-.5)*.5),0,n-1)])}}const e=P[P.length-1],w=R0(1);if(w>1.2&&!o.flat)s.ell(e[0],e[1],w,w,[m[0],m[n>>1],m[n-1]])};
const line=(s,P,c,w=1)=>{for(let i=1;i<P.length;i++)s.line(...P[i-1],...P[i],c,w)};
/* one feather or petal: lit half, dark half, rib. a: 0 down, 90 right, 180 up */
const feather=(s,p,a,l,w,m,tip,bend=0)=>{a+=QP.lean;const C=[];for(let i=0;i<=8;i++){const k=i/8;C.push(pt(pt(p,a,l*k),a+90,bend*k*k))}const L=[],Q=[];for(let i=0;i<=8;i++){const k=i/8,z=w*Math.sin(Math.min(1,k*1.25+.12)*Math.PI*.62)*(k>.8?(1-k)/.2*.75+.25*(1-(k-.8)/.2):1),d=a;L.push(pt(C[i],d+90,z));Q.push(pt(C[i],d-90,z))}
 fill(s,[...C,...Q.reverse()],[m[1]]);fill(s,[...C,...L.reverse()],[m[2]]);line(s,C.slice(0,8),m[m.length-1]);if(tip){const e=C[8],f=C[5];fill(s,[L[3]||f,pt(C[6],a+90,w*.6),e,pt(C[6],a-90,w*.6)],[tip])}};
const orb=(s,p,r,m,rim)=>{if(rim){s.ell(...p,r+1.7,r+1.7,rim)}for(let i=0;i<m.length;i++){const q=r*(1-i/m.length*.95);s.ell(p[0]-i*.25,p[1]-i*.25,q,q,[m[i],m[i],m[i]])}};
const tassel=(s,p,l,m,g,sw=0)=>{s.ell(p[0],p[1],1.5,1.5,g);for(let i=-1;i<=1;i++)line(s,[[p[0]+i*.6,p[1]+1],[p[0]+i*1.3+sw*.5,p[1]+l*.55],[p[0]+i*1.6+sw,p[1]+l]],m[1+i])};
const rim=(s,P,c,w=1)=>line(s,[...P,P[0]],c,w);
const mirror=(P,x)=>P.map(([a,b])=>[2*x-a,b]);
return{S,C0,ramp,glow,sm,fill,blob,tube,line,feather,orb,tassel,rim,along,bayer,mirror}})();
