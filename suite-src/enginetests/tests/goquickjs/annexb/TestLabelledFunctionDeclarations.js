/*---
description: go-quickjs TestLabelledFunctionDeclarations
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () { L: function f() { return 1 } return f() })(), "1");
});

testCase(1, function () {
L: function gl() { return "gl" } checkEval(gl(), "gl");
});

testCase(2, function () {
checkEval((function () { var r = f(); L: M: function f() { return 2 } return r })(), "2");
});

testCase(3, function () {
checkEval((function () { var r; { r = f(); L: function f() { return 3 } } return r + "," + typeof f })(), "3,function");
});

testCase(4, function () {
checkEval((function () { switch (1) { case 1: L: function f() { return 4 } } return f() })(), "4");
});

testCase(5, function () {
checkEval((0, eval)("try { eval(\"{ L: function f() {} let f; }\") } catch (e) { e.name }"), "SyntaxError");
});

;__ce.end(undefined);
