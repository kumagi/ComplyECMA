/*---
description: njs unit::Multiple_return_from_try_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = { toString: function() { return 'OK' } }; checkEval('o:' + o, "o:OK");
});

testCase(2, function () {
checkThrows("TypeError", function () {
var o = { toString: function() { return [1] } }; 'o:' + o
});
});

testCase(3, function () {
var a = { valueOf: function() { return '3' } };var b = { toString: function() { return 10 - a + 'OK' } };var c = { toString: function() { return b + 'YES' } };checkEval('c:' + c, "c:7OKYES");
});

testCase(4, function () {
checkEval([1,2,3].valueOf(), "1,2,3");
});

testCase(5, function () {
var o = { valueOf: function() { return 'OK' } };checkEval(o.valueOf(), "OK");
});

testCase(6, function () {
checkEval(false.__proto__ === true.__proto__, "true");
});

testCase(7, function () {
checkEval(0..__proto__ === 1..__proto__, "true");
});

testCase(8, function () {
checkEval([].__proto__ === [1,2].__proto__, "true");
});

testCase(9, function () {
checkEval(/./.__proto__ === /a/.__proto__, "true");
});

testCase(10, function () {
checkEval(''.__proto__ === 'abc'.__proto__, "true");
});

testCase(11, function () {
checkEval([].__proto__.join.call([1,2,3], ':'), "1:2:3");
});

testCase(12, function () {
checkEval(''.__proto__.concat.call('a', 'b', 'c'), "abc");
});

testCase(13, function () {
checkEval(/./.__proto__.test.call(/a{2}/, 'aaa'), "true");
});

testCase(14, function () {
checkEval(true instanceof Boolean, "false");
});

;__ce.end(undefined);
