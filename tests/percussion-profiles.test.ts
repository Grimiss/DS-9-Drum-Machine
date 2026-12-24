import {test} from 'node:test';
import assert from 'node:assert/strict';
import {percussionProfiles,percussionProfile,percussionDuration,factoryVoiceName} from '../src/percussion-profiles.ts';
import {percussionVoice} from '../src/percussion-voice.ts';
import {voices} from '../src/state.ts';
import type {KitId} from '../src/kits.ts';
test('each of eight kits has separately targeted hats, claves, and two percussion and cymbal slots',()=>{
 const kits=Object.keys(percussionProfiles) as KitId[];
 assert.equal(kits.length,8);
 for(const kit of kits){
  const vs=percussionProfiles[kit];assert.equal(vs.length,7);
  assert.notDeepEqual(vs[0],vs[1]);assert.notDeepEqual(vs[3],vs[4]);assert.notDeepEqual(vs[5],vs[6]);
  assert.equal(percussionProfile(kit,0,1),undefined);assert.equal(percussionProfile(kit,1,1),undefined);
  assert.equal(percussionProfile(kit,4,1),undefined);assert.equal(percussionProfile(kit,6,2),undefined);
  assert.equal(percussionProfile(kit,7,2),vs[4]);assert.equal(percussionProfile(kit,8,2),vs[6]);
  assert.ok(percussionDuration(vs[0],.5)<percussionDuration(vs[1],.5));
  for(const p of vs){
   assert.ok(p.bands.length||p.partials.length);assert.ok(p.attack>0);
   for(const d of [0,.5,1])assert.ok(percussionDuration(p,d)>0&&percussionDuration(p,d)<=12);
   assert.ok(percussionDuration(p,0)<percussionDuration(p,1));
  }
 }
 assert.equal(factoryVoiceName('909',8,1,'CYMBAL'),'CRASH');
 assert.equal(factoryVoiceName('909',8,2,'CYMBAL'),'RIDE');
 assert.equal(percussionProfile('808',7,1)?.name,'COWBELL');
 assert.equal(percussionProfile('cr78',8,2)?.name,'METALLIC BEAT');
 assert.equal(percussionProfile('kr55',2,1)?.bank,'ring');
 assert.ok(percussionProfile('sr88',3,1)?.extension);
});
class Param{value=0;setValueAtTime(v:number,t:number){assert.ok(Number.isFinite(v)&&Number.isFinite(t));}linearRampToValueAtTime(v:number,t:number){this.setValueAtTime(v,t);}exponentialRampToValueAtTime(v:number,t:number){assert.ok(v>0);this.setValueAtTime(v,t);}}
class Node{gain=new Param();frequency=new Param();Q=new Param();type='';buffer:unknown;loop=false;ctx:Mock;constructor(ctx:Mock){this.ctx=ctx;}connect(n:Node|Param){this.ctx.connections++;return n;}start(t:number){assert.ok(t>=0);this.ctx.started++;}stop(t:number){assert.ok(t>1&&t<=13.01);this.ctx.stopped++;}}
class Mock{sampleRate=48000;connections=0;started=0;stopped=0;buffers=0;createGain(){return new Node(this);}createBiquadFilter(){return new Node(this);}createOscillator(){return new Node(this);}createBufferSource(){return new Node(this);}createBuffer(){this.buffers++;return {getChannelData:()=>new Float32Array(0)};}}
test('all voice graphs schedule bounded nodes; no external samples or per-hit noise buffer allocation',()=>{
 const c=new Mock(),out=new Node(c);
 for(const p of Object.values(percussionProfiles).flat()){
  for(const decay of [0,.5,1])percussionVoice(c as unknown as BaseAudioContext,out as unknown as AudioNode,1,{...voices[2],decay},p);
 }
 assert.equal(c.started,c.stopped);assert.equal(c.buffers,1);assert.ok(c.connections>100);
});
