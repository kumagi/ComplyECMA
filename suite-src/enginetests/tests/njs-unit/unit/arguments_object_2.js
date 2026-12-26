/*---
description: njs unit::arguments_object_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function(a,b){delete arguments[0]; return arguments[0]})(1,1), "undefined");
});

testCase(1, function () {
checkEval((function(){return arguments.length;})(), "0");
});

testCase(2, function () {
checkEval((function(){return arguments.length;})(1,2,3), "3");
});

testCase(3, function () {
checkEval((function(){arguments.length = 1; return arguments.length;})(1,2,3), "1");
});

testCase(4, function () {
checkEval((function(){return arguments[3];}).bind(null, 0)('a','b','c'), "c");
});

testCase(5, function () {
function sum() { var args = Array.prototype.slice.call(arguments); return args.reduce(function(prev, curr) {return prev + curr})};checkEval([sum(1), sum(1,2), sum(1,2,3), sum(1,2,3,4)], "1,3,6,10");
});

testCase(6, function () {
function concat(sep) { var args = Array.prototype.slice.call(arguments, 1); return args.join(sep)};checkEval([concat('.',1,2,3), concat('+',1,2,3,4)], "1.2.3,1+2+3+4");
});

;__ce.end(undefined);
