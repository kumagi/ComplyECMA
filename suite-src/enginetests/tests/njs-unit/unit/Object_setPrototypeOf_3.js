/*---
description: njs unit::Object_setPrototypeOf_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Object.getOwnPropertyDescriptor({}, 'a'), "undefined");
});

testCase(1, function () {
checkEval(Object.getOwnPropertyDescriptor(Object.create({a:1}), 'a'), "undefined");
});

testCase(2, function () {
checkEval(Object.getOwnPropertyDescriptor([3,4], '1').value, "4");
});

testCase(3, function () {
checkEval(Object.getOwnPropertyDescriptor([3,4], 1).value, "4");
});

testCase(4, function () {
checkEval(Object.getOwnPropertyDescriptor([], 'length').value, "0");
});

testCase(5, function () {
checkEval(Object.getOwnPropertyDescriptor([], '0'), "undefined");
});

testCase(6, function () {
checkEval(Object.getOwnPropertyDescriptor([1,2], '1').value, "2");
});

testCase(7, function () {
checkEval(Object.getOwnPropertyDescriptor([1,2], new String('1')).value, "2");
});

testCase(8, function () {
checkEval(Object.getOwnPropertyDescriptor({undefined:1}, void 0).value, "1");
});

testCase(9, function () {
checkEval(Object.getOwnPropertyDescriptor([1,2], 1).value, "2");
});

testCase(10, function () {
checkEval(Object.getOwnPropertyDescriptor([1,,,3], '1'), "undefined");
});

testCase(11, function () {
checkEval(Object.getOwnPropertyDescriptor([1,2], '3'), "undefined");
});

testCase(12, function () {
checkEval(JSON.stringify(Object.getOwnPropertyDescriptor([3,4], 'length')), "{\"value\":2,\"writable\":true,\"enumerable\":false,\"configurable\":false}");
});

testCase(13, function () {
checkEval(Object.getOwnPropertyDescriptor(Array.of, 'length').value, "0");
});

testCase(14, function () {
checkEval(Object.getOwnPropertyDescriptor('αβγδ', '1').value, "β");
});

;__ce.end(undefined);
