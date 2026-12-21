/*---
description: go-quickjs TestArrayHoles
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(1 in [1, , 3]), "false");
});

testCase(1, function () {
checkEval(String(0 in [1, , 3]), "true");
});

testCase(2, function () {
checkEval(JSON.stringify(Object.keys([1, , 3])), "[\"0\",\"2\"]");
});

testCase(3, function () {
checkEval(String([1, , 3].length), "3");
});

testCase(4, function () {
var n = 0; [1, , 3].forEach(() => n++); checkEval(String(n), "2");
});

testCase(5, function () {
var n = 0; [1, , 3].map(() => n++); checkEval(String(n), "2");
});

testCase(6, function () {
checkEval(String([1, , 3].filter(() => true).length), "2");
});

testCase(7, function () {
var n = 0; [1, , 3].find(() => { n++; return false; }); checkEval(String(n), "3");
});

testCase(8, function () {
Array.prototype[1] = "proto"; checkEval([1, , 3].join("-"), "1-proto-3");
});

testCase(9, function () {
Array.prototype[1] = "proto"; checkEval(String([1, , 3].includes("proto")), "true");
});

testCase(10, function () {
var a = new Array(3); checkEval(String(0 in a) + "," + a.length, "false,3");
});

testCase(11, function () {
var a = []; a[2] = 1; checkEval(JSON.stringify(Object.keys(a)), "[\"2\"]");
});

;__ce.end(undefined);
