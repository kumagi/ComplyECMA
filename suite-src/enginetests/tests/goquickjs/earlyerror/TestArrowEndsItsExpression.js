/*---
description: go-quickjs TestArrowEndsItsExpression
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("try { String(eval(\"var f = () =\\u003e {}\\n[\\\"a\\\"] = 1\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(1, function () {
checkEval((0, eval)("try { String(eval(\"var f = () =\\u003e {}\\n[1, 2]\\ntypeof f\")) } catch (e) { e.constructor.name }"), "function");
});

testCase(2, function () {
checkEval((0, eval)("try { String(eval(\"var f = () =\\u003e {}\\n(1)\\ntypeof f\")) } catch (e) { e.constructor.name }"), "function");
});

testCase(3, function () {
checkEval((0, eval)("try { String(eval(\"var f = () =\\u003e {}\\n`t`\\ntypeof f\")) } catch (e) { e.constructor.name }"), "function");
});

testCase(4, function () {
checkEval((0, eval)("try { String(eval(\"var f = () =\\u003e {}\\n/x/g.flags\")) } catch (e) { e.constructor.name }"), "g");
});

testCase(5, function () {
checkEval((0, eval)("try { String(eval(\"var f = async () =\\u003e {}\\n(1)\\ntypeof f\")) } catch (e) { e.constructor.name }"), "function");
});

testCase(6, function () {
checkEval((0, eval)("try { String(eval(\"var f = x =\\u003e {}\\n(1)\\ntypeof f\")) } catch (e) { e.constructor.name }"), "function");
});

testCase(7, function () {
checkEval((0, eval)("try { String(eval(\"var f = () =\\u003e {}\\n.x\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(8, function () {
checkEval((0, eval)("try { String(eval(\"var f = () =\\u003e {}\\n?.x\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(9, function () {
checkEval((0, eval)("try { String(eval(\"var f = () =\\u003e {}\\n++f\")) } catch (e) { e.constructor.name }"), "NaN");
});

testCase(10, function () {
checkEval((0, eval)("try { String(eval(\"var f = () =\\u003e {}[1]\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(11, function () {
checkEval((0, eval)("try { String(eval(\"var f = () =\\u003e {}(1)\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(12, function () {
checkEval((0, eval)("try { String(eval(\"var f = () =\\u003e {}.x\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(13, function () {
checkEval((0, eval)("try { String(eval(\"var f = () =\\u003e {}`t`\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(14, function () {
checkEval((0, eval)("try { String(eval(\"var f = () =\\u003e {}++\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(15, function () {
checkEval((0, eval)("try { String(eval(\"var f = () =\\u003e {} ? 1 : 2\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(16, function () {
checkEval((0, eval)("try { String(eval(\"var f = () =\\u003e {} + 1\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(17, function () {
checkEval((0, eval)("try { String(eval(\"var f = () =\\u003e {} in {}\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(18, function () {
checkEval((0, eval)("try { String(eval(\"var f = () =\\u003e {} instanceof Object\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(19, function () {
checkEval((0, eval)("try { String(eval(\"var f = async () =\\u003e {} + 1\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(20, function () {
checkEval((0, eval)("try { String(eval(\"var f = new () =\\u003e {}\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(21, function () {
checkEval((0, eval)("try { String(eval(\"var f = new async () =\\u003e {}\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(22, function () {
checkEval((0, eval)("try { String(eval(\"var g = x =\\u003e x\\n(1)\\ng(String)\")) } catch (e) { e.constructor.name }"), "1");
});

testCase(23, function () {
checkEval((0, eval)("try { String(eval(\"var g = x =\\u003e x\\n[0]\\ng([7])\")) } catch (e) { e.constructor.name }"), "7");
});

testCase(24, function () {
checkEval((0, eval)("try { String(eval(\"(() =\\u003e 1)()\")) } catch (e) { e.constructor.name }"), "1");
});

testCase(25, function () {
checkEval((0, eval)("try { String(eval(\"(() =\\u003e {})\\n(1)\")) } catch (e) { e.constructor.name }"), "undefined");
});

testCase(26, function () {
checkEval((0, eval)("try { String(eval(\"var f = () =\\u003e {}, g = 2; typeof f + g\")) } catch (e) { e.constructor.name }"), "function2");
});

testCase(27, function () {
checkEval((0, eval)("try { String(eval(\"[() =\\u003e {}, 1].length\")) } catch (e) { e.constructor.name }"), "2");
});

;__ce.end(undefined);
