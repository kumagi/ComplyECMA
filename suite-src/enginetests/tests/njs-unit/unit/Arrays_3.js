/*---
description: njs unit::Arrays_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var go = {}, gp = go;go.x = new Function('go = {}; return 5')();checkEval([gp.x, String(go.x)], "5,undefined");
});

testCase(1, function () {
var a = [ 1, 2, 3 ]; a[-1] = 4; checkEval(a + a[-1], "1,2,34");
});

testCase(2, function () {
var a = [ 1, 2, 3 ]; a[4294967295] = 4; checkEval(a + a[4294967295], "1,2,34");
});

testCase(3, function () {
var a = [ 1, 2, 3 ]; a[4294967296] = 4; checkEval(a + a[4294967296], "1,2,34");
});

testCase(4, function () {
checkEval(evalText("var x = []; var k = 1;for (var i = 0; i < 32; i++) { k = k * 2; x[k - 2] = k; };k = 1; for (i = 0; i < 32; i++) { k = k * 2; if (x[k - 2] != k) { throw 'error'; } }"), "undefined");
});

testCase(5, function () {
checkEval(delete[]['4e9'], "true");
});

testCase(6, function () {
var n = 1, a = [ n += 1 ]; checkEval(a, "2");
});

testCase(7, function () {
var a = 1; checkEval(a = [a, 2], "1,2");
});

testCase(8, function () {
var a; checkEval(a = [(a = 1, 2)], "2");
});

testCase(9, function () {
var i = 0; checkEval([i++, i++, i++], "0,1,2");
});

testCase(10, function () {
var a = [, 1, , 2, ,];checkEval([a.length, Object.keys(a).length, 0 in a, 4 in a], "5,2,false,false");
});

testCase(11, function () {
var a = 1; a += [(a = 5, 1)][0]; checkEval(a, "2");
});

testCase(12, function () {
checkThrows("SyntaxError", "var a = [ 1, 2; 3 ]; a[0] + a[1] + a[2]");
});

testCase(13, function () {
var a = [ 1, 2, 3 ]; checkEval(a[0] +' '+ a[1] +' '+ a[2] +' '+ a[3], "1 2 3 undefined");
});

testCase(14, function () {
var a = [ 5, 6, 7 ]; checkEval(a['1'], "6");
});

;__ce.end(undefined);
