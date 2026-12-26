/*---
description: njs unit::Large_sparse_slice_goes_through_the_non_fast_keys_path_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([0,1].slice(undefined), "0,1");
});

testCase(1, function () {
checkEval([0,1].slice(undefined, undefined), "0,1");
});

testCase(2, function () {
checkEval([0,1,2,3,4].slice(1,4), "1,2,3");
});

testCase(3, function () {
checkEval([0,1,2,3,4].slice(6,7), "");
});

testCase(4, function () {
var a = [1,2,3,4,5], b = a.slice(3);checkEval(b[0] +' '+ b[1] +' '+ b[2], "4 5 undefined");
});

testCase(5, function () {
var a = [1,2]; checkEval(a.pop() +' '+ a.length +' '+ a, "2 1 1");
});

testCase(6, function () {
var a = [1,2], len = a.push(3); checkEval(len +' '+ a.pop() +' '+ a, "3 3 1,2");
});

testCase(7, function () {
var a = [1,2], len = a.push(3,4,5);checkEval(len +' '+ a.pop() +' '+ a, "5 5 1,2,3,4");
});

testCase(8, function () {
var x = {'0': 'a', '1': 'b', '2': 'c', 'length': 3};checkEval(Array.prototype.push.call(x, 'x', 'y', 'z', 123) +' '+ x[0] +' '+ x.length, "7 a 7");
});

testCase(9, function () {
var x = {'0': 'a', '1': 'b', '2': 'c', 'length': 3}; var a = [];Array.prototype.push.call(x, 'x', 'y', 'z', 123);Array.prototype.forEach.call(x, (v) => a.push(v)); checkEval(a, "a,b,c,x,y,z,123");
});

testCase(11, function () {
var x = []; x.length = 4294967295; var push = x.push(); checkEval(push === 4294967295, "true");
});

testCase(12, function () {
checkThrows("RangeError", function () {
var x = []; x.length = 4294967295; x.push(); x.push(1)
});
});

testCase(13, function () {
var x = []; x.length = 4294967295; x.push(); try {x.push('x')} catch (e) {}; checkEval(x[4294967295], "x");
});

testCase(14, function () {
var x = []; x.length = 4294967295; x.push(); try {x.push('x')} catch (e) {}; checkEval(x.length, "4294967295");
});

;__ce.end(undefined);
