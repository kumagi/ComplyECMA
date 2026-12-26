/*---
description: njs unit::Same_type_copies_must_honor_the_source_view_offset_9
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = [1,,];checkEval(a.sort(function(x, y) { return x - y }), "1,");
});

testCase(1, function () {
var a = [{ n: 'A', r: 2 },         { n: 'B', r: 3 },         { n: 'C', r: 2 },         { n: 'D', r: 3 },         { n: 'E', r: 3 }];checkEval(a.sort((a, b) => b.r - a.r).map(v=>v.n).join(''), "BDEAC");
});

testCase(2, function () {
checkEval([1,2,3].sort(()=>-1), "3,2,1");
});

testCase(4, function () {
checkThrows("TypeError", function () {
[1,2].sort(1)
});
});

testCase(5, function () {
var a = [1,2]; a.sort(() => {a.length = 65535}); checkEval(a.length, "65535");
});

testCase(6, function () {
var a = [];var shift = true;for (let i = 0; i < 64; i++) {    a[i] = { toString() {                 if (shift) { a.shift() };                 return (63 - i).toString().padStart(2, '0');             }           };}a.sort();shift = false;checkEval([a.length, a[0].toString(), a[63].toString()], "64,00,63");
});

testCase(7, function () {
var a = [];var shift = true;for (let i = 0; i < 64; i++) {    a[i] = { toString() {                 if (shift) { a.shift() };                 return (i).toString().padStart(2, '0');             }           };}a.sort();shift = false;checkEval([a.length, a[0].toString(), a[63].toString()], "64,00,63");
});

;__ce.end(undefined);
