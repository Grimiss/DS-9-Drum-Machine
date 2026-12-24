import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mixerLayout } from '../src/mixer-layout.ts';
test('full-screen mixer fills landscape views without clipping',()=>{for(const [w,h] of [[1280,720],[1363,936],[1450,1199],[1920,1080],[2560,1080]]){const m=mixerLayout(w,h);assert.ok(Math.abs(m.width*m.scale-w)<1);assert.ok(Math.abs(m.height*m.scale-h)<3);assert.ok(m.width>=1600&&m.height>=760);}});
test('over-tall tablet portrait centers surface within opaque viewport',()=>{const m=mixerLayout(800,1200);assert.ok(m.height<=1320);assert.ok(m.top>=0);assert.ok(m.top+m.height*m.scale<=1200);assert.equal(m.width*m.scale,800)});
