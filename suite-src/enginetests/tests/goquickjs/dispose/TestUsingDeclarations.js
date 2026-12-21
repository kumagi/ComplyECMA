/*---
description: go-quickjs TestUsingDeclarations
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var log = []; var res = n => ({[Symbol.dispose]() { log.push(n) }});
		  { using a = res("a"), b = res("b"); log.push("body") }
		  (function () { using c = res("c"); return log.push("return") })();
		  for (var i = 0; i < 2; i++) { using d = res("d" + i); if (i == 0) continue; break }
		  checkEval(log.join(), "body,b,a,return,c,d0,d1");
});

testCase(1, function () {
var log = []; var res = n => ({[Symbol.dispose]() { log.push(n) }});
		  for (using x of [res(1), res(2)]) log.push("it");
		  for (using y = res("y"); log.length < 6; ) log.push(log.length);
		  checkEval(log.join(), "it,1,it,2,4,5,y");
});

testCase(2, function () {
checkEval((0, eval)("try { { using a = {[Symbol.dispose]() { throw 1 }}; throw 2 } } catch (e) { [e.error, e.suppressed].join() }"), "1,2");
});

testCase(3, function () {
checkEval((0, eval)("function f() { using a = {[Symbol.dispose]() { throw \"disposed\" }}; return \"returned\" }\n\t\t  try { f() } catch (e) { e }"), "disposed");
});

testCase(4, function () {
checkEval((0, eval)("{ using a = null, b = undefined } try { { using c = {} } } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(5, function () {
var using = [1, 2], x = 1; checkEval(using[x], "2");
});

testCase(6, function () {
var using = 5; if (true) using
		  ; checkEval(using, "5");
});

testCase(7, function () {
var log = []; var of = [[9], [8], [7]]; for (using of of [0, 1, 2]) log.push(using); checkEval(log.join(), "7");
});

testCase(8, function () {
checkThrows("SyntaxError", "{ using x; }");
});

testCase(9, function () {
checkThrows("SyntaxError", "{ using {x} = null; }");
});

testCase(10, function () {
checkThrows("SyntaxError", "switch (0) { case 0: using x = null; }");
});

testCase(11, function () {
checkThrows("SyntaxError", "if (true) using x = null;");
});

testCase(12, function () {
checkThrows("SyntaxError", "for (using x in {}) {}");
});

testCase(13, function () {
checkThrows("SyntaxError", "for (using x = null of []) {}");
});

testCase(14, function () {
checkThrows("SyntaxError", "using x = null;");
});

testCase(15, function () {
checkThrows("SyntaxError", "{ using let = null; }");
});

;__ce.end(undefined);
