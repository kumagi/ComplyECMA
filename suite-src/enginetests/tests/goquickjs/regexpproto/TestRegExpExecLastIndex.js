/*---
description: go-quickjs TestRegExpExecLastIndex
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var gets = 0
		  var counter = {valueOf() { gets++; return 0 }}
		  var r = /a/
		  r.lastIndex = counter
		  checkEval(String(r.exec("nbc")) + "," + (r.lastIndex === counter) + "," + gets, "null,true,1");
});

testCase(1, function () {
var r = /a/g; r.lastIndex = 3; r.exec("bbb"); checkEval(String(r.lastIndex), "0");
});

testCase(2, function () {
var r = /b/g; checkEval(r.exec("bbb")[0] + "," + r.lastIndex, "b,1");
});

testCase(3, function () {
var r = /(?:ab|cd)\d?/g
		  r.lastIndex = -1
		  checkEval(r.exec("aacd22 ")[0] + "," + r.lastIndex, "cd2,5");
});

testCase(4, function () {
var r = /a/; r.lastIndex = 3; r.exec("bba"); checkEval(String(r.lastIndex), "3");
});

;__ce.end(undefined);
