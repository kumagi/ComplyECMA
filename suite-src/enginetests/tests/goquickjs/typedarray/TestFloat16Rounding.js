/*---
description: go-quickjs TestFloat16Rounding
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(Math.f16round(2.980232238769532e-8)), "5.960464477539063e-8");
});

testCase(1, function () {
checkEval(String(Math.f16round(2.9802322387695312e-8)), "0");
});

testCase(2, function () {
checkEval(String(Math.f16round(5.960464477539063e-8)), "5.960464477539063e-8");
});

testCase(3, function () {
var a = new Float16Array(1); a[0] = 2.980232238769532e-8; checkEval(String(a[0]), "5.960464477539063e-8");
});

testCase(4, function () {
checkEval(String(Math.f16round(1.337)), "1.3369140625");
});

testCase(5, function () {
checkEval(String(Math.f16round(0.1)), "0.0999755859375");
});

testCase(6, function () {
checkEval(String(Math.f16round(65504)), "65504");
});

testCase(7, function () {
checkEval(String(Math.f16round(65520)), "Infinity");
});

testCase(8, function () {
checkEval(String(Math.f16round(-65520)), "-Infinity");
});

testCase(9, function () {
checkEval(String(Math.f16round(1e-10)), "0");
});

testCase(10, function () {
checkEval(String(Math.f16round(NaN)), "NaN");
});

testCase(11, function () {
checkEval(String(Math.f16round(Infinity)), "Infinity");
});

testCase(12, function () {
checkEval(Object.is(Math.f16round(-0), -0), "true");
});

testCase(13, function () {
checkEval(new Float16Array([1.5, 2.5, -1.5]).join(), "1.5,2.5,-1.5");
});

;__ce.end(undefined);
