/*---
description: go-quickjs TestTypedArrayCallbackReceivesView
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var seen; new Uint8Array([7]).forEach(function (v, i, a) { seen = a; });
		  checkEval(String(seen instanceof Uint8Array), "true");
});

testCase(1, function () {
var seen; new Uint8Array([7]).map(function (v, i, a) { seen = a; return v; });
		  checkEval(String(seen instanceof Uint8Array), "true");
});

testCase(2, function () {
var seen; new Uint8Array([7]).filter(function (v, i, a) { seen = a; return true; });
		  checkEval(String(seen instanceof Uint8Array), "true");
});

testCase(3, function () {
var seen; new Uint8Array([7]).reduce(function (acc, v, i, a) { seen = a; return acc; }, 0);
		  checkEval(String(seen instanceof Uint8Array), "true");
});

testCase(4, function () {
var seen; new Uint8Array([7]).forEach(function () { seen = this.tag; }, {tag: "t"});
		  checkEval(seen, "t");
});

testCase(5, function () {
var out = []; new Uint8Array([9, 8]).forEach((v, i) => out.push(i + ":" + v));
		  checkEval(out.join(","), "0:9,1:8");
});

testCase(6, function () {
var a = new Uint8Array([7, 8, 9])
		  checkEval(a.filter(function (v) {
		    return arguments[2] === a && arguments[1] === 1 ? 1n : 0n
		  }).join(), "8");
});

testCase(7, function () {
checkEval(new Uint8Array([1, 2, 3]).findLast(x => x < 3) + "", "2");
});

testCase(8, function () {
checkEval(new Uint8Array([1, 2, 3]).findLastIndex(x => x < 3) + "", "1");
});

testCase(9, function () {
checkEval(String(new Uint8Array([]).reduce((a, b) => a, 5)), "5");
});

testCase(10, function () {
checkThrows("TypeError", function () {
new Uint8Array([]).reduce((a, b) => a)
});
});

;__ce.end(undefined);
