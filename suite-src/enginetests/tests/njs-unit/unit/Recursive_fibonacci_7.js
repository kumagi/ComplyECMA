/*---
description: njs unit::Recursive_fibonacci_7
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(''.concat.apply('', Array(256).fill(0).map((v,i)=> !(i % 2) ? Math.exp(i) : 'α'.repeat(Math.log2(i)))).endsWith('110ααααααα'), "true");
});

testCase(1, function () {
checkEval([].join.call([1,2,3]), "1,2,3");
});

testCase(2, function () {
checkEval([].join.call([1,2,3], ':'), "1:2:3");
});

testCase(3, function () {
checkEval([].join.call([1,2,3], 55), "1552553");
});

testCase(4, function () {
checkThrows("TypeError", function () {
[].join.call()
});
});

testCase(5, function () {
checkEval([1,2,3].join(undefined), "1,2,3");
});

testCase(6, function () {
Array.prototype[1] = 1; var x = [0]; x.length = 2; checkEval(x.join(), "0,1");
});

testCase(7, function () {
Object.prototype[1] = 1; Object.prototype.length = 2; checkEval(Array.prototype.join.call({0:0}), "0,1");
});

testCase(8, function () {
var x = [0,,4]; x.length = 3; Object.defineProperty(Array.prototype, 1, {get:()=>{Object.defineProperty(x, 2, {value:'x', enumerable:false}); return 1}});checkEval(x.join(), "0,1,x");
});

testCase(9, function () {
checkThrows("TypeError", function () {
[].slice.call()
});
});

testCase(10, function () {
function f(a) {} ; var a = f; var b = f; checkEval(a === b, "true");
});

testCase(14, function () {
function a() { return 1 }function b() { return a }function c() { return b }checkEval(c()()(), "1");
});

;__ce.end(undefined);
