/*---
description: lumen tests::typedarray_identity_and_names
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
Int8Array.prototype[Symbol.iterator]===Int8Array.prototype.values
;
checkEval(Int8Array.prototype.toString===Array.prototype.toString, "true");
checkEval(Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Int8Array.prototype),'length').get.name, "get length");
});

testCase(1, function () {
checkThrows("TypeError", function () {
var b=new ArrayBuffer(16,{maxByteLength:16}); var a=new Int32Array(b,0,4); b.resize(4); a.toLocaleString()
});
});

;__ce.end(undefined);
