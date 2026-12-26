/*---
description: njs unit::Recursive_fibonacci_5
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var f = function(a) { return this + a };checkEval(f.apply(5, {'nolength':3, '0':1, '1':2}), "NaN");
});

testCase(1, function () {
var f = function(a) { return this };checkEval(f.apply(5, {'nolength':3, '0':1, '1':2}), "5");
});

testCase(2, function () {
var f = function(a, b, c) { return this + a + b + c };checkEval(f.apply("a", {'length':3, '0':1, '1':2}), "a12undefined");
});

testCase(3, function () {
var f = function(a, b) { return this + a + b };checkEval(f.apply("a", {'length':2, '0':undefined, '1':null}), "aundefinednull");
});

testCase(4, function () {
var f = function() { return this };checkEval(f.apply(123, {}), "123");
});

testCase(5, function () {
checkEval('Hello'.concat(' ', 'World'), "Hello World");
});

testCase(6, function () {
checkEval('Value: '.concat(42, ' and ', 3.14), "Value: 42 and 3.14");
});

testCase(7, function () {
checkEval('Flags: '.concat(true, ' and ', false), "Flags: true and false");
});

testCase(8, function () {
checkEval('Values: '.concat(null, ' and ', undefined), "Values: null and undefined");
});

testCase(9, function () {
checkEval('Mixed: '.concat(123, ' ', true, ' ', null, ' ', undefined), "Mixed: 123 true null undefined");
});

testCase(10, function () {
checkEval('Special: '.concat(NaN, ' ', Infinity, ' ', -Infinity), "Special: NaN Infinity -Infinity");
});

testCase(11, function () {
checkEval('Numbers: '.concat(1234567890, ' ', 0.123456789, ' ', 1.23e-10), "Numbers: 1234567890 0.123456789 1.23e-10");
});

testCase(12, function () {
checkEval('Zero: '.concat(0, ' ', -0), "Zero: 0 0");
});

testCase(13, function () {
checkEval((function(index, ...rest){ return rest[index];}).apply({}, [1022].concat(Array(1023).fill(1).map((v,i)=>i.toString(16)))), "3fe");
});

testCase(14, function () {
checkEval(String.prototype.concat.apply('a', {length:2, 0:{toString:function() {return 'b'}}, 1:'c'}), "abc");
});

;__ce.end(undefined);
