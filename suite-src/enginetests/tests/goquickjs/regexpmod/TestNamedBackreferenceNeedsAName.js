/*---
description: go-quickjs TestNamedBackreferenceNeedsAName
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String("x".split(/\k<x>/)), "x");
});

testCase(1, function () {
checkEval(String(/\k<x>/.test("k<x>")), "true");
});

testCase(2, function () {
checkEval(String(/\k/.test("k")), "true");
});

testCase(3, function () {
checkEval(String(/(?<a>x)\k<a>/.test("xx")), "true");
});

testCase(4, function () {
checkEval(String(/(?<a>x)\k<a>/.test("xy")), "false");
});

testCase(5, function () {
checkEval((0, eval)("try { String(eval(\"/\\\\k<a>/u.test('x')\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(6, function () {
checkEval((0, eval)("try { String(eval(\"/(?<a>x)\\\\k<b>/.test('x')\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

;__ce.end(undefined);
