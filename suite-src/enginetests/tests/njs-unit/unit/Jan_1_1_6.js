/*---
description: njs unit::Jan_1_1_6
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
var o = { toISOString: function() { return 'OK' } };checkEval(Date.prototype.toJSON.call(o, 1), "OK");
});

testCase(2, function () {
var d = new Date(); checkEval(d.__proto__ === Date.prototype, "true");
});

testCase(3, function () {
checkEval(new Date(0, 9e99), "Invalid Date");
});

testCase(4, function () {
checkEval(new Date(-0).getTime(), "0");
});

testCase(5, function () {
checkEval(new Date(6.54321).valueOf(), "6");
});

testCase(6, function () {
checkThrows("TypeError", function () {
[0].map(new Date().getDate)
});
});

testCase(7, function () {
checkEval(new Date(eval), "Invalid Date");
});

testCase(8, function () {
checkEval(Date.UTC(eval), "NaN");
});

testCase(9, function () {
checkEval(Date.name, "Date");
});

testCase(10, function () {
checkEval(Date.length, "7");
});

testCase(11, function () {
checkEval(Date.__proto__ === Function.prototype, "true");
});

testCase(12, function () {
checkEval(Date.prototype.constructor === Date, "true");
});

testCase(13, function () {
checkEval(Date.prototype.hasOwnProperty('constructor'), "true");
});

testCase(14, function () {
checkEval(Date.prototype.__proto__ === Object.prototype, "true");
});

;__ce.end(undefined);
