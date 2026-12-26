/*---
description: njs unit::Object_freeze
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([undefined, null, false, NaN, '', Symbol()].every((x) => Object.is(Object.freeze(x), x)), "true");
});

testCase(1, function () {
checkThrows("TypeError", function () {
Object.freeze([1]).pop()
});
});

testCase(6, function () {
checkThrows("TypeError", function () {
Object.defineProperty(Object.freeze({}), 'b', {})
});
});

testCase(7, function () {
checkThrows("TypeError", function () {
Object.defineProperties(Object.freeze({}), {b:{}})
});
});

testCase(8, function () {
checkEval(Object.freeze(), "undefined");
});

testCase(13, function () {
var o = Object.freeze({a:{b:1}}); o.a.b = 2; checkEval(o.a.b, "2");
});

testCase(14, function () {
checkEval(Object.defineProperty([1,2], 'a', {value:1}).a, "1");
});

;__ce.end(undefined);
