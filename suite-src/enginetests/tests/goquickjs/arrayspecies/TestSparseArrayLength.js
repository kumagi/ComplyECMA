/*---
description: go-quickjs TestSparseArrayLength
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = []; a.length = 4294967295; checkEval(String(a.length), "4294967295");
});

testCase(1, function () {
checkEval(String(new Array(4294967295).length), "4294967295");
});

testCase(2, function () {
var a = [1]; a.length = 100000; checkEval(String(a.length), "100000");
});

testCase(3, function () {
var a = [1]; a.length = 100000; checkEval(String(a.hasOwnProperty(50000)), "false");
});

testCase(4, function () {
var a = []; a[1000000] = 1; checkEval(String(a.length), "1000001");
});

testCase(5, function () {
var a = [1, 2, 3]; delete a[2]; checkEval(String(a.length), "3");
});

testCase(6, function () {
var a = [1, 2, 3]; a.length = 1; checkEval(a.join(","), "1");
});

testCase(7, function () {
var a = []; a.length = 5; a.length = 0; checkEval(String(a.length), "0");
});

testCase(8, function () {
var a = []; a.length = 5; checkEval(String(Object.keys(a).length), "0");
});

testCase(9, function () {
var a = [1, 2]; Object.freeze(a); checkEval(String(a.length), "2");
});

;__ce.end(undefined);
