import {test} from 'node:test';
import assert from 'node:assert/strict';
import {studioSyncState} from '../src/studio-sync.ts';
test('standalone does not falsely indicate a Studio connection',()=>assert.deepEqual(studioSyncState(null),{active:false,available:false,connected:false}));
test('connected Studio clock mirrors host state and MC-01 ownership',()=>{
 const clock={disabled:false,getAttribute:()=> "false"};
 assert.deepEqual(studioSyncState(clock),{active:false,available:true,connected:true});
 clock.getAttribute=()=> "true";
 assert.deepEqual(studioSyncState(clock),{active:true,available:true,connected:true});
 clock.disabled=true;
 assert.deepEqual(studioSyncState(clock),{active:true,available:false,connected:true});
});
