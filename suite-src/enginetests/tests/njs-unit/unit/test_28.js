/*---
description: njs unit::test_28
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Array.of(undefined,1), ",1");
});

testCase(1, function () {
checkEval(Array.of(NaN,-1,{}), "NaN,-1,[object Object]");
});

testCase(2, function () {
var a = [1,2,3]; checkEval(a.concat(4, [5, 6, 7], 8), "1,2,3,4,5,6,7,8");
});

testCase(3, function () {
var a = []; a[100] = a.length; checkEval(a[100] +' '+ a.length, "0 101");
});

testCase(4, function () {
var a = [1,2]; a[100] = 100; checkEval(a[100] +' '+ a.length, "100 101");
});

testCase(5, function () {
var a = []; Object.defineProperty(a, 'length', {writable:0});checkEval(Object.getOwnPropertyDescriptor(a, 'length').writable, "false");
});

testCase(6, function () {
checkThrows("TypeError", function () {
var a = []; Object.defineProperty(a, 'length', {writable:0});Object.defineProperty(a, 'length', {writable:true})
});
});

testCase(7, function () {
checkThrows("TypeError", function () {
var a = [0,1]; Object.defineProperty(a, 'length', {writable: false}); Object.defineProperty(a, 'length', {value:12})
});
});

testCase(8, function () {
var a = [0,1]; Object.defineProperty(a, 'length', {writable: false}); Object.defineProperty(a, 'length', {value:2}); checkEval(a.length, "2");
});

testCase(10, function () {
checkEval([1, 2, 3, 4, 5].copyWithin(0, 3), "4,5,3,4,5");
});

testCase(11, function () {
checkEval([1, 2, 3, 4, 5].copyWithin(0, 3, 4), "4,2,3,4,5");
});

testCase(12, function () {
checkEval([1, 2, 3, 4, 5].copyWithin(0, -2, -1), "4,2,3,4,5");
});

testCase(13, function () {
checkEval([1, 2, 3, 4, 5].copyWithin(100, 200, 500), "1,2,3,4,5");
});

testCase(14, function () {
checkEval([0, 1, , , 1].copyWithin(0, 1, 4), "1,,,,1");
});

;__ce.end(undefined);
