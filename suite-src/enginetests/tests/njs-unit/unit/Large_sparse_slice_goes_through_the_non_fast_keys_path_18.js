/*---
description: njs unit::Large_sparse_slice_goes_through_the_non_fast_keys_path_18
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = new Uint8Array(8); var b = new Uint32Array(a.buffer);a[0] = 0xff; a[1] = 0xff; a[2] = 0xff; a[3] = 0xff; checkEval(b[0], "4294967295");
});

testCase(1, function () {
checkEval([1,300,-100].map(v=>{var a = new Uint8Array(1); a[0] = v; return a[0];}), "1,44,156");
});

testCase(2, function () {
checkEval([1,300,-100].map(v=>{var a = new Uint8ClampedArray(1); a[0] = v; return a[0];}), "1,255,0");
});

testCase(3, function () {
checkEval([1,300,-100].map(v=>{var a = new Uint8ClampedArray(1); a.set([v], 0); return a[0];}), "1,255,0");
});

testCase(4, function () {
var a = new Uint8Array([1]);Object.defineProperty(a, 'x', {enumerable: true,  get() { return this === a && this[0]; }});checkEval(Object.values(a), "1,1");
});

testCase(5, function () {
var a = new Uint8Array([1]);Object.defineProperty(a, 'x', {enumerable: true,  get() { this[0] = 2; return this[0]; }});Object.values(a); checkEval(a[0], "2");
});

testCase(6, function () {
checkEval([257, '257', NaN, 'NaN', Infinity, 'Infinity', -0, '-0'].every(k => { try {  Object.defineProperty(new Uint8Array(), k, {value: 1});} catch (e) { return e.name == 'TypeError'; } }), "true");
});

testCase(7, function () {
checkEval(['01', ' 1', '0x10', '1e3'].every(k => {var a = new Uint8Array();Object.defineProperty(a, k, {value: 1}); return a[k] == 1; }), "true");
});

testCase(8, function () {
checkEval([-1,-1.00001,-Infinity].every(v=>{ try {(new Uint8Array(10)).set([], v)} catch (ee) {return ee.name === 'RangeError'}}), "true");
});

testCase(9, function () {
checkEval([0.1,2.5,{},{'1': '10'},[1000]].map(v=>{var a = new Uint8Array(1); a.set([v], 0); return a[0]}), "0,2,0,0,232");
});

testCase(10, function () {
var a = new ArrayBuffer(0); checkEval(a.slice(0, 0).byteLength, "0");
});

testCase(11, function () {
var a = new ArrayBuffer(10); checkEval(a.slice(1).byteLength, "9");
});

testCase(12, function () {
var a = new ArrayBuffer(10); checkEval(a.slice(1,2).byteLength, "1");
});

testCase(13, function () {
var a = new ArrayBuffer(10); checkEval(a.slice(0,-1).byteLength, "9");
});

testCase(14, function () {
var a = new Uint8Array(10); var b = a.slice(1); checkEval(b.length, "9");
});

;__ce.end(undefined);
