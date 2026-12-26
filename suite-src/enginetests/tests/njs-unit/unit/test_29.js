/*---
description: njs unit::test_29
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([0, 1, 2, 3].copyWithin(0, 1, -10), "0,1,2,3");
});

testCase(1, function () {
var o = [0, 1, , , 1].copyWithin(0, 1, 4); checkEval(typeof o, "object");
});

testCase(2, function () {
checkEval([].copyWithin.call({length: 5, 3: 1}, 0, 3), "[object Object]");
});

testCase(3, function () {
var o = [1, 2, 3, 4]; Object.defineProperties(o, { 5: {value: 'abc'}});checkEval([].copyWithin.call(o, 0, 3, 4), "4,2,3,4,,abc");
});

testCase(4, function () {
var obj = {length: 5, 3: 1}; [].copyWithin.call(obj, 0, 3);checkEval(Object.keys(obj), "0,3,length");
});

testCase(5, function () {
var obj = {length: 5, 1: 'a', 2: 'b', 3: 'c', 4: 'd', 5: 'e'};[].copyWithin.call(obj, 0, -2, -1);checkEval(Object.keys(obj) + '|' + Object.values(obj), "0,1,2,3,4,5,length|c,a,b,c,d,e,5");
});

testCase(7, function () {
checkEval(Array.prototype.slice(1), "");
});

testCase(8, function () {
checkEval(Array.prototype.slice(1,2), "");
});

testCase(9, function () {
checkThrows("TypeError", function () {
Array.prototype.slice.call(undefined)
});
});

testCase(10, function () {
checkEval(Array.prototype.slice.call(1), "");
});

testCase(11, function () {
checkEval(Array.prototype.slice.call(false), "");
});

testCase(12, function () {
checkEval(Array.prototype.slice.call({'0':'a', '1':'b', length:1}), "a");
});

testCase(13, function () {
checkEval(Array.prototype.slice.call({'0':'a', '1':'b', length:2}), "a,b");
});

testCase(14, function () {
checkEval(Array.prototype.slice.call({'0':'a', '1':'b', length:4}), "a,b,,");
});

;__ce.end(undefined);
