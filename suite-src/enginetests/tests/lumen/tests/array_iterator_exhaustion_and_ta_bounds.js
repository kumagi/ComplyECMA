/*---
description: lumen tests::array_iterator_exhaustion_and_ta_bounds
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a=[1]; var it=a[Symbol.iterator](); it.next(); var d=it.next().done; a.push(2,3); checkEval([d, it.next().done].join(','), "true,true");
});

testCase(1, function () {
checkThrows("TypeError", function () {
var b=new ArrayBuffer(16,{maxByteLength:16}); var a=new Int32Array(b,0,4); var it=a[Symbol.iterator](); it.next(); b.resize(4); it.next();
});
});

;__ce.end(undefined);
