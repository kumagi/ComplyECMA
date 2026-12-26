/*---
description: njs unit::Object_preventExtensions
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
var o = Object.preventExtensions({a:1});Object.defineProperty(o, 'b', {value:1})
});
});

testCase(1, function () {
checkThrows("TypeError", function () {
var o = Object.preventExtensions({});Object.defineProperty(o, Symbol.unscopables, {})
});
});

testCase(2, function () {
checkThrows("TypeError", function () {
var o = Object.preventExtensions({a:1});Object.defineProperties(o, {b:{value:1}})
});
});

testCase(3, function () {
var o = Object.preventExtensions({a:1}); o.a = 2; checkEval(o.a, "2");
});

testCase(4, function () {
var o = Object.preventExtensions({a:1}); delete o.a; checkEval(o.a, "undefined");
});

testCase(8, function () {
checkEval(Object.preventExtensions(), "undefined");
});

testCase(9, function () {
checkEval(Object.preventExtensions(1), "1");
});

testCase(10, function () {
checkEval(Object.preventExtensions(''), "");
});

testCase(11, function () {
checkEval(Object.isExtensible({}), "true");
});

testCase(12, function () {
checkEval(Object.isExtensible([]), "true");
});

testCase(14, function () {
var arrObj = [1,2];Object.preventExtensions(arrObj); checkEval(arrObj[1] = 1, "1");
});

;__ce.end(undefined);
