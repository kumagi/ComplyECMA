/*---
description: njs unit::Object_isSealed
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([undefined, null, false, NaN, '', Symbol()].every((x) => Object.isSealed(x)), "true");
});

testCase(1, function () {
checkEval([[], {}].every((x) => Object.isSealed(Object.preventExtensions(x))), "true");
});

testCase(2, function () {
checkEval([{a:1}, [1,2], function() {}, new Date(''), new RegExp('')].every((x) => !Object.isSealed(x)), "true");
});

testCase(3, function () {
checkEval(Object.isSealed(), "true");
});

testCase(4, function () {
checkEval(Object.isSealed(Object.defineProperties({}, {a:{value:1}})), "false");
});

testCase(5, function () {
var o = Object.defineProperties({}, {a:{}, b:{}});o = Object.preventExtensions(o);checkEval(Object.isSealed(o), "true");
});

testCase(6, function () {
var o = Object.defineProperties({}, {a:{}, b:{writable:1}});o = Object.preventExtensions(o);checkEval(Object.isSealed(o), "true");
});

testCase(7, function () {
var o = Object.defineProperties({}, {a:{writable:1}});o = Object.preventExtensions(o);checkEval(Object.isSealed(o), "true");
});

testCase(8, function () {
var o = Object.defineProperties({}, {a:{configurable:1}});o = Object.preventExtensions(o);checkEval(Object.isSealed(o), "false");
});

;__ce.end(undefined);
