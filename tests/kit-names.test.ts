import {test} from 'node:test';
import assert from 'node:assert/strict';
import {kitDisplayName,kits} from '../src/kits.ts';
test('all eight factory kit display names are independent of saved identifiers and legacy recipe labels',()=>{
 assert.deepEqual(['classic','606','808','909','sr88','kr55','cr78','ambient'].map(id=>kitDisplayName(id as Parameters<typeof kitDisplayName>[0])),['SIGNATURE','SPARK (606)','VOLTAGE (808)','CHROME (909)','MEMORY (88)','RELAY (55)','CLOCKWORK (78)','DRIFT']);
 assert.equal(kits['808'].label,'SF CIRCUIT 08');
 assert.equal(kits['909'].label,'SF CIRCUIT 09');
 assert.equal(kits.kr55.label,'RHYTHM 55');
});
