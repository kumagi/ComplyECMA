/*---
description: go-quickjs TestLargeArrayIndices
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = []; a[4294967294] = 2; checkEval(String(a.length), "4294967295");
});

testCase(1, function () {
var a = []; a[4294967294] = 2; checkEval(String(a[4294967294]), "2");
});

testCase(2, function () {
var a = []; a[2147483648] = 7
		  checkEval(a.length + "," + a[2147483648] + "," + Object.keys(a).join(), "2147483649,7,2147483648");
});

testCase(3, function () {
var a = []; a[3000000000] = 2; checkEval(String(a.length), "3000000001");
});

testCase(4, function () {
var a = []; a[4294967295] = 7
		  checkEval(a.length + "," + Object.keys(a).join(), "0,4294967295");
});

testCase(5, function () {
var a = [1]; a[4294967294] = 2; a[3] = 9
		  checkEval(Object.keys(a).join("|"), "0|3|4294967294");
});

testCase(6, function () {
var a = []; a[4294967294] = 2
		  checkEval(Object.getOwnPropertyNames(a).join("|"), "4294967294|length");
});

testCase(7, function () {
var a = []; a[4294967294] = 2; a.length = 0
		  checkEval(String(a[4294967294]) + "," + a.length, "undefined,0");
});

testCase(8, function () {
var a = []; a[4294967294] = 2; delete a[4294967294]
		  checkEval(String(a[4294967294]) + "," + a.length, "undefined,4294967295");
});

testCase(9, function () {
var a = []; a[4294967294] = 2; checkEval(String(a.lastIndexOf(2)), "4294967294");
});

;__ce.end(undefined);
