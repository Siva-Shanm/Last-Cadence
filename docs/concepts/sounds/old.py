import sys,json,base64; sys.path.insert(0,'/home/user/Last-Cadence/tests')
import numpy as np,soundfile as sf
from playwright.sync_api import sync_playwright
from harness import setup
JS="""async()=>{const out={};mute=false;const S0=window.setTimeout;for(const k in SFX){const oc=new OfflineAudioContext(1,48000*3,48000);let off=0;const st=window.setTimeout;ac={get currentTime(){return off},sampleRate:48000,destination:oc.destination,createOscillator:()=>oc.createOscillator(),createGain:()=>oc.createGain(),createBuffer:(...a)=>oc.createBuffer(...a),createBufferSource:()=>oc.createBufferSource(),createBiquadFilter:()=>oc.createBiquadFilter()};
window.setTimeout=(f,ms)=>{const o=off;off=ms/1000;f();off=o;return 0};SFX[k]();window.setTimeout=st;const b=await oc.startRendering();out[k]=Array.from(b.getChannelData(0)).map(v=>Math.round(v*1e5)/1e5)}return out}"""
with sync_playwright() as p:
    b,pg=setup(p,320,200); r=pg.evaluate(JS); print(pg.errs); b.close()
for k,v in r.items():
    x=np.array(v); e=np.where(abs(x)>2e-4)[0]; x=x[:e[-1]+1]; sf.write(f'out/old-{k}.wav',np.stack([x,x],1),48000,subtype='PCM_24'); print(k,round(len(x)/48000,2),round(abs(x).max(),2),end=' | ')
