/*---
description: go-quickjs TestArrowIsNotAnOperand
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("var f = function () { return 1 }\n\t\t  try { eval(\"1 + () =\\u003e {}\"); \"ok\" } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(1, function () {
checkEval((0, eval)("var f = function () { return 1 }\n\t\t  try { eval(\"typeof () =\\u003e {}\"); \"ok\" } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(2, function () {
checkEval((0, eval)("var f = function () { return 1 }\n\t\t  try { eval(\"1 + x =\\u003e x\"); \"ok\" } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(3, function () {
checkEval((0, eval)("var f = function () { return 1 }\n\t\t  try { eval(\"1 + async () =\\u003e {}\"); \"ok\" } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(4, function () {
checkEval((0, eval)("var f = function () { return 1 }\n\t\t  try { eval(\"1 + async x =\\u003e x\"); \"ok\" } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(5, function () {
checkEval((0, eval)("var f = function () { return 1 }\n\t\t  try { eval(\"var f = () =\\u003e 1; f()\"); \"ok\" } catch (e) { e.constructor.name }"), "ok");
});

testCase(6, function () {
checkEval((0, eval)("var f = function () { return 1 }\n\t\t  try { eval(\"[() =\\u003e 1][0]()\"); \"ok\" } catch (e) { e.constructor.name }"), "ok");
});

testCase(7, function () {
checkEval((0, eval)("var f = function () { return 1 }\n\t\t  try { eval(\"(() =\\u003e 1)()\"); \"ok\" } catch (e) { e.constructor.name }"), "ok");
});

testCase(8, function () {
checkEval((0, eval)("var f = function () { return 1 }\n\t\t  try { eval(\"f(() =\\u003e 1)\"); \"ok\" } catch (e) { e.constructor.name }"), "ok");
});

testCase(9, function () {
checkEval((0, eval)("var f = function () { return 1 }\n\t\t  try { eval(\"1 + (() =\\u003e 1)()\"); \"ok\" } catch (e) { e.constructor.name }"), "ok");
});

testCase(10, function () {
checkEval((0, eval)("var f = function () { return 1 }\n\t\t  try { eval(\"1 + function () {}\"); \"ok\" } catch (e) { e.constructor.name }"), "ok");
});

;__ce.end(undefined);
