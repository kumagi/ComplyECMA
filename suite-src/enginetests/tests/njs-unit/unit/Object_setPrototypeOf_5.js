/*---
description: njs unit::Object_setPrototypeOf_5
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {}; o[void 0] = 'a'; checkEval(Object.getOwnPropertyDescriptor(o, undefined).value, "a");
});

testCase(1, function () {
checkThrows("TypeError", function () {
Object.getOwnPropertyDescriptors()
});
});

testCase(2, function () {
checkEval(typeof Object.getOwnPropertyDescriptors(1), "object");
});

testCase(3, function () {
checkEval(Object.keys(Object.getOwnPropertyDescriptors([])), "length");
});

testCase(4, function () {
checkEval(Object.getOwnPropertyDescriptors(function(a,b,c) {}).length.value, "3");
});

testCase(5, function () {
checkEval(Object.values(Object.getOwnPropertyDescriptors('abc')).reduce(function(a, x) { return a += x.value; }, ''), "abc3");
});

testCase(6, function () {
checkThrows("TypeError", function () {
Object.getOwnPropertyNames()
});
});

testCase(7, function () {
checkEval(Array.isArray(Object.getOwnPropertyNames({})), "true");
});

testCase(8, function () {
checkEval(Object.getOwnPropertyNames({a:1, b:1, c:1}), "a,b,c");
});

testCase(9, function () {
checkEval(Object.getOwnPropertyNames(Object.defineProperty({a:1}, 'b', {})), "a,b");
});

testCase(10, function () {
checkEval(Object.getOwnPropertyNames(Object.defineProperty([], 'b', {})), "length,b");
});

testCase(11, function () {
checkEval(Object.getOwnPropertyNames(Object.defineProperty(new String(), 'b', {})), "length,b");
});

testCase(12, function () {
checkEval(Object.getOwnPropertyNames([1,2,3]), "0,1,2,length");
});

testCase(13, function () {
checkEval(Object.getOwnPropertyNames('abc'), "0,1,2,length");
});

testCase(14, function () {
checkEval(Object.getOwnPropertyNames(function() {}), "length,name,prototype");
});

;__ce.end(undefined);
