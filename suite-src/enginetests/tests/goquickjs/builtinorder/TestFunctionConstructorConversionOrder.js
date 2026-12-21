/*---
description: go-quickjs TestFunctionConstructorConversionOrder
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var seen = []
		  var p = {toString: function () { seen.push("p"); return "a" }}
		  var body = {toString: function () { seen.push("body"); return "return a" }}
		  var f = new Function(p, body)
		  checkEval(seen.join(",") + ":" + f(1), "p,body:1");
});

testCase(1, function () {
checkEval((0, eval)("var p = {toString: function () { throw 1 }}\n\t\t  var body = {toString: function () { throw \"body\" }}\n\t\t  try { new Function(p, body) } catch (e) { String(e) }"), "1");
});

testCase(2, function () {
var seen = []
		  var mk = function (s) { return {toString: function () { seen.push(s); return s }} }
		  new Function(mk("a"), mk("b"), mk("return a + b"))
		  checkEval(seen.join(","), "a,b,return a + b");
});

;__ce.end(undefined);
