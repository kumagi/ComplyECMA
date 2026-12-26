/*---
description: njs unit::global_this
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(this, "[object global]");
});

testCase(1, function () {
checkEval(Object.getOwnPropertyDescriptor(this, 'NaN').value, "NaN");
});

testCase(2, function () {
checkEval(Object.getOwnPropertyDescriptors(this).NaN.value, "NaN");
});

testCase(3, function () {
checkEval(Object.getOwnPropertyNames(this).includes('NaN'), "true");
});

testCase(4, function () {
this.a = 1; checkEval(this.a, "1");
});

testCase(5, function () {
this.a = 1; checkEval(a, "1");
});

testCase(6, function () {
this.a = 1; a = 3; checkEval(this.a, "3");
});

testCase(7, function () {
this.a = 1; ++a; checkEval(this.a, "2");
});

testCase(8, function () {
this.a = 1; a += 3; checkEval(this.a, "4");
});

testCase(9, function () {
var b=11;var t = function () {b += 5; return b};checkEval(t() === 16 && b === 16 && this.b === 16, "true");
});

testCase(10, function () {
this.c=15;var t = function () {c += 5; return c};checkEval(t() === 20 && c === 20 && this.c === 20, "true");
});

testCase(12, function () {
this.a = 2; this.b = 3; checkEval(a * b - a, "4");
});

testCase(13, function () {
checkThrows("TypeError", function () {
this.a = 1; a()
});
});

testCase(14, function () {
this.a = ()=>1; checkEval(a(), "1");
});

;__ce.end(undefined);
