/*---
description: lumen tests::typedarray_subarray_semantics
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a=new Int32Array([1,2,3,4]); var s=a.subarray(1,3); s[0]=9; a.join(',')+'|'+s.join(',')
;
checkEval(new Int8Array([1,2,3,4]).subarray(0,NaN).length, "0");
checkEval(new Int8Array([1,2,3,4]).subarray(0,-1).join(','), "1,2,3");
var b=new ArrayBuffer(16,{maxByteLength:32}); var a=new Int32Array(b); var s=a.subarray(1); var before=s.length; b.resize(32); checkEval(before+','+s.length, "3,7");
});

testCase(1, function () {
checkThrows("TypeError", function () {
var a=new Int32Array(4); var t=a.buffer.transfer(); a.subarray(0);
});
});

;__ce.end(undefined);
