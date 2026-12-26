/*---
description: njs unit::test_27
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var y = { a: 1 }, x = { a: y.a++, b: y.a++ }
checkEval(x.a +' '+ x.b +' '+ y.a, "1 2 3");
});

testCase(1, function () {
var a='', o = {a:1, b:2}, p;for (p in o) { a += p +':'+ o[p] +',' } checkEval(a, "a:1,b:2,");
});

testCase(2, function () {
var x = { a: 1 }, b = delete x.a; checkEval(x.a +' '+ b, "undefined true");
});

testCase(3, function () {
checkEval(Array.isArray(), "false");
});

testCase(4, function () {
checkEval(Array.isArray(1), "false");
});

testCase(5, function () {
checkEval(Array.isArray(1) ? 'true' : 'false', "false");
});

testCase(6, function () {
checkEval(Array.isArray([]), "true");
});

testCase(7, function () {
checkEval(Array.isArray([]) ? 'true' : 'false', "true");
});

testCase(9, function () {
function f() {return Array.from(arguments);}; checkEval(f(1,2,3), "1,2,3");
});

testCase(10, function () {
checkEval(Array.from({ length: 5 }, (v, i) => i), "0,1,2,3,4");
});

testCase(11, function () {
const range = (start, stop, step) =>Array.from({ length: (stop - start) / step + 1 }, (_, i) => start + i * step);checkEval(range(1, 10, 2), "1,3,5,7,9");
});

testCase(12, function () {
var a = Array.from.call(Object, { length: 2, 0:7, 1:9 });checkEval([a[0], a[1], Array.isArray(a)], "7,9,false");
});

testCase(13, function () {
checkEval(Array.of(), "");
});

testCase(14, function () {
checkEval(Array.of(1,2,3), "1,2,3");
});

;__ce.end(undefined);
