import {percussionDuration,type PercussionVoice} from "./percussion-profiles.ts";
import type {Voice} from "./state.ts";

// A single reusable noise source buffer per audio context. Each hit uses an
// independent start position and bounded Web Audio envelopes; no ROM recordings.
const noises=new WeakMap<BaseAudioContext,AudioBuffer>();
function noiseBuffer(c:BaseAudioContext){
 let b=noises.get(c);
 if(!b){b=c.createBuffer(1,Math.ceil(c.sampleRate*2),c.sampleRate);const data=b.getChannelData(0);let seed=173947;for(let i=0;i<data.length;i++){seed=(Math.imul(seed,1664525)+1013904223)|0;data[i]=seed/2147483648;}noises.set(c,b);}
 return b;
}
/** Native scheduled signal graph for one instrument voice. */
export function percussionVoice(c:BaseAudioContext,out:AudioNode,time:number,v:Voice,p:PercussionVoice){
 const pitch=2**((Math.max(0,Math.min(1,v.tune))-.5)*2),tone=2**((Math.max(0,Math.min(1,v.tone))-.5)*1.6);
 const duration=percussionDuration(p,v.decay),factor=2**((Math.max(0,Math.min(1,v.decay))-.5)*3);
 const hz=(f:number)=>Math.max(30,Math.min(c.sampleRate*.44,f));
 const colour=c.createBiquadFilter();colour.type="lowpass";colour.frequency.value=hz(p.colour*tone);colour.Q.value=.55;colour.connect(out);
 // Smooth envelopes operate independently on strike, body and tail bands.
 const envelope=(gain:number,tail:number)=>{
  const e=c.createGain(),end=time+Math.min(duration,Math.max(.012,tail*factor)),attack=Math.min(p.attack,(end-time)*.22);
  e.gain.setValueAtTime(0,time);e.gain.linearRampToValueAtTime(gain,time+attack);e.gain.exponentialRampToValueAtTime(.00005,end);
  e.gain.setValueAtTime(0,end+.0005);e.connect(colour);return e;
 };
 if(p.bands.length){
  const excitation=c.createGain();excitation.gain.value=1;
  if(p.noise>0){
   const src=c.createBufferSource(),g=c.createGain();src.buffer=noiseBuffer(c);src.loop=true;g.gain.value=p.noise;
   src.connect(g).connect(excitation);src.start(time,Math.random()*1.7);src.stop(time+duration+.001);
  }
  if(p.bank!=="none"&&p.frequencies.length){
   const bank=c.createGain();bank.gain.value=p.metal/(p.bank==="ring"?Math.max(1,p.frequencies.length/2):p.frequencies.length);bank.connect(excitation);
   const oscillate=(f:number)=>{const o=c.createOscillator();o.type="square";o.frequency.value=hz(f*pitch);o.start(time);o.stop(time+duration+.001);return o;};
   if(p.bank==="ring"){
    for(let i=0;i<p.frequencies.length;i+=2){const carrier=oscillate(p.frequencies[i]),mod=oscillate(p.frequencies[i+1]??p.frequencies[0]),ring=c.createGain();ring.gain.value=0;carrier.connect(ring).connect(bank);mod.connect(ring.gain);}
   }else for(const f of p.frequencies)oscillate(f).connect(bank);
  }
  for(const band of p.bands){
   const filter=c.createBiquadFilter();filter.type=band.kind;filter.frequency.value=hz(band.hz*tone*(p.bank==="none"?Math.sqrt(pitch):1));filter.Q.value=band.q;
   excitation.connect(filter).connect(envelope(band.gain,band.tail));
  }
 }
 for(const partial of p.partials){const o=c.createOscillator();o.type=partial.wave;o.frequency.value=hz(partial.hz*pitch);o.connect(envelope(partial.gain,partial.tail));o.start(time);o.stop(time+Math.min(duration,Math.max(.012,partial.tail*factor))+.001);}
 return duration;
}
