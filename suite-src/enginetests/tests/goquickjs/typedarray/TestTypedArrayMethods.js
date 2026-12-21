/*---
description: go-quickjs TestTypedArrayMethods
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Object.getPrototypeOf(Int8Array).name, "TypedArray");
});

testCase(1, function () {
checkEval(String(Object.getPrototypeOf(Int8Array) === Object.getPrototypeOf(Float64Array)), "true");
});

testCase(2, function () {
checkEval(String(Object.getPrototypeOf(Int8Array.prototype) ===
		         Object.getPrototypeOf(Uint8Array.prototype)), "true");
});

testCase(3, function () {
checkEval(new Uint8Array([1, 2, 3]).map(x => x * 2).join(","), "2,4,6");
});

testCase(4, function () {
checkEval(String(new Uint8Array([1, 2, 3]).map(x => x) instanceof Uint8Array), "true");
});

testCase(5, function () {
checkEval(new Uint8Array([1, 2, 3]).filter(x => x > 1).join(","), "2,3");
});

testCase(6, function () {
checkEval(String(new Uint8Array([1, 2, 3]).reduce((a, b) => a + b)), "6");
});

testCase(7, function () {
checkEval(String(new Uint8Array([1, 2, 3]).reduceRight((a, b) => a + b)), "6");
});

testCase(8, function () {
checkEval(new Uint8Array([1, 2, 3]).reverse().join(","), "3,2,1");
});

testCase(9, function () {
checkEval(new Uint8Array([1, 2, 3]).toReversed().join(","), "3,2,1");
});

testCase(10, function () {
checkEval(new Uint8Array([1, 2, 3]).with(1, 9).join(","), "1,9,3");
});

testCase(11, function () {
checkEval(String(new Uint8Array([1, 2, 3]).at(-1)), "3");
});

testCase(12, function () {
checkEval(new Uint8Array([1, 2, 3, 4]).copyWithin(0, 2).join(","), "3,4,3,4");
});

testCase(13, function () {
checkEval(String(new Uint8Array([1, 2, 3]).lastIndexOf(3)), "2");
});

testCase(14, function () {
checkEval(String(new Uint8Array([1, 2, 3]).findLast(x => x < 3)), "2");
});

testCase(15, function () {
checkEval(new Uint8Array([10, 9]).sort().join(","), "9,10");
});

testCase(16, function () {
checkEval([10, 9].sort().join(","), "10,9");
});

testCase(17, function () {
checkEval(new Uint8Array([10, 9]).toSorted().join(","), "9,10");
});

testCase(18, function () {
checkEval(Uint8Array.from([1, 2]).join(","), "1,2");
});

testCase(19, function () {
checkEval(Uint8Array.from([1, 2], x => x * 3).join(","), "3,6");
});

testCase(20, function () {
checkEval(Uint8Array.of(1, 2).join(","), "1,2");
});

testCase(21, function () {
checkEval(String(Uint8Array.from([1]) instanceof Uint8Array), "true");
});

testCase(22, function () {
checkEval(Array.from(new Uint8Array([1, 2]).entries()).length + "", "2");
});

testCase(23, function () {
checkEval(Array.from(new Uint8Array([1, 2]).keys()).join(","), "0,1");
});

testCase(24, function () {
checkEval(Array.from(new Uint8Array([1, 2]).values()).join(","), "1,2");
});

testCase(25, function () {
checkEval(Object.keys(new Uint8Array([1, 2])).join(","), "0,1");
});

testCase(26, function () {
checkEval(Object.getOwnPropertyNames(new Uint8Array([1, 2])).join(","), "0,1");
});

testCase(27, function () {
checkEval(JSON.stringify(Object.getOwnPropertyDescriptor(new Uint8Array([7]), "0")), "{\"value\":7,\"writable\":true,\"enumerable\":true,\"configurable\":true}");
});

testCase(28, function () {
checkEval(JSON.stringify(new Uint8Array([1, 2])), "{\"0\":1,\"1\":2}");
});

testCase(29, function () {
checkEval(Object.prototype.toString.call(new Uint8Array(1)), "[object Uint8Array]");
});

testCase(30, function () {
checkEval(Object.prototype.toString.call(new Float64Array(1)), "[object Float64Array]");
});

;__ce.end(undefined);
