/*---
description: njs unit::Object_seal
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([undefined, null, false, NaN, '', Symbol()].every((x) => Object.is(Object.seal(x), x)), "true");
});

testCase(1, function () {
checkEval(Object.seal(), "undefined");
});

testCase(2, function () {
checkThrows("TypeError", function () {
Object.seal([1]).pop()
});
});

testCase(3, function () {
var a = Object.seal([1]); a[0] = 2; checkEval(a, "2");
});

testCase(7, function () {
var o = Object.seal({a:1}); o.a = 2; checkEval(o.a, "2");
});

testCase(11, function () {
var o = Object.seal({a:{b:1}}); o.a.b = 2; checkEval(o.a.b, "2");
});

;__ce.end(undefined);
