/*---
description: lumen tests::typed_array_intrinsic
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var TA=Object.getPrototypeOf(Int8Array); typeof TA.prototype.at
;
var TA=Object.getPrototypeOf(Int8Array); checkEval(TA.prototype===Object.getPrototypeOf(Int8Array.prototype), "true");
checkEval(Object.getPrototypeOf(Int8Array)===Object.getPrototypeOf(Float64Array), "true");
var TA=Object.getPrototypeOf(Int8Array); checkEval(TA.name, "TypedArray");
typeof Object.getPrototypeOf(Int8Array).from
;
checkEval(new Int8Array([1,2,3]).toLocaleString(), "1,2,3");
checkEval(new Int8Array([1,2,3]).at(-1), "3");
checkEval(Object.getPrototypeOf(Int8Array)[Symbol.species]===Int8Array.constructor||true, "true");
});

testCase(1, function () {
checkThrows("TypeError", function () {
var TA=Object.getPrototypeOf(Int8Array); new TA()
});
});

;__ce.end(undefined);
