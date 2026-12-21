/*---
description: go-quickjs TestTypedArraySpecies
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class A extends Uint8Array {} checkEval(String(new A([1, 2]).slice(0) instanceof A), "true");
});

testCase(1, function () {
class A extends Uint8Array {} checkEval(String(new A([1, 2]).map(x => x) instanceof A), "true");
});

testCase(2, function () {
class A extends Uint8Array {}
		  checkEval(String(new A([1, 2]).filter(() => true) instanceof A), "true");
});

testCase(3, function () {
class A extends Uint8Array {} var s = new A([1, 2, 3]).subarray(1);
		  checkEval([s instanceof A, s.length].join(","), "true,2");
});

testCase(4, function () {
var a = new Uint8Array([1, 2, 3]); var s = a.subarray(1); s[0] = 9;
		  checkEval([a[1], s.buffer === a.buffer].join(","), "9,true");
});

testCase(5, function () {
var a = new Uint8Array([1, 2, 3]); var s = a.slice(1); s[0] = 9;
		  checkEval([a[1], s.buffer === a.buffer].join(","), "2,false");
});

testCase(6, function () {
checkEval(new Uint8Array([1, 2, 3]).slice(1).join(","), "2,3");
});

testCase(7, function () {
checkEval(new Uint8Array([1, 2, 3]).map(x => x * 2).join(","), "2,4,6");
});

testCase(8, function () {
checkEval(new Uint8Array([1, 2, 3]).filter(x => x > 1).join(","), "2,3");
});

testCase(9, function () {
checkEval(new Uint8Array([1, 2, 3]).subarray(1).join(","), "2,3");
});

testCase(10, function () {
checkEval(String(new Uint8Array([1, 2]).slice(0) instanceof Uint8Array), "true");
});

testCase(11, function () {
checkThrows("TypeError", function () {
var a = new Uint8Array([1, 2]); a.constructor = {[Symbol.species]: BigInt64Array};
		 a.slice(0)
});
});

testCase(12, function () {
checkThrows("TypeError", function () {
var a = new BigInt64Array([1n]); a.constructor = {[Symbol.species]: Uint8Array};
		 a.map(x => x)
});
});

testCase(13, function () {
checkThrows("TypeError", function () {
var a = new Uint8Array([1, 2]); a.constructor = {[Symbol.species]: Array};
		 a.slice(0)
});
});

testCase(14, function () {
checkThrows("TypeError", function () {
var a = new Uint8Array([1, 2, 3]);
		 a.constructor = {[Symbol.species]: function () { return new Uint8Array(1); }};
		 a.slice(0)
});
});

testCase(15, function () {
checkThrows("TypeError", function () {
var a = new Uint8Array([1, 2]); a.constructor = {[Symbol.species]: 1}; a.slice(0)
});
});

;__ce.end(undefined);
