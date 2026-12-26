/*---
description: njs unit::Large_sparse_slice_goes_through_the_non_fast_keys_path_16
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {}; Object.defineProperty(o, 'length', {get:()=>2}); checkEval(Array.prototype.slice.call(Array.prototype.fill.call(o, 1)), "1,1");
});

testCase(1, function () {
var o = {}; Object.defineProperty(o, 'length', {get:()=>'0x0002'}); checkEval(Array.prototype.slice.call(Array.prototype.fill.call(o, 1)), "1,1");
});

testCase(2, function () {
checkThrows("RangeError", function () {
Array.prototype.slice.call({length:2**32})
});
});

testCase(3, function () {
checkThrows("RangeError", function () {
Array.prototype.slice.call({0:'x', [2**32-1]:'y',length:2**32}, 0, 2**32)
});
});

testCase(4, function () {
checkEval(Array.prototype.slice.call({length:2**32+2, [2**32]:'x', [2**32+1]:'y'}, 2**32), "x,y");
});

testCase(5, function () {
checkEval(Array.prototype.slice.call({length:2**53+2, [2**53-3]:'x', [2**53-2]:'y', [2**53-1]:'z'}, 2**53-3), "x,y");
});

testCase(6, function () {
checkThrows("TypeError", function () {
var o = {}; Object.defineProperty(o, 'length', {get:()=> {throw TypeError('Boom')}}); Array.prototype.fill.call(o, 1)
});
});

testCase(7, function () {
checkThrows("TypeError", function () {
var o = Object({length: 3});Object.defineProperty(o, '0', {set: ()=>{throw TypeError('Boom')}});Array.prototype.fill.call(o, 1)
});
});

testCase(8, function () {
var o = Object({length: 3});Object.defineProperty(o, '0', {set: function(v){this.a = 2 * v}});checkEval(Array.prototype.fill.call(o, 2).a, "4");
});

testCase(10, function () {
checkEval(Array.prototype.fill.call(new Int32Array(1)), "0");
});

testCase(11, function () {
checkThrows("TypeError", function () {
ArrayBuffer()
});
});

testCase(12, function () {
checkEval(new ArrayBuffer(), "[object ArrayBuffer]");
});

testCase(13, function () {
checkEval(ArrayBuffer.prototype.constructor.name === 'ArrayBuffer', "true");
});

testCase(14, function () {
checkThrows("TypeError", function () {
ArrayBuffer.prototype.constructor()
});
});

;__ce.end(undefined);
