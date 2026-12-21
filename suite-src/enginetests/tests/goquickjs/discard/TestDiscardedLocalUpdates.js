/*---
description: go-quickjs TestDiscardedLocalUpdates
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () { var i = 0; i++; return i })(), "1");
});

testCase(1, function () {
checkEval((function () { var i = 0; i--; return i })(), "-1");
});

testCase(2, function () {
checkEval((function () { let i = 0; i++; return i })(), "1");
});

testCase(3, function () {
checkEval((function () { var i = 0; for (var n = 0; n < 5; n++) i++; return i })(), "5");
});

testCase(4, function () {
checkEval((function (a) { a++; return a })(1), "2");
});

testCase(5, function () {
checkEval((function () { var s = "5"; s++; return typeof s + ":" + s })(), "number:6");
});

testCase(6, function () {
checkEval((function () { var s = "x"; s++; return String(s) })(), "NaN");
});

testCase(7, function () {
checkEval((function () { var b = 1n; b++; return typeof b + ":" + b })(), "bigint:2");
});

testCase(8, function () {
checkEval((function () { var b = 1n; b--; return String(b) })(), "0");
});

testCase(9, function () {
checkEval((function () { var o = {valueOf() { return 7 }}; o++; return o })(), "8");
});

testCase(10, function () {
checkEval((function () { var u; u++; return String(u) })(), "NaN");
});

testCase(11, function () {
checkEval((function () { var n = null; n++; return n })(), "1");
});

testCase(12, function () {
checkEval((function () { var t = true; t++; return t })(), "2");
});

testCase(13, function () {
checkEval((function () { var a = []; a++; return a })(), "1");
});

testCase(14, function () {
checkEval((function () { var s = Symbol()
		    try { s++; return "no throw" } catch (e) { return e.constructor.name }
		  })(), "TypeError");
});

testCase(15, function () {
checkEval((function () { var o = {valueOf() { throw new RangeError() }}
		    try { o++; return "no throw" } catch (e) { return e.constructor.name }
		  })(), "RangeError");
});

testCase(16, function () {
checkEval((function () { const c = 1
		    try { c++; return "no throw" } catch (e) { return e.constructor.name }
		  })(), "TypeError");
});

testCase(17, function () {
checkEval((function () {
		    try { x++; let x; return "no throw" } catch (e) { return e.constructor.name }
		  })(), "ReferenceError");
});

testCase(18, function () {
checkEval((function () { var o = {v: 1}; var v = 9; with (o) { v++ }; return o.v + "," + v })(), "2,9");
});

testCase(19, function () {
checkEval((function () { var n = 0; var bump = () => { n++ }; bump(); bump(); return n })(), "2");
});

testCase(20, function () {
checkEval((function () { var fs = []
		    for (let i = 0; i < 3; i++) fs.push(() => i)
		    return fs.map(f => f()).join()
		  })(), "0,1,2");
});

testCase(21, function () {
checkEval((function (a) { a++; return arguments[0] })(1), "2");
});

testCase(22, function () {
checkEval((function (a) { "use strict"; a++; return arguments[0] })(1), "1");
});

testCase(23, function () {
checkEval((function (a) { arguments[0]++; return a })(1), "2");
});

testCase(24, function () {
checkEval((function () { var i = 0; var r = i++; return r + "," + i })(), "0,1");
});

testCase(25, function () {
checkEval((function () { var i = 0; var r = ++i; return r + "," + i })(), "1,1");
});

testCase(26, function () {
checkEval((function () { var i = 0; return [i++, i++, i].join() })(), "0,1,2");
});

;__ce.end(undefined);
