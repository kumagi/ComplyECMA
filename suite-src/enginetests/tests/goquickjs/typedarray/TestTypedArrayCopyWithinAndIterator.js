/*---
description: go-quickjs TestTypedArrayCopyWithinAndIterator
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(new Int8Array([1,2,3,4,5]).copyWithin(0, 3)), "4,5,3,4,5");
});

testCase(1, function () {
checkEval(String(new Int8Array([1,2,3,4,5]).copyWithin(0, 3, 4)), "4,2,3,4,5");
});

testCase(2, function () {
checkEval(String(new Int8Array([1,2,3,4,5]).copyWithin(-2, -3, -1)), "1,2,3,3,4");
});

testCase(3, function () {
checkEval(String(Int8Array.prototype.copyWithin.length) + "," +
		  Int8Array.prototype.fill.length, "2,1");
});

testCase(4, function () {
checkEval(String(Int8Array.prototype[Symbol.iterator] ===
		  Int8Array.prototype.values), "true");
});

testCase(5, function () {
checkEval(String([...new Int8Array([1,2,3])]), "1,2,3");
});

;__ce.end(undefined);
