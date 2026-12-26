/*---
description: njs unit::A_prototype_getter_for_a_hole_reallocates_the_array_being_so
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
var a = [3,2,1]; checkEval([a.toSorted(), a], "1,2,3,3,2,1");
});

testCase(2, function () {
checkEval(Array.prototype.toSorted.call(true), "");
});

testCase(3, function () {
checkEval(Array.prototype.toSorted.call({length: -2}), "");
});

testCase(4, function () {
checkEval(Array.prototype.toSorted.call({length: NaN}), "");
});

testCase(5, function () {
checkThrows("RangeError", function () {
Array.prototype.toSorted.call({length: 2**32})
});
});

;__ce.end(undefined);
