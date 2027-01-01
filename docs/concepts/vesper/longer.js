/* The Vesper in the game with longer hair and nothing else changed: only the one stroke at the back of her head is replaced.
   Picked over the two redraws in touchup.js: the user wants her original eyes. VESPER_SRC is her drawing from src/heroes.js, handed over by render.py. 1: to the shoulders, 2: to the middle of her back */
window.LONGER=n=>{const old="s.cap(hd[0]-3,hd[1],hd[0]-4,hd[1]+5,2.2,1,C.ash);",src='({'+VESPER_SRC+'})';if(src.split(old).length!==2)throw Error('the hair line changed');
 const q={1:"const T=Math.max(0,p.lean-5),k1=[hd[0]-5-T*.1,hd[1]+5-T*.04],k2=[hd[0]-7+sw*.3-T*.24,hd[1]+10-T*.1];s.cap(hd[0]-3,hd[1],...k1,2.6,2.3,C.ash);s.cap(...k1,...k2,2.3,.7,C.ash);",
  2:"const T=Math.max(0,p.lean-5),k1=[hd[0]-5-T*.1,hd[1]+5-T*.04],k2=[hd[0]-8+sw*.25-T*.24,hd[1]+11-T*.12],k3=[hd[0]-11+sw*.6-T*.36,hd[1]+17-T*.22];s.cap(hd[0]-3,hd[1],...k1,2.8,2.7,C.ash);s.cap(...k1,...k2,2.7,2.1,C.ash);s.cap(...k2,...k3,2.1,.6,C.ash);s.line(hd[0]-4,hd[1]+4,k2[0]-.5,k2[1],C.ash[0]);"}[n];
 return eval(src.replace(old,q)).vesper};
