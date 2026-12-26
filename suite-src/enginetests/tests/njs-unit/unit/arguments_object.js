/*---
description: njs unit::arguments_object
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(6, function () {
checkEval((function(){return arguments;})(), "[object Arguments]");
});

testCase(7, function () {
checkEval((function(){return arguments[0];})(1,2,3), "1");
});

testCase(8, function () {
checkEval((function(){return arguments[2];})(1,2,3), "3");
});

testCase(9, function () {
checkEval((function(){return arguments[3];})(1,2,3), "undefined");
});

testCase(10, function () {
checkEval((function(a,b,c){return a;})(1,2,3), "1");
});

testCase(13, function () {
checkThrows("TypeError", function () {
function check(v) {if (v == false) {throw TypeError('Too few arguments')}}; function f() {check(arguments.length > 1); return 1}; f()
});
});

testCase(14, function () {
function check(v) {if (v == false) {throw TypeError('Too few arguments')}}; function f() {check(arguments.length > 1); return 1}; checkEval(f(1,2), "1");
});

;__ce.end(undefined);
