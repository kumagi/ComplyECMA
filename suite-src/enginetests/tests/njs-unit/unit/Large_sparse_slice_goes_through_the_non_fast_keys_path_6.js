/*---
description: njs unit::Large_sparse_slice_goes_through_the_non_fast_keys_path_6
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([ [], [1], [1, 2], [1, 2, 'a'], [1, 2, 'a', 'b'], [1, 2, 'a', 'b', 'c'],].map(args=>{var a = [0,1,3,4,5]; a.splice.apply(a, args); return a}).map(v=>v.join('')), "01345,0,045,0a45,0ab45,0abc45");
});

testCase(1, function () {
checkEval([ [], [1], [1, 1, 'a'], [1, 2, 'a'], [1, 2, 'a', 'b'], [1, 2, 'a', 'b', 'c'],].map(args=>{var a = [0,1,3,4,5]; return a.splice.apply(a, args);}).map(v=>v.join('')), ",1345,1,13,13,13");
});

testCase(2, function () {
Object.prototype.splice = Array.prototype.splice;Object.prototype.join = Array.prototype.join;checkEval([ [], [1], [1, 2], [1, 1, 'a'], [1, 2, 'a'], [1, 2, 'a', 'b'], [1, 2, 'a', 'b', 'c'],].map(args=>{var a = {0:0, 1:1, 2:3, 3:4, 4:5, length:5};            a.splice.apply(a, args); return a}).map(v=>v.join('')), "01345,0,045,0a345,0a45,0ab45,0abc45");
});

testCase(3, function () {
Object.prototype.splice = Array.prototype.splice;Object.prototype.join = Array.prototype.join;checkEval([ [], [1], [1, 0, 'a'], [1, 1, 'a'], [1, 2, 'a'], [1, 2, 'a', 'b'], [1, 2, 'a', 'b', 'c'],].map(args=>{var a = {0:0, 1:1, 2:3, 3:4, 4:5, length:5};            return a.splice.apply(a, args);}).map(v=>v.join('')), ",1345,,1,13,13,13");
});

testCase(4, function () {
checkThrows("RangeError", function () {
let arr = [ 'x' ];let a = { toString() {          new Float64Array(100).set([            {toString() {Array.prototype.splice.call(arr, a)}}          ])        }};a.toString()
});
});

testCase(5, function () {
checkThrows("TypeError", function () {
var o = { toString: () => {             for (var i = 0; i < 0x10; i++) {a.push(1)};             return {};}};var a = [o];a.join()
});
});

testCase(6, function () {
checkEval(Array.prototype.splice.call({0:0,1:1,2:2,3:3,length:4},0,3,4,5), "0,1,2");
});

testCase(7, function () {
var obj = {0:0,1:1,2:2,3:3,length:4};Array.prototype.splice.call(obj,0,3,4,5); checkEval(obj[3], "undefined");
});

testCase(8, function () {
var obj = {4294967294: 'x', length:-1};Array.prototype.splice.call(obj, 4294967294, 1); checkEval(obj.length, "0");
});

testCase(9, function () {
checkThrows("TypeError", function () {
var obj = {0:0, 1:1, 2:2};Object.defineProperty(obj, 'length', {value:3, writable:false});Array.prototype.splice.call(obj, 1, 2, 4)
});
});

testCase(10, function () {
var obj = {'9007199254740988': 'A', '9007199254740989': 'B',           '9007199254740990': 'C', '9007199254740991': 'D',            length: 2 ** 53 + 2};checkEval(Array.prototype.splice.call(obj, 2**53-3, 2 ** 53 + 4), "B,C");
});

testCase(11, function () {
var obj = {'9007199254740988': 'A', '9007199254740989': 'B',           '9007199254740990': 'C', '9007199254740991': 'D',            length: 2 ** 53 + 2};Array.prototype.splice.call(obj, 2**53-3, 2 ** 53 + 4);checkEval(obj['9007199254740988'] == 'A' && obj['9007199254740991'] == 'D', "true");
});

testCase(12, function () {
var obj = {'9007199254740990': 'A', '9007199254740991': 'B',           length: 2 ** 53 - 1};Array.prototype.splice.call(obj, 2**53-2, 1, 'C');checkEval(obj['9007199254740990'] == 'C' && obj['9007199254740991'] == 'B', "true");
});

testCase(13, function () {
checkThrows("TypeError", function () {
var obj = {'9007199254740990': 'A', '9007199254740991': 'B',           length: 2 ** 53 - 1};Array.prototype.splice.call(obj, 2**53-2, 0, 'C');
});
});

testCase(14, function () {
var a = {1: 'B', length: 2};checkEval(Array.prototype.splice.call(a, 0), ",B");
});

;__ce.end(undefined);
