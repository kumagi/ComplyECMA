/*---
description: njs unit::Array_length_setter_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = [1]; a.length = 1; checkEval(JSON.stringify(a), "[1]");
});

testCase(1, function () {
var a = [1]; a.length = 2; checkEval(JSON.stringify(a), "[1,null]");
});

testCase(2, function () {
var a = [1]; a.length = 4; a.length = 0; checkEval(JSON.stringify(a), "[]");
});

testCase(3, function () {
var a = [1,2,3]; a.length = 2; checkEval(JSON.stringify(a), "[1,2]");
});

testCase(4, function () {
var a = [1,2,3]; a.length = 3; checkEval(a, "1,2,3");
});

testCase(5, function () {
var a = [1,2,3]; a.length = 16; checkEval(a, "1,2,3,,,,,,,,,,,,,");
});

testCase(6, function () {
var a = [1,2,3]; checkEval(a.join(), "1,2,3");
});

testCase(7, function () {
var a = [1,2,3]; checkEval(a.join(':'), "1:2:3");
});

testCase(8, function () {
checkEval([  'α'.repeat(33),].map(v=>{var out = ['β', 'γ'].join(v); return out.length}), "35");
});

testCase(9, function () {
var a = ['β','γ']; checkEval(a.join('').length, "2");
});

testCase(10, function () {
var a = []; a[5] = 5; checkEval(a.join(), ",,,,,5");
});

testCase(11, function () {
var a = [,null,undefined,false,true,0,1]; checkEval(a.join(), ",,,false,true,0,1");
});

testCase(12, function () {
var o = { toString: function() { return null } };checkEval([o].join(), "null");
});

testCase(13, function () {
var o = { toString: function() { return undefined } };checkEval([o].join(), "undefined");
});

testCase(14, function () {
var a = [0,,2,3];Object.defineProperty(Array.prototype, 1, {get: ()=> {a[32] = 32; return 1}, configurable:true});checkEval(a.join(), "0,1,2,3");
});

;__ce.end(undefined);
