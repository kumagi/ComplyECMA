/*---
description: go-quickjs TestDefineAccessorChecksTheFunctionFirst
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var n = 0; var k = {toString: function () { n++; return "x" }}
		  var caught = ""
		  try { ({}).__defineGetter__(k, true) } catch (e) { caught = e.constructor.name }
		  checkEval(caught + "," + n, "TypeError,0");
});

testCase(1, function () {
var n = 0; var k = {toString: function () { n++; return "x" }}
		  var caught = ""
		  try { ({}).__defineSetter__(k, {}) } catch (e) { caught = e.constructor.name }
		  checkEval(caught + "," + n, "TypeError,0");
});

testCase(2, function () {
var o = {}; o.__defineGetter__("x", function () { return 7 }); checkEval(String(o.x), "7");
});

testCase(3, function () {
var o = {}; o.__defineSetter__("x", function (v) { this.v = v }); o.x = 3; checkEval(String(o.v), "3");
});

;__ce.end(undefined);
