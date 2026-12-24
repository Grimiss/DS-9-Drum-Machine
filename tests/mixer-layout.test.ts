import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hardwareViewInset as inset } from '../src/mixer-layout.ts';
import { fitHardware } from '../src/viewport.ts';
test('all alternate views fit between original end cheeks below persistent header',()=>{
  assert.equal(1754-inset.left-inset.right,1666);
  assert.equal(886-inset.top-inset.bottom,684);
  for(const [w,h] of [[1280,720],[1363,936],[1920,1080],[2560,1080],[800,1200]]){
    const f=fitHardware({width:w,height:h});
    assert.ok(f.left+inset.left*f.scale>f.left);
    assert.ok(f.top+inset.top*f.scale>f.top);
    assert.ok(f.left+f.width-inset.right*f.scale<f.left+f.width);
    assert.ok(f.top+f.height-inset.bottom*f.scale<f.top+f.height);
  }
});
