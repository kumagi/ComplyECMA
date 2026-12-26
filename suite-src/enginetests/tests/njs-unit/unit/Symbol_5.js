/*---
description: njs unit::Symbol_5
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
Symbol() + 'abc'
});
});

testCase(1, function () {
checkThrows("TypeError", function () {
Math.min(Symbol())
});
});

testCase(2, function () {
checkThrows("TypeError", function () {
[Symbol(), Symbol()].join()
});
});

testCase(3, function () {
checkEval(Symbol().toString(), "Symbol()");
});

testCase(4, function () {
checkEval(Symbol('desc').toString(), "Symbol(desc)");
});

testCase(5, function () {
checkEval(Symbol('α'.repeat(16)).toString(), "Symbol(αααααααααααααααα)");
});

testCase(6, function () {
checkEval(Symbol(undefined).toString(), "Symbol()");
});

testCase(7, function () {
checkEval(Symbol(null).toString(), "Symbol(null)");
});

testCase(8, function () {
checkEval(Symbol(123).toString(), "Symbol(123)");
});

testCase(9, function () {
checkEval(Symbol(false).toString(), "Symbol(false)");
});

testCase(10, function () {
checkThrows("TypeError", function () {
Symbol(Symbol()).toString()
});
});

testCase(13, function () {
checkEval(Object.getOwnPropertyNames(Symbol).filter((x) => typeof Symbol[x] == 'symbol').map(x => ({ k: x, v: Symbol[x] })).every((x) => 'Symbol(Symbol.' + x.k + ')' == String(x.v)), "true");
});

testCase(14, function () {
checkEval(Symbol.for('desc').toString(), "Symbol(desc)");
});

;__ce.end(undefined);
