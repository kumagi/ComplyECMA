/*---
description: njs unit::Object_create_10
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {a:1}; checkEval(o.hasOwnProperty(), "false");
});

testCase(1, function () {
checkEval([,].hasOwnProperty(), "false");
});

testCase(2, function () {
checkEval([1,2].hasOwnProperty('len'), "false");
});

testCase(3, function () {
checkEval([1,2].hasOwnProperty('0'), "true");
});

testCase(4, function () {
checkEval([1,2].hasOwnProperty('2'), "false");
});

testCase(5, function () {
checkEval([].hasOwnProperty('length'), "true");
});

testCase(6, function () {
checkEval([1,2].hasOwnProperty('length'), "true");
});

testCase(7, function () {
checkEval((new Array()).hasOwnProperty('length'), "true");
});

testCase(8, function () {
checkEval((new Array(10)).hasOwnProperty('length'), "true");
});

testCase(9, function () {
checkEval(Object.valueOf.hasOwnProperty(), "false");
});

testCase(10, function () {
checkEval(1..hasOwnProperty('b'), "false");
});

testCase(11, function () {
checkEval(1..hasOwnProperty('toFixed'), "false");
});

testCase(12, function () {
checkEval(true.hasOwnProperty('valueOf'), "false");
});

testCase(13, function () {
checkEval(Symbol('a').hasOwnProperty('description'), "false");
});

testCase(14, function () {
checkEval('s'.hasOwnProperty('b'), "false");
});

;__ce.end(undefined);
