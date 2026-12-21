/*---
description: go-quickjs TestLongChains
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = {}; a.b = a; checkEval(new Function("a", "return a" + ".b".repeat(5000))(a) === a, "true");
});

testCase(1, function () {
function f() { return f } checkEval(new Function("f", "return f" + "()".repeat(2000))(f) === f, "true");
});

testCase(2, function () {
var o = [[0]]; o[0] = o; checkEval(new Function("o", "return o" + "[0]".repeat(5000))(o) === o, "true");
});

testCase(3, function () {
function t() { return t } checkEval(new Function("t", "return t" + "\x60\x60".repeat(3000))(t) === t, "true");
});

testCase(4, function () {
var a = {}; a.b = a; checkEval(new Function("a", "return a" + "?.b".repeat(5000) + "?.c?.d")(a), "undefined");
});

testCase(5, function () {
checkEval(eval("(".repeat(1200) + "7" + ")".repeat(1200)), "7");
});

testCase(6, function () {
var a = 1; checkEval(new Function("a", "return a" + "+a".repeat(8999))(a), "9000");
});

testCase(7, function () {
var a = 1; checkEval(new Function("a", "return a" + "+a".repeat(4999) + "+'x'" + "+a".repeat(3))(a), "5000x111");
});

testCase(8, function () {
var a = 1; checkEval(new Function("a", "return a" + "+a".repeat(4999) + "+'x'")(a), "5000x");
});

testCase(9, function () {
var a = "s"; checkEval(new Function("a", "return a" + "+a".repeat(2) + "+''" + "+a".repeat(2))(a), "sssss");
});

testCase(10, function () {
var a = 1; checkEval(new Function("a", "return a" + " && a".repeat(8999))(a), "1");
});

testCase(11, function () {
var a = {}; a.b = a; var f = new Function("a", "return [a" + ".b".repeat(6000) + ", a" + ".b".repeat(6000) + "]");
		  var r = f(a); checkEval(r[0] === a && r[1] === a, "true");
});

;__ce.end(undefined);
