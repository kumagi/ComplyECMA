/*---
description: njs unit::Large_sparse_slice_goes_through_the_non_fast_keys_path_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Array.prototype.pop(), "undefined");
});

testCase(1, function () {
var o = {0: 'a', 1: 'b', 2: 'c', 'length': 3};Array.prototype.pop.call(o); var res = o.length;Array.prototype.forEach.call(o, (v) => {res += ', ' + v}); checkEval(res, "2, a, b");
});

testCase(2, function () {
var obj = {}; obj.pop = Array.prototype.pop; obj.pop(); checkEval(obj.length === 0, "true");
});

testCase(3, function () {
Array.prototype[1] = 1; checkEval([0,,].pop(), "1");
});

testCase(4, function () {
Array.prototype[1] = 1; var a = [0,,]; a.pop(); checkEval(a.length, "1");
});

testCase(5, function () {
Object.prototype[1] = 1; Object.prototype.length = 2; checkEval(Array.prototype.pop.call({0:0}), "1");
});

testCase(6, function () {
var a = []; Object.freeze(a); checkEval(Object.getOwnPropertyDescriptor(a, 'length').writable, "false");
});

testCase(8, function () {
checkThrows("TypeError", function () {
var o = Object.freeze({0: 0, 1: 1, length: 2}); Array.prototype.pop.call(o)
});
});

testCase(10, function () {
checkEval(Array.prototype.pop.call({ length: 3 }), "undefined");
});

testCase(11, function () {
var o = { length: 3 }; Array.prototype.pop.call(o); checkEval(o.length, "2");
});

testCase(13, function () {
checkEval([0,1].slice(), "0,1");
});

testCase(14, function () {
checkEval([1,2,3,,,4].slice(), "1,2,3,,,4");
});

;__ce.end(undefined);
