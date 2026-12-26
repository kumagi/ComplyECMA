/*---
description: njs unit::test_30
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Array.prototype.slice.call({'0':'a', '1':'b', length:2}, 1), "b");
});

testCase(1, function () {
checkEval(Array.prototype.slice.call({'0':'a', '1':'b', length:2}, 1, 2), "b");
});

testCase(2, function () {
checkEval(Array.prototype.slice.call({length:'2'}), ",");
});

testCase(3, function () {
checkEval(Array.prototype.slice.call({length:new Number(3)}), ",,");
});

testCase(4, function () {
checkEval(Array.prototype.slice.call({length: { valueOf: function() { return 2; } }}), ",");
});

testCase(5, function () {
checkThrows("TypeError", function () {
Array.prototype.slice.call({ length: Object.create(null) })
});
});

testCase(6, function () {
checkEval(['keys', 'values', 'entries', Symbol.iterator].every((x) => typeof Array.prototype[x] == 'function'), "true");
});

testCase(7, function () {
checkEval(['keys', 'values', 'entries', Symbol.iterator].every((x) => Array.prototype[x].length === 0), "true");
});

testCase(8, function () {
checkEval(['keys', 'values', 'entries', Symbol.iterator].every((x) => typeof [][x]() == 'object'), "true");
});

testCase(9, function () {
checkEval(['keys', 'values', 'entries', Symbol.iterator].every((x) => typeof [][x]().next == 'function'), "true");
});

testCase(10, function () {
var i = [1,2,3].keys();checkEval([i.next(), i.next(), i.next(), i.next()].map((x) => x.value), "0,1,2,");
});

testCase(11, function () {
var i = [1,2,3].values();checkEval([i.next(), i.next(), i.next(), i.next()].map((x) => x.value), "1,2,3,");
});

testCase(13, function () {
var a = [], i = a.values();a.push(1); a.push(2); a.push(3);checkEval([i.next(), i.next(), i.next(), i.next()].map((x) => x.value), "1,2,3,");
});

testCase(14, function () {
var a = [], i = a.values(); i.next();a.push(1); a.push(2); a.push(3);checkEval([i.next(), i.next(), i.next(), i.next()].map((x) => x.value), ",,,");
});

;__ce.end(undefined);
