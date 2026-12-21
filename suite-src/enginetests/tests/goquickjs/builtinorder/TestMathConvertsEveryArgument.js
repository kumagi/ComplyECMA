/*---
description: go-quickjs TestMathConvertsEveryArgument
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var n = 0
		  Math.max(NaN, {valueOf: function () { n++; return 1 }})
		  checkEval(String(n), "1");
});

testCase(1, function () {
var n = 0
		  Math.min(NaN, {valueOf: function () { n++; return 1 }})
		  checkEval(String(n), "1");
});

testCase(2, function () {
var seen = []
		  Math.max({valueOf: function () { seen.push(1); return 1 }},
		           {valueOf: function () { seen.push(2); return 2 }})
		  checkEval(seen.join(","), "1,2");
});

testCase(3, function () {
checkEval(String(Math.max(1, NaN, 2)), "NaN");
});

testCase(4, function () {
checkEval(String(Math.max(-0, 0)) + "," + String(1 / Math.max(-0, 0)), "0,Infinity");
});

testCase(5, function () {
checkEval(String(1 / Math.min(-0, 0)), "-Infinity");
});

testCase(6, function () {
checkEval([Math.max(), Math.min()].join(","), "-Infinity,Infinity");
});

;__ce.end(undefined);
