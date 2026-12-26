/*---
description: njs unit::Jan_1_1_7
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
Date.prototype.valueOf()
});
});

testCase(1, function () {
checkEval(Date.constructor === Function, "true");
});

testCase(4, function () {
var y = {};var callCount = 0;var thisVal, args;y[Symbol.toPrimitive] = function() {    callCount += 1;    thisVal = this;    args = arguments;};new Date(y);checkEval(callCount === 1 && thisVal === y && args.length === 1 && args[0] === 'default', "true");
});

testCase(5, function () {
checkThrows("TypeError", function () {
var y = {};var retVal;y[Symbol.toPrimitive] = function() {    return retVal;};retVal = {};new Date(y);
});
});

testCase(7, function () {
var spyToPrimitive = {};var callCount = 0;var thisValue, args;spyToPrimitive[Symbol.toPrimitive] = function() {    thisValue = this;    args = arguments;    callCount += 1;};new Date(spyToPrimitive);checkEval(callCount === 1 && thisValue === spyToPrimitive && args.length === 1 && args[0] === 'default', "true");
});

testCase(9, function () {
checkThrows("TypeError", function () {
var faultyToPrimitive = {};var returnValue;faultyToPrimitive[Symbol.toPrimitive] = function() {    return returnValue;};returnValue = {};new Date(faultyToPrimitive);
});
});

testCase(10, function () {
var stringToPrimitive = {};stringToPrimitive[Symbol.toPrimitive] = function() {    return '2016-06-05T18:40:00.000Z';};checkEval(new Date(stringToPrimitive).getTime() === 1465152000000, "true");
});

testCase(11, function () {
checkEval(Date.prototype[Symbol.toPrimitive].length === 1, "true");
});

testCase(12, function () {
checkEval(Date.prototype[Symbol.toPrimitive].name, "[Symbol.toPrimitive]");
});

testCase(13, function () {
checkThrows("TypeError", function () {
Date.prototype[Symbol.toPrimitive].call(undefined, 'string')
});
});

testCase(14, function () {
checkThrows("TypeError", function () {
Date.prototype[Symbol.toPrimitive].call(null, 'string')
});
});

;__ce.end(undefined);
