/*---
description: lumen tests::typedarray_exotic_internals
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a=new Int8Array(3); Object.getOwnPropertyDescriptor(a,'+1')
;
var a=new Int8Array(3); Object.defineProperty(a,'1.0',{value:9,configurable:true}); checkEval(a['1.0'], "9");
var t=new Int8Array([5]); var r=Object.create(t); r[0]=9; checkEval(t[0]+','+r[0], "5,9");
var t=new Int8Array([5]); var r=new Int8Array([7]); Reflect.set(t,0,3,r); checkEval(r[0], "3");
var a=new Int8Array(2); checkEval(delete a[5], "true");
});

testCase(1, function () {
checkThrows("TypeError", function () {
'use strict'; var o={}; Object.defineProperty(o,'x',{value:1}); delete o.x
});
});

;__ce.end(undefined);
