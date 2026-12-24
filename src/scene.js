/* ---------- backdrop ---------- */
const bg=document.createElement('canvas');bg.width=W;bg.height=H;
{const s=new Spr(W,H),cs=R('#432046','#712c55','#a63f5e','#d9635f','#f0935f','#f8bd7c'),bay=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
 const sky=(x,y,v)=>cs[clamp(Math.floor(v*5+(bay[(y&3)*4+(x&3)]/16)),0,5)];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=y<150?(y/150)**1.25:.86-(y-150)/75*.8;s.px(x,y,sky(x,y,v+Math.sin(x*.021+y*.12)*.05))}
 for(let y=-50;y<50;y++)for(let x=-50;x<50;x++)if(x*x+y*y<2400&&118+y<150&&!(y>6&&y%7<(y/11)))s.px(196+x,104+y,hex(x*x+y*y<2080?'#ffe7b4':'#fbcf93'));
 let q=7;const r=()=>(q=q*16807%2147483647)/2147483647;const sil=(x,w,h,c)=>{for(let y=150-h;y<151;y++)for(let i=0;i<w;i++)s.px(x+i,y,c)};
 const far=hex('#a4435e'),mid=hex('#6f2a4e');
 for(let x=-6;x<W;){const w=6+r()*14|0,h=8+r()*34|0;sil(x,w,h,far);if(r()>.6)for(let k=0;k<10;k++)sil(x+w/2-(10-k)/3|0,(10-k)*.7|0,h+k,far);x+=w+(r()*7|0)}
 for(const[x,h]of[[8,92],[52,70],[352,84],[384,104]]){sil(x,11,h,mid);sil(x-3,17,5,mid);for(let k=0;k<5;k++)sil(x-3+k*4,2,h+4,mid);s.poly([[x+9,150-h],[x+34,150-h+3],[x+30,150-h+8],[x+9,150-h+20]],[mid,mid,mid])}
 for(let i=0;i<150;i++){const y=152+r()*72|0,x=r()*W|0,l=(3+r()*20)*(y-140)/60|0,c=hex(Math.abs(x-196)<40+(y-150)*.4&&r()>.3?'#ffdca6':r()>.5?'#c9576a':'#51254a');for(let k=0;k<l;k++)s.px(x+k,y,c)}
 s.g.putImageData(s.im,0,0);bg.getContext('2d').drawImage(s.c,0,0)}
