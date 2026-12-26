/*---
description: njs unit::test_26
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var x = { a: 1 }; checkEval(x.a, "1");
});

testCase(1, function () {
var a = { x:1 }; var b = { y:2 }; a.x = b.y; checkEval(a.x, "2");
});

testCase(2, function () {
var a = { x:1 }; var b = { y:2 }; var c; checkEval(c = a.x = b.y, "2");
});

testCase(3, function () {
var a = { x:1 }; var b = { y:2 }; var c = a.x = b.y; checkEval(c, "2");
});

testCase(4, function () {
var a = { x:1 }; var b = { y:2 }; checkEval(a.x = b.y, "2");
});

testCase(5, function () {
var a = { x:1 }; var b = a.x = 1 + 2; checkEval(a.x +' '+ b, "3 3");
});

testCase(6, function () {
var a = { x:1 }; var b = { y:2 }; var c = {};c.x = a.x = b.y; checkEval(c.x, "2");
});

testCase(7, function () {
var y = 2, x = { a:1, b: y + 5, c:3 };checkEval(x.a +' '+ x.b +' '+ x.c, "1 7 3");
});

testCase(8, function () {
var x = { a: 1, b: { a:2, c:5 } };checkEval(x.a +' '+ x.b.a +' '+ x.b.c, "1 2 5");
});

testCase(9, function () {
var y = 5, x = { a:y }; checkEval(x.a, "5");
});

testCase(10, function () {
checkThrows("SyntaxError", "var x = { a: 1; b: 2 }");
});

testCase(11, function () {
checkThrows("TypeError", function () {
var x = { a: 1, b: x.a }
});
});

testCase(12, function () {
var a = { b: 2 }; checkEval(a.b += 1, "3");
});

testCase(13, function () {
var o = {a:1}, c = o; o.a = o = {b:5};checkEval(o.a +' '+ o.b +' '+ c.a.b, "undefined 5 5");
});

testCase(14, function () {
var y = { a: 2 }, x = { a: 1, b: y.a }; checkEval(x.a +' '+ x.b, "1 2");
});

;__ce.end(undefined);
