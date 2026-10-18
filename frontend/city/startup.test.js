import {test} from 'node:test';
import assert from 'node:assert/strict';
import {verifyMarkup,graphicsRatio,startupDiagnostic,CITY_SCHEMA} from './startup.js';
test('old markup fails before attaching controls, with complete update instructions',()=>{
 assert.throws(()=>verifyMarkup({body:{dataset:{}},getElementById:()=>({})}),/different app versions.*Ctrl\+F5/);
});
test('a missing jump button produces an actionable error instead of null.onclick',()=>{
 const doc={body:{dataset:{citySchema:CITY_SCHEMA}},getElementById:id=>id==='touch-jump'?null:{}};
 assert.throws(()=>verifyMarkup(doc),/missing touch-jump/);
 doc.getElementById=()=>({});assert.doesNotThrow(()=>verifyMarkup(doc));
});
test('safe graphics bounds 4K framebuffers while ordinary low-resolution settings remain usable',()=>{
 assert.equal(graphicsRatio('high',true,3840,2160,2)*3840,1280);
 assert.equal(graphicsRatio('high',false,3840,2160,2)*3840,2560);
 assert.equal(graphicsRatio('low',false,960,640,1),.8);
});
test('diagnostics include the startup stage and bound error output',()=>{
 const message=startupDiagnostic('connecting city controls',new TypeError('Cannot set properties of null'));
 assert.match(message,/connecting city controls/);assert.match(message,/TypeError: Cannot set properties/);
 assert.ok(startupDiagnostic('test',new Error('x'.repeat(5000))).length<800);
});
