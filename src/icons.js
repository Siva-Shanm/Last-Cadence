/* ---------- item sprites: everything the player can buy, find or be hit by ---------- */
const IS=44,BLK=[INK,INK,INK],WOOD=R('#3a1d22','#6b3a30','#a8643f'),PARCH=R('#a5835f','#dcc08d','#fbeec5'),CLOTH=R('#5a1030','#a32a57','#ef5c86'),TEALC=R('#1c5a5c','#2a8580','#5fd0bb'),GLASS=R('#6f86a0','#a9c4d6','#eef8ff'),LEAF=R('#3f5a26','#6d8f3a','#a5d65a');
/* each icon is drawn on a 44x44 sprite; (22,22) is the middle */
const ITEM={
 heal(s){s.ell(22,40,14,2,WOOD);for(const x of[13,31])s.cap(x,34,x+(x<22?-2:2),39,1.8,1.4,C.iron);s.ell(22,28,14,11,C.iron);s.ell(22,19,13,4,C.iron);s.ell(22,19,11,2.8,C.hot);s.ell(19,18.6,2.2,1.2,LEAF);s.ell(26,19.4,2,1.2,C.wax);s.line(9,20,6,24,C.brass[1],2);s.line(35,20,38,24,C.brass[1],2);s.cap(28,18,35,6,1.4,1.2,WOOD);for(const[x,o]of[[15,0],[21,2],[26,1]])for(let i=0;i<9;i++)s.px(x+Math.sin(i*.9+o)*1.8,13-i,C.wax[i<4?2:1])},
 tonic(s){s.ell(22,29,11,11,GLASS);s.ell(22,30,9.4,9.2,C.rose);s.cap(22,18,22,12,3.6,3.2,GLASS);s.cap(19,11,25,11,1.8,1.8,GLASS);s.cap(22,9,22,6,2.8,2.4,WOOD);s.ell(18,26,2,3,[WHITE,WHITE,WHITE]);for(const[x,y]of[[24,31],[21,35],[27,27]])s.ell(x,y,1.3,1.3,C.hot);s.line(17,15,27,15,C.brass[1],2)},
 broth(s){s.poly([[6,22],[38,22],[34,34],[28,39],[16,39],[10,34]],C.iron);s.ell(22,22,16,4.6,C.iron);s.ell(22,22,13.6,3.2,C.brass);s.ell(17,21.6,3.6,2,C.china);s.ell(27,22.4,3,1.8,C.china);for(const[x,y]of[[12,29],[31,30],[22,34]])s.ell(x,y,2,1.3,C.ash);for(const[x,o]of[[14,0],[22,2],[30,1]])for(let i=0;i<9;i++)s.px(x+Math.sin(i*.9+o)*1.8,15-i,C.wax[i<4?2:1])},
 draught(s){s.poly([[18,14],[26,14],[29,22],[29,39],[15,39],[15,22]],GLASS);s.poly([[17,24],[27,24],[27,37],[17,37]],C.teal);s.cap(22,14,22,9,2.6,2.4,GLASS);s.cap(22,7,22,5,2.4,2,WOOD);s.line(18,17,18,34,WHITE);for(const g of[-1,1])for(let i=0;i<3;i++)s.cap(22+g*8,24+i*4,22+g*(18-i*3),17+i*5,2,1,C.wax);s.line(15,30,29,30,C.brass[1])},
 ink(s){s.poly([[10,24],[34,24],[37,39],[7,39]],GLASS);s.poly([[12,29],[32,29],[34,37],[10,37]],GOLD);s.cap(16,22,28,22,3,3,C.brass);s.cap(23,22,34,5,1,1,C.wax);s.poly([[27,17],[31,4],[39,2],[37,11],[31,18]],C.wax);s.line(26,19,37,4,C.pale[0]);s.line(12,27,10,36,WHITE)},
 coin(s){s.ell(22,22,15,15,C.brass);s.ell(22,22,12,12,R('#a85a24','#f0a83f','#ffe29a'));/* a sun half gone behind the horizon */for(let i=0;i<5;i++){const a=Math.PI+(i+.5)*Math.PI/5;s.cap(22+Math.cos(a)*7,25+Math.sin(a)*7,22+Math.cos(a)*10,25+Math.sin(a)*10,1.2,.8,C.brass)}s.poly([[16,25],[17,21],[20,19],[24,19],[27,21],[28,25]],C.brass);s.line(12,26,32,26,C.brass[0],2);s.line(15,30,29,30,C.brass[0])},
 whet(s){s.poly([[6,30],[30,18],[39,24],[15,37]],C.ash);s.poly([[15,37],[39,24],[39,30],[15,42]],C.steel);s.poly([[6,30],[15,37],[15,42],[6,35]],C.steel);s.poly([[10,22],[33,6],[37,8],[14,26]],C.steel);s.line(12,23,35,7,WHITE);s.cap(5,27,10,23,2.4,2,WOOD);for(const[x,y]of[[30,14],[34,12],[33,17],[38,15],[28,11]])s.px(x,y,C.hot[2])},
 rivet(s){s.poly([[8,9],[36,7],[38,34],[23,40],[7,35]],C.iron);s.poly([[11,12],[33,10],[34,31],[23,36],[11,32]],C.steel);for(const[x,y]of[[13,14],[31,13],[13,30],[31,29],[22,34]])s.ell(x,y,2.4,2.4,C.brass);s.line(13,22,32,21,C.iron[1],2)},
 oak(s){s.ell(16,17,8,8,WOOD);s.ell(28,17,8,8,WOOD);s.poly([[8,19],[36,19],[31,29],[22,39],[13,29]],WOOD);for(let i=0;i<3;i++){s.line(15+i*2,20+i*4,29-i*2,20+i*4,WOOD[0])}s.ell(22,25,3,3.6,WOOD);s.ell(22,25,1.2,1.6,BLK);s.cap(22,12,25,4,1.4,1,LEAF);s.poly([[25,8],[34,2],[38,6],[31,11]],LEAF);s.line(26,8,36,5,LEAF[0])},
 boots(s){for(const[x,y]of[[2,-4],[-6,2]]){s.poly([[20+x,8+y],[31+x,8+y],[30+x,26+y],[39+x,30+y],[40+x,35+y],[18+x,35+y]],WOOD);s.cap(19+x,9+y,32+x,9+y,2.4,2.4,C.wax);s.line(18+x,36+y,40+x,36+y,C.iron[2],2);for(let i=0;i<3;i++)s.line(24+x,16+i*4+y,29+x,17+i*4+y,C.brass[2])}for(let i=0;i<3;i++)s.line(2+i,18+i*6,9+i,18+i*6,C.wax[1])},
 eye(s){s.ell(22,24,14,14,C.china);s.ell(18,25,7,7,C.teal);s.ell(17,25,3.4,3.8,BLK);s.ell(15,22,1.6,1.6,[WHITE,WHITE,WHITE]);for(const l of[[34,18,28,21],[35,27,29,27],[30,35,26,31]])s.line(...l,C.rose[1]);s.cap(12,39,32,39,2.4,2.4,C.brass)},
 thread(s){s.cap(12,10,32,10,3,3,WOOD);s.cap(12,35,32,35,3,3,WOOD);s.poly([[14,12],[30,12],[30,33],[14,33]],CLOTH);for(let y=14;y<33;y+=3)s.line(14,y,30,y+1,CLOTH[2]);s.line(30,30,39,38,CLOTH[2]);s.line(5,38,38,4,C.steel[2],2);s.px(37,5,INK)},
 peg(s){s.ell(22,10,9,6.5,C.brass);s.ell(22,10,4.6,3,BLK);s.cap(22,16,22,36,3.4,2,C.brass);for(let y=20;y<33;y+=3)s.line(19,y,25,y+1,C.brass[0]);for(let i=0;i<5;i++)s.ell(22,24+i*2,5,1,C.steel);s.line(26,28,40,20,C.steel[2]);s.line(26,30,40,24,C.steel[1])},
 metro(s){s.poly([[17,5],[27,5],[35,38],[9,38]],WOOD);s.poly([[19,9],[25,9],[29,30],[15,30]],C.wax);for(let y=13;y<29;y+=4)s.line(19,y,25,y,WOOD[1]);s.line(22,31,31,9,C.iron[1],2);s.poly([[26,14],[32,16],[30,21],[25,19]],C.brass);s.cap(8,39,36,39,1.8,1.8,C.brass)},
 shell(s){s.cap(6,37,36,37,3,2.4,C.wax);s.cap(6,36,4,28,2.4,1.8,C.wax);s.px(3,25,INK);s.ell(23,23,14,14,C.brass);let q=[23,23];for(let a=0;a<17;a++){const r=1+a*.75,n=[23+Math.cos(a*.8)*r,23+Math.sin(a*.8)*r];s.line(...q,...n,C.brass[0],2);q=n}},
 jar(s){s.poly([[11,14],[33,14],[35,20],[35,39],[9,39],[9,20]],GLASS);s.poly([[12,18],[32,18],[32,37],[12,37]],R('#1d2a52','#2f3f78','#4f64a8'));s.cap(12,11,32,11,3,3,C.iron);s.line(25,17,18,26,C.volt[2],2);s.line(18,26,26,27,C.volt[2],2);s.line(26,27,19,37,C.volt[1],2);s.line(12,20,12,35,WHITE)},
 key(s){s.ell(13,13,8.5,8.5,C.brass);s.ell(13,13,4,4,BLK);s.cap(19,19,36,36,2.4,2.2,C.brass);s.cap(33,33,38,28,2,1.8,C.brass);s.cap(28,28,32,24,2,1.6,C.brass);s.cap(8,20,4,34,1.2,1.2,C.rose);s.cap(4,34,8,40,1.4,.8,C.rose)},
 shot(s){s.ell(11,30,9,9,C.iron);s.ell(33,14,9,9,C.iron);s.ell(14,27,2,2,C.ash);s.ell(36,11,2,2,C.ash);for(let i=0;i<5;i++){const k=(i+.5)/5;i%2?s.ell(lerp(17,27,k),lerp(24,20,k)+4*Math.sin(k*3),2.4,1.6,C.brass):s.ell(lerp(17,27,k),lerp(24,20,k)+4*Math.sin(k*3),1.6,2.4,C.brass)}for(const[x,y]of[[24,34],[28,31],[20,9],[17,13]])s.px(x,y,C.hot[2])},
 rest(s){s.poly([[5,24],[39,24],[40,38],[4,38]],C.moss);s.line(4,33,40,33,C.moss[0]);s.ell(9,23,7,7,C.moss);s.ell(9,23,4.6,4.6,C.moss.map((_,i)=>C.moss[2-i]));s.ell(9,23,2,2,C.moss);for(const x of[20,32])s.line(x,22,x,38,C.rope[1],2);s.ell(31,18,9,4.6,C.wax);s.line(25,18,36,17,C.wax[0]);s.ell(20,8,4,4,C.wax);s.ell(22,7,3.6,3.6,[0,0,0])},
 purse(s){s.ell(22,28,14,12,CLOTH);s.poly([[15,17],[29,17],[32,24],[12,24]],CLOTH);s.poly([[13,8],[18,12],[22,7],[26,12],[31,8],[29,16],[15,16]],CLOTH);s.cap(15,17,29,17,1.8,1.8,C.brass);s.ell(22,29,5.4,5.4,C.brass);s.ell(22,29,3,3,R('#a85a24','#f0a83f','#ffe29a'));for(const[x,y]of[[36,37],[8,38]])s.ell(x,y,3.4,2.6,C.brass)},
 band(s){s.ell(22,21,14,12,C.blade);s.ell(22,21,8,6,[0,0,0]);s.poly([[15,30],[21,32],[17,42],[13,39],[9,41]],C.blade);s.poly([[29,30],[23,32],[27,42],[31,39],[35,41]],C.blade);s.poly([[17,27],[27,27],[27,36],[17,36]],C.brass);s.poly([[20,30],[24,30],[24,33],[20,33]],BLK);s.line(9,16,14,11,C.blade[2]);s.line(31,12,35,18,C.blade[2])},
 cloak(s){s.poly([[17,8],[27,8],[33,20],[40,35],[33,33],[29,39],[23,34],[16,40],[13,34],[4,37],[12,20]],TEALC);s.line(20,14,15,35,TEALC[0]);s.line(25,14,27,35,TEALC[0]);s.ell(22,10,7,5,TEALC);s.ell(22,11,4,3,BLK);s.ell(22,17,2.4,2.4,C.brass);for(let i=0;i<3;i++)s.line(1,14+i*5,7-i,14+i*5,C.wax[1])},
 chest(s,o){s.poly([[5,22],[39,22],[38,39],[6,39]],WOOD);for(const y of[28,34])s.line(6,y,38,y,WOOD[0]);if(o>.05){s.ell(22,22,16,1+o*3.4,[C.hot[1],GOLD[1],GOLD[2]]);if(o>.6){s.cap(14,21,10,10,1.4,1,C.steel);s.cap(20,21,22,7,1.6,1,BL.concat(BL[1]));s.cap(27,21,33,11,1.2,2.4,C.brass)}}
  for(const x of[8,34])s.poly([[x,22],[x+4,22],[x+4,39],[x,39]],C.iron);const ly=22-o*8,lh=13-o*6;if(o<.5)s.poly([[4,ly],[40,ly],[37,ly-lh+3],[31,ly-lh],[13,ly-lh],[7,ly-lh+3]],WOOD),s.line(5,ly-1,39,ly-1,C.brass[1],2);else{s.poly([[5,12],[39,12],[37,4],[31,2],[13,2],[7,4]],WOOD);s.line(6,11,38,11,C.brass[1],2)}
  if(o<.3){s.poly([[19,20],[25,20],[27,28],[17,28]],C.brass);s.ell(22,25,1.4,2,BLK)}else s.ell(22,29,2.6,2.6,C.brass)}};
const mkIcon=(fn,sz=IS)=>{const s=new Spr(sz,sz);fn(s);s.done();return s.c.toDataURL()};
const ICO={},icon=id=>ICO[id]||(ICO[id]=makeIcon(id));
function makeIcon(id){if(id.startsWith('p:'))return pairIcon(id.slice(2));if(ITEM[id])return mkIcon(s=>ITEM[id](s,0));
 if(id.startsWith('w:')){const[,h,k]=id.split(':'),a={vesper:[34,[8,27],135],hex:[28,[7,21],135],tallow:[27,[13,3],0],fathom:[36,[6,24],105],ode:k==='0'?[58,[22,34],140]:[34,[9,24],128],maul:[38,[7,29],130],vigil:[36,[18,18],0]}[h];return h==='bastion'?mkIcon(s=>WEAP.bastion[k](s,[10,31],[21,19],137,.6),40):mkIcon(s=>WEAP[h][k](s,a[1],a[2],1.1),a[0])}
 if(id.startsWith('m:'))return mkIcon(s=>MARK[id.slice(2)](s));
 if(id.startsWith('s:'))return statusIcon(id.slice(2));return''}
/* ---------- level markers ---------- */
const smallBell=(s,x,y,k,m)=>{const q=(u,v)=>[x+u*k,y+v*k];s.ell(...q(0,-12),2.6*k,2.6*k,C.iron);s.poly([q(-4,-10),q(4,-10),q(7,-5),q(8,4),q(12,9),q(-12,9),q(-8,4),q(-7,-5)],m);s.line(...q(-12,9),...q(12,9),m[0],2);s.line(...q(-7,-3),...q(7,-3),m[0]);s.ell(...q(0,12),2.8*k,2.8*k,C.brass)};
const MARK={normal(s){for(const g of[-1,1]){s.cap(22-g*11,35,22+g*11,8,2.4,1,C.steel);s.line(22-g*10,34,22+g*10,9,WHITE);s.line(22-g*11,27,22-g*4,32,C.brass[2],3);s.cap(22-g*11,35,22-g*13,39,2,2,WOOD)}},
 elite(s){for(const g of[-1,1]){s.cap(22+g*9,14,22+g*17,8,3,2,C.china);s.cap(22+g*17,8,22+g*18,2,2,.8,C.china)}s.poly([[9,13],[35,13],[36,24],[29,36],[22,41],[15,36],[8,24]],C.ember);s.line(22,16,22,38,C.ember[0]);for(const g of[-1,1])s.poly([[22+g*3,24],[22+g*11,19],[22+g*11,24],[22+g*5,27]],C.hot);s.line(17,33,27,33,C.ember[0],2)},
 boss(s){for(const g of[-1,1]){for(let i=0;i<4;i++)s.ell(22+g*(13+i*1.6),18+i*4,i%2?1.4:2,i%2?2:1.4,C.iron);s.ell(22+g*17,35,5,4.4,C.bell.slice(1,4))}smallBell(s,22,24,1.5,C.bell.slice(1,4));s.ell(20,22,6.5,4,BLK);s.ell(19,22,2.6,2.6,C.hot);let q=[25,8];for(const p of[[28,14],[25,19],[29,25],[26,31],[30,36]]){s.line(...q,...p,C.hot[2]);q=p}}};
/* ---------- status icons, 11x11, drawn pixel by pixel ---------- */
const SPAL={'#':'#1c0d1b',w:'#fff6ea',g:'#ffc46b',o:'#dd8b33',r:'#ff4a3b',d:'#a32a57',p:'#f0668c',t:'#5fd0bb',T:'#2a8580',b:'#8fb8ff',s:'#7f8b9e',S:'#4c4152',l:'#a5d65a',e:'#ff9a45',u:'#c79bea',U:'#7d58a8'};
const SDEF={
 'el-flame':['Flame','.....r.....','....rr.....','....rer..r.','..r.reer.r.','..rrreeerr.','.rreeggeer.','.reeggggee.','.reggwwgge.','.reggwwgge.','..reggggr..','...rrrrr...'],
 'el-iron':['Iron','...........','..sssssss..','.swwwwwwws.','.swsssssSs.','.swsSSssSs.','.swsSwssSs.','.swssssSSs.','.swsssSSSs.','..sSSSSSs..','...sssss...','...........'],
 'el-storm':['Storm','......bbb..','.....bwb...','....bwb....','...bwb.....','..bwwbbbb..','..bbbwwb...','....bwb....','...bwb.....','...bb......','..bb.......','..b........'],
 'el-tide':['Tide','...........','....www....','..wwttttw..','.wttTTttt..','.wtT...tt..','wtt....w...','wtT.....w..','wtTT..wwtw.','wttTTttttt.','.ttttttTT..','...........'],
 'el-echo':['Echo','.........p.','.....p....p','..p...p...p','...p..p....','w...p.p...p','ww..p.p...p','w...p.p...p','...p..p....','..p...p...p','.....p....p','.........p.'],
 'el-shade':['Shade','...uuuuu...','..uUUUUUu..','.uUUwUUUUu.','.uUwUUUUUu.','.uUwUUU....','.uUwUU.....','.uUwUUU....','.uUUwUUUUu.','.uUUUwUUUu.','..uUUUUUu..','...uuuuu...'],
 slow:['Slowed: 15% less speed','...ttttt...','..tTTTTTt..','..twTTTwt..','...twTwt...','....twt....','....tTt....','...tTwTt...','..tTTwTTt..','..twwwwwt..','..ttttttt..','...........'],
 seam:['Seam: the next hits deal extra damage','........pp.','.......pwp.','..w...pwp..','...w.pwp...','....pwp.w..','..w.wp.....','...pwp.w...','..pwp...w..','.pwp.......','.pp........','...........'],
 song:['Hymn: its next attack has one more hit','....ggggg..','....gwwwg..','....g...g..','....g...g..','....g...g..','..ggg.ggg..','.gwgg.gwgg.','.gggg.gggg.','..gg...gg..','...........','...........'],
 guard:['Guarded: takes 25% less damage','.sssssssss.','.swwwwwwws.','.swsswsssS.','.swsswsssS.','.swwwwwwwS.','..swswsSS..','..swswsSS..','...swsSS...','....sSS....','.....s.....','...........'],
 rage:['Enraged: hits harder every turn','.....r.....','..r..rr..r.','..rr.rr.rr.','.rrrrerrrr.','.rreeeerrr.','.reeggeerr.','.reggggeer.','.reggwgger.','..regwger..','...rrrrr...','...........'],
 charge:['Charging Final Peal','.....g.....','.g...g...g.','..g.ggg.g..','...gwwwg...','.ggwwwwwgg.','...gwwwg...','..g.ggg.g..','.g...g...g.','.....g.....','...........','...........'],
 wet:['Waterlogged: the crow has marked it','.....t.....','....ttt....','....ttt....','...twttt...','...twttt...','..twttttt..','..twttttT..','..tttttTT..','...ttTTT...','....TTT....','...........'],
 Hunt:['Full Fathom Five: the crow also dives on every parry, and Waterlogged enemies take 20% more damage','........bb.','......bbbb.','.b...bbbb..','.bb.bbbb...','.bbbbbbb...','..bbwbbbbb.','...bbbbb...','..bbbb.....','.bb.b......','.b.........','...........'],
 notes:['Song: each note gives the team 3% more damage','.....uuuuu.','.....uwwwu.','.....u...u.','.....u...u.','.....u...u.','..uuuu.uuu.','.uwuu.uwuu.','.uuuu.uuuu.','..uu...uu..','...........','...........'],
 Refrain:['Refrain: every note counts double','.....p.....','.p...p...p.','..p..p..p..','.....w.....','....www....','.ppwwwwwpp.','....www....','.....w.....','..p..p..p..','.p...p...p.','.....p.....'],
 Encore:['Showstopper: the song cannot lose notes','...........','.g...g...g.','.gg.ggg.gg.','.ggggwgggg.','.gwggwggwg.','.gggwwwggg.','.goooooooo.','..ggggggg..','...........','...........','...........'],
 spring:['Wound Spring: a stronger next attack','...........','..sssssss..','..s.....s..','...ggggg...','.ggwwwwwgg.','...ggggg...','.ggwwwwwgg.','...ggggg...','..s.....s..','..sssssss..','...........'],
 falter:['Faltered: takes 20% more damage','..gg...gg..','.gwwg.gwwo.','.gwwwggwwo.','.gwww#gwwo.','..gw#wwwo..','..gww#wwo..','...g#wwo...','....g#o....','.....o.....','...........','...........'],
 ground:['Cracked ground: loses Cadence each turn','...........','.......o...','..o...o....','...o.oo..o.','.ooooggooo.','.oggwwwggo.','.ooggggooo.','...o..o....','..o....o...','.o......o..','...........'],
 Quicken:['Quicken: more ATK and SPD','.....t.....','....twt....','...twwwt...','..twwtwwt..','.twwt.twwt.','.ttt.t.ttt.','....twt....','...twwwt...','..twwtwwt..','..ttt.ttt..','...........'],
 Overture:['Overture: more CRIT Rate and CRIT DMG','.....w.....','.....t.....','..w.twt.w..','...ttwtt...','.wttwwwttw.','...ttwtt...','..w.twt.w..','.....t.....','.....w.....','...........','...........'],
 Muffled:['Muffled: 25% less ATK','.d.......d.','..d.ssss.d.','...dswws...','...sdwws...','..swwdwws..','..swwwdws..','.sssssSds..','..d.sS..d..','.d.......d.','...........','...........'],
 shield:['Shield: absorbs damage','.ggggggggg.','.gwwwgoooo.','.gwwwgoooo.','.gwwwgoooo.','.gggggoooo.','.goooogooo.','..gooogoo..','...googo...','....ggo....','.....g.....','...........'],
 flow:['Flourish: more CRIT Rate on the next attack','.........w.','........wp.','.......wp..','......wp...','..p..wp....','..pp.p.....','...ppp.....','....pp.....','..pp.ppp...','.pp........','...........'],
 ember:['Ember: HP that Tallow can still restore','.....e.....','....ee.....','....eer....','...eeer....','..eegeerr..','..egggeer..','..eggwger..','..eegwger..','...eeger...','....rrr....','...........'],
 flame:['Keep the Flame: a stronger next heal','.....l.....','....ll.....','....lwl....','...lwwl....','...lwwwl...','....www....','....wsw....','....wsw....','....www....','...ooooo...','...........'],
 solo:['Took up the rope: faster and stronger','..ooooooo..','.oggggggoo.','.ogwwwwgoo.','.oo....ooo.','..oooooooo.','.oggggggoo.','.ogwwwwgoo.','.oo....ooo.','..ooooooo..','...........','...........'],
 charged:['Charges in Maul\'s next Rend','..w..w..w..','..r..r..r..','.wr.wr.wr..','.rr.rr.rr..','.rd.rd.rd..','.rr.rr.rrr.','.drrrrrrrd.','.ddrrrrrdd.','..dddddddd.','..ggggggg..','...........'],
 lamp:['Extra points in Vigil\'s next ultimate, from perfect combos','.....g.....','....ggg....','...g...g...','..ggggggg..','..g.www.g..','..gwwgww...','..gwggwwg..','..g.www.g..','..ggggggg..','...ooooo...','...........'],
 'Burning Late':['Burning Late: skills deal more damage and CRIT DMG','.....g.....','.g..www..g.','..g.wgw.g..','....wgw....','.gg.www.gg.','.....g.....','..o..g..o..','..ooogooo..','....ggg....','...ooooo...','...........'],
 tonic:['Fury Tonic: 25% more ATK','....www....','.....w.....','....www....','...wprpw...','..wprrrpw..','..wrrrrrw..','..wrrwrrw..','..wprrrpw..','...wwwww...','...........','...........'],
 broth:['Stone Broth: 30% more DEF','...w.w.w...','..w.w.w....','...w.w.w...','...........','.sssssssss.','.sgggggggS.','..swsssSS..','...sssSS...','....sSS....','...........','...........'],
 draught:['Swift Draught: 12 more SPD','.....w.....','....www....','....wtw....','..w.wtw.w..','.ww.wtw.ww.','..wwwtwww..','....wtw....','....wtw....','....www....','...........','...........'],
 ink:['Bright Ink: starts with full energy','........ww.','.......wwb.','......wwb..','.....wwb...','..ggwwbgg..','.gwwwwwwwg.','.gggggggg..','.goooooog..','.gggggggg..','...........','...........']};
function statusIcon(id){const d=SDEF[id];if(!d)return'';const c=document.createElement('canvas');c.width=c.height=11;const g=c.getContext('2d');d.slice(1).forEach((r,y)=>[...r].forEach((k,x)=>{if(SPAL[k]){g.fillStyle=SPAL[k];g.fillRect(x,y,1,1)}}));return c.toDataURL()}
const stat1=(id,n='')=>`<span class="st" title="${SDEF[id][0]}"><img src="${icon('s:'+id)}" alt="${SDEF[id][0]}">${n}</span>`;
/* the element, as a small badge with its name, and the whole wheel with one element picked out */
const elTag=e=>`<span class="el" style="--e:${EL[e].c}"><img src="${icon('s:el-'+e)}" alt="">${EL[e].n}</span>`;
function wheel(on){const at=i=>{const a=(i*60-90)*Math.PI/180;return[100+Math.cos(a)*68,100+Math.sin(a)*68]};
 return`<svg class="wheel" viewBox="0 0 200 208" role="img" aria-label="${RING.map((e,i)=>EL[e].n+' beats '+EL[RING[(i+1)%6]].n).join(', ')}">${RING.map((e,i)=>{const n=RING[(i+1)%6],a0=(i*60-90+19)*Math.PI/180,a1=(i*60-90+41)*Math.PI/180,p=a=>[100+Math.cos(a)*68,100+Math.sin(a)*68],[x0,y0]=p(a0),[x1,y1]=p(a1),c=on?e===on?'#9be88f':n===on?'#ff8a78':'#7a4a5e':'#ffc46b',w=on&&(e===on||n===on)?6:4,g=(i*60-90+45+90)*Math.PI/180,q=(l,s)=>`${x1+Math.cos(g)*l-Math.sin(g)*s},${y1+Math.sin(g)*l+Math.cos(g)*s}`;
  return`<path d="M${x0} ${y0}A68 68 0 0 1 ${x1} ${y1}" stroke="${c}" stroke-width="${w}" fill="none"/><polygon points="${q(8,0)} ${q(-3,8)} ${q(-3,-8)}" fill="${c}"/>`}).join('')}${RING.map((e,i)=>{const[X,Y]=at(i);return`<g opacity="${!on||e===on||versus(on,e)?1:.45}"><image href="${icon('s:el-'+e)}" x="${X-15}" y="${Y-17}" width="30" height="30"/><text x="${X}" y="${Y+26}" text-anchor="middle" fill="${EL[e].c}">${EL[e].n}</text></g>`}).join('')}</svg>`}
/* foes and heroes as small faces for the turn order */
const FACE={};
function crop(s,x,y,a,b){const c=document.createElement('canvas');c.width=a;c.height=b;c.getContext('2d').drawImage(s.c,x,y,a,b,0,0,a,b);return c.toDataURL()}
function faces(){for(const i of ALL){const s=new Spr(130,100);HERO[i](s,POSE[i].idle,0);s.done();FACE[i]=crop(s,i==='vesper'?46:i==='bastion'?49:i==='maul'?47:i==='tallow'||i==='fathom'?48:44,{hex:24,bastion:35,tallow:46,fathom:36,ode:34,vigil:33,maul:36}[i]||38,32,24)}
 bspr.clear();drawBoss(bspr,0);bspr.done();FACE.bell=crop(bspr,272,80,48,36);
 const at={clapper:[64,68],ringer:[58,54],cantor:[70,36],treble:[68,28],tenor:[62,60],precentor:[68,28]};
 for(const id in at)for(const v of FOE[id].vname?[0,1]:[0]){const s=new Spr(FW,FH);FDRAW[id](s,FP[id].idle,0,{seed:0,v});s.done();FACE[id+(v?'*':'')]=crop(s,...at[id],36,27)}}
const faceOf=u=>FACE[u.foe?u.id+(u.v?'*':''):u.id];
/* ---------- the shop: a dry room halfway up the belfry, painted once, then lit candles and the keeper move ---------- */
function paintShop(){const s=new Spr(W,H),bay=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],dith=(x,y)=>bay[(y&3)*4+(x&3)]/16;let z=11;const r=()=>(z=z*16807%2147483647)/2147483647;
 const wall=R('#150915','#22101f','#38182f','#55253f','#7a3a4b','#a85a55'),lamps=[[95,74,120,1.5],[238,46,78,1.7],[384,52,70,1.5],[316,120,90,.8]];
 const lit=(x,y)=>{let v=.7;for(const[a,b,rr,k]of lamps){const d=Math.hypot((x-a),(y-b)*1.1)/rr;if(d<1)v+=k*(1-d)*(1-d)*1.7}return v};
 for(let y=0;y<150;y++)for(let x=0;x<W;x++){const row=y/13|0,off=(row&1)*14,jn=y%13===0||(x+off)%28===0,bk=((row*37+((x+off)/28|0)*91)%7)/7;s.px(x,y,wall[clamp(Math.floor(lit(x,y)*(jn?.62:1)+bk*.35+dith(x,y)*.8),0,5)])}
 /* the window, looking out on the drowned city */
 const sky=R('#5a2350','#a63f5e','#d9635f','#f0935f','#f8bd7c','#ffe7b4'),in2=(x,y,g)=>{const c=94,hw=33-g,sp=62;if(y>124-g||Math.abs(x-c)>hw)return false;if(y>=sp)return true;const R0=hw*1.9,d=sp-y;return Math.hypot(x-(c-hw+R0)*1,d)<=R0&&Math.hypot(x-(c+hw-R0),d)<=R0};
 for(let y=4;y<130;y++)for(let x=52;x<137;x++){if(in2(x,y,0)&&!in2(x,y,4))s.px(x,y,wall[x>94?5:3]);else if(in2(x,y,4)){const v=(y-10)/112;let c=sky[clamp(Math.floor(v*5+dith(x,y)),0,5)];if(Math.hypot(x-104,y-100)<17)c=sky[5];s.px(x,y,c)}}
 const city=hex('#7d3553'),near=hex('#4a1f42');for(const[x,h,c]of[[66,30,city],[78,44,city],[112,38,city],[122,26,city],[70,18,near],[88,26,near],[104,16,near],[118,22,near]])for(let k=0;k<h;k++){const wd=k>h-10?(h-k)/2.4:4;for(let i=-wd;i<=wd;i++)if(in2(x+i,119-k,4))s.px(x+i,119-k,c)}
 for(let y=8;y<121;y++)if(in2(94,y,4))for(const i of[0,1])s.px(93+i,y,C.iron[0]);for(const y of[62,92])for(let x=60;x<129;x++)s.px(x,y,C.iron[0]);s.poly([[56,122],[132,122],[136,129],[52,129]],R('#38182f','#7a3a4b','#a85a55'));
 /* beams, ropes and the small bells that hang from them */
 s.poly([[0,0],[400,0],[400,10],[0,10]],WOOD);for(let x=0;x<400;x+=1)if(r()>.6)s.px(x,2+r()*7|0,WOOD[0]);s.line(0,10,399,10,INK);for(const x of[24,164,356])s.poly([[x,0],[x+13,0],[x+13,150],[x,150]],WOOD),s.line(x+4,12,x+4,148,WOOD[0]);s.poly([[177,44],[210,10],[220,10],[177,55]],WOOD);s.poly([[356,44],[322,10],[312,10],[356,55]],WOOD);
 const bellAt=(x,y,k)=>{s.line(x,10,x,y-14*k,C.rope[1]);smallBell(s,x,y,k,C.brass)};bellAt(192,72,.8);bellAt(212,50,.55);bellAt(146,40,.6);
 for(const x of[14,46])for(let y=10;y<150;y++)s.px(x+(y%4>1?1:0),y,C.rope[y%4?1:0]);s.ell(14,112,3,8,CLOTH);
 /* shelves of stock */
 for(const y of[66,100]){s.poly([[224,y],[352,y],[352,y+4],[224,y+4]],WOOD);s.line(224,y+5,351,y+5,INK);for(const x of[232,342])s.poly([[x,y+4],[x+4,y+4],[x+4,y+10]],WOOD)}
 let x=229;const jarM=[C.rose,C.teal,C.moss,C.brass,C.pale,C.volt];while(x<300){const k=r()*4|0,m=jarM[r()*6|0],w=7+r()*4|0,h=10+r()*9|0,y=66;if(k===0){for(let i=0;i<3;i++)s.poly([[x+i*4,y-h+i],[x+i*4+3,y-h+i],[x+i*4+3,y],[x+i*4,y]],jarM[r()*6|0]);x+=14}else{s.poly([[x,y-h],[x+w,y-h],[x+w,y],[x,y]],m);s.line(x+1,y-h+2,x+1,y-2,WHITE);s.cap(x+1,y-h-1,x+w-1,y-h-1,1.4,1.4,WOOD);x+=w+4}}
 for(const[a,k]of[[312,.55],[327,.72],[343,.5]])smallBell(s,a,60-k*3,k,C.brass);
 x=228;while(x<296){const h=11+r()*10|0,w=4+r()*3|0,m=jarM[r()*6|0];s.poly([[x,100-h],[x+w,100-h],[x+w,100],[x,100]],m);s.line(x,100-h+3,x+w,100-h+3,C.brass[1]);x+=w+1}
  /* floor: wet boards */
 const fl=R('#1a0b18','#2c1326','#482238','#6d3546');for(let y=150;y<H;y++)for(let x=0;x<W;x++){const e=(y-146)/79,u=(x-200)/e*.11,b=Math.floor(u),jn=Math.abs(u-b)<.05/e*.6,g=Math.max(0,1-Math.abs(x-100-(y-150)*.25)/(26+e*34));s.px(x,y,fl[clamp(Math.floor(.7+((b*53+99)%5)*.14+g*1.9+dith(x,y)*.9-(jn?1:0)),0,3)])}
 for(let i=0;i<60;i++){const y=154+r()*66|0,x=60+r()*90|0,l=3+r()*12|0;for(let k=0;k<l;k++)s.px(x+k,y,sky[r()>.5?3:2])}
 /* crates and a barrel by the wall */
 const crate=(x,y,w)=>{s.poly([[x,y-w],[x+w,y-w],[x+w,y],[x,y]],WOOD);s.line(x,y-w+3,x+w,y-w+3,WOOD[0]);s.line(x,y-4,x+w,y-4,WOOD[0]);s.line(x+2,y-w+4,x+w-2,y-5,WOOD[0]);s.line(x,y-w,x+w,y-w,WOOD[2])};crate(2,168,24);crate(22,164,18);crate(6,145,16);s.ell(152,146,11,4,WOOD);s.poly([[141,146],[163,146],[166,158],[163,172],[141,172],[138,158]],WOOD);s.line(139,153,165,153,C.iron[2],2);s.line(139,165,165,165,C.iron[2],2);
 /* counter */
 s.poly([[172,146],[400,146],[400,160],[166,160]],R('#4b2328','#8a4d36','#c98a5a'));s.line(166,160,399,160,INK);s.line(174,147,399,147,hex('#e0a873'));for(let i=0;i<70;i++){const y=149+r()*10|0,x=176+r()*220|0,l=4+r()*16|0;for(let k=0;k<l;k++)s.px(x+k,y,WOOD[1])}
 s.poly([[170,161],[400,161],[400,225],[170,225]],R('#241018','#3a1d22','#5a3029'));for(let x=172;x<400;x+=38){s.line(x,163,x,224,INK);s.line(x+1,163,x+1,224,WOOD[1]);s.line(x+6,168,x+32,168,WOOD[1]);s.line(x+6,168,x+6,218,INK);s.line(x+32,168,x+32,218,WOOD[1]);s.line(x+6,218,x+32,218,WOOD[1])}
 for(let x=170;x<400;x++){const d=Math.abs(((x-170)%46)-23);s.px(x,163+(23-d)*.28,C.rope[1]);s.px(x,164+(23-d)*.28,C.rope[0])}
 s.g.putImageData(s.im,0,0);return s.c}
/* the Verger: keeps the keys, keeps the ledger, keeps the change */
const vspr=new Spr(110,100);
function drawVerger(t,happy){const s=vspr;s.clear();const b=Math.sin(t*1.6),nod=happy?Math.abs(Math.sin(t*9))*4:0,x=55,y=64+b*.8+nod,sh=R('#2b1838','#47295a','#75508a');
 s.poly([[x-24,98],[x-20,y+8],[x-9,y-4],[x+12,y-4],[x+22,y+8],[x+27,98]],sh);for(const a of[-14,-4,7,17])s.line(x+a,y+6,x+a*1.3,98,sh[0]);for(let i=-20;i<=22;i+=4)s.ell(x+i,y+9+Math.abs(i)*.2,2.6,3.4,C.pale);
 /* cracked bell hood, long nose, two lamp eyes */
 s.ell(x-1,y-11,11,10,BLK);s.poly([[x-7,y-38],[x+6,y-38],[x+12,y-31],[x+15,y-18],[x+21,y-8],[x+13,y-10],[x+8,y-15],[x-9,y-15],[x-14,y-10],[x-22,y-8],[x-16,y-18],[x-13,y-31]],C.bell.slice(1,4));s.line(x-15,y-19,x+15,y-19,C.brass[1],2);s.ell(x,y-40,3.2,3.2,C.brass);let q=[x+4,y-37];for(const p of[[x+7,y-31],[x+4,y-27],[x+8,y-21]]){s.line(...q,...p,INK);q=p}
 const bl=Math.sin(t*.9)>.97;for(const g of[-6,4])s.ell(x+g,y-10,2.8,bl?.7:2.8,[C.hot[1],C.hot[2],C.hot[2]]);s.cap(x-2,y-7,x-15,y-1+b*.4,2.6,1.2,C.ash);
 /* sleeves on the counter, ledger, ring of keys */
 s.cap(x-17,y+12,x-25,89,5.4,5,sh);s.ell(x-27,91,4,3,C.ash);s.cap(x+19,y+12,x+25,87,5.4,5,sh);s.ell(x+24,90,4,3,C.ash);
 s.poly([[x-18,88],[x+2,86],[x+3,95],[x-18,97]],PARCH);s.poly([[x+2,86],[x+18,89],[x+17,98],[x+3,95]],PARCH);for(let i=0;i<3;i++){s.line(x-15,90+i*2,x-2,89+i*2,PARCH[0]);s.line(x+6,89+i*2,x+15,91+i*2,PARCH[0])}
 const k=Math.sin(t*2)*1.5;s.ell(x+14+k*.3,y+20,4,4,C.brass);s.ell(x+14+k*.3,y+20,2.4,2.4,sh);for(const a of[-3,0,3])s.cap(x+14+a+k*.4,y+24,x+14+a*1.4+k,y+31,1,1.2,C.brass);
 s.done();return s}
let shopBG=null;
function drawShop(g,t,o={}){if(!shopBG)shopBG=paintShop();g.imageSmoothingEnabled=false;g.globalAlpha=1;g.globalCompositeOperation='source-over';g.drawImage(shopBG,0,0);
 g.save();g.beginPath();g.rect(0,0,W,147);g.clip();g.drawImage(drawVerger(t,o.happy).c,262,41);g.restore();g.save();g.beginPath();g.rect(262,140,110,12);g.clip();g.drawImage(vspr.c,262,45);g.restore();
 (o.party||[]).forEach((i,k)=>{const s=c0[i],X=[118,84,50][k],Y=[190,199,188][k];s.clear();HERO[i](s,POSE[i].idle,t+k*3);s.done();g.save();g.globalAlpha=.28;g.translate(0,Y*2+2);g.scale(1,-1);g.drawImage(s.c,X-60,Y-88);g.restore();g.fillStyle='#0008';g.fillRect(X-12,Y,24,2);g.drawImage(s.c,X-60,Y-88)});
 const lamp=(x,y,len,k)=>{const a=Math.sin(t*.9+k)*2.2,X=Math.round(x+a);g.fillStyle='#1c0d1b';for(let i=0;i<len;i++)g.fillRect(Math.round(x+a*i/len),y-len+i,1,1);g.fillStyle='#8c4a22';g.fillRect(X-5,y,11,2);g.fillStyle='#1c0d1b';g.fillRect(X-5,y+2,11,12);g.fillStyle='#ff9a45';g.fillRect(X-4,y+3,9,10);g.fillStyle='#ffe9a6';const f=Math.sin(t*8+k)>0?1:0;g.fillRect(X-1,y+5-f,3,6+f);g.fillStyle='#dd8b33';g.fillRect(X-5,y+14,11,2);
  g.globalCompositeOperation='lighter';for(const[r,al]of[[52,.05],[36,.07],[20,.12]]){g.globalAlpha=al+(f?.01:0);g.fillStyle='#ff9a45';g.beginPath();g.arc(X,y+8,r,0,7);g.fill()}g.globalAlpha=1;g.globalCompositeOperation='source-over'};
 lamp(238,40,30,0);lamp(384,46,36,2);
 for(const[x,h]of[[345,10],[350,6]]){g.fillStyle='#1c0d1b';g.fillRect(x-3,99-h,6,h+1);g.fillStyle='#f0ddc0';g.fillRect(x-2,100-h,4,h);const f=Math.sin(t*10+x)>0?1:0;g.fillStyle='#ff7a45';g.fillRect(x-1,96-h-f,2,3+f);g.fillStyle='#ffe9a6';g.fillRect(x-1,97-h,1,2);g.globalCompositeOperation='lighter';g.globalAlpha=.1;g.fillStyle='#ff9a45';g.beginPath();g.arc(x,97-h,16+f,0,7);g.fill();g.globalAlpha=1;g.globalCompositeOperation='source-over'}
 g.globalCompositeOperation='lighter';g.fillStyle='#ffbe80';g.globalAlpha=.07;g.beginPath();g.moveTo(66,40);g.lineTo(124,30);g.lineTo(190,225);g.lineTo(60,225);g.fill();for(let i=0;i<26;i++){g.globalAlpha=.25+.25*Math.sin(t*2+i);g.fillRect((i*47+t*(3+i%4))%230|0,(i*31+t*4*(i%3+1))%210|0,1,1)}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
