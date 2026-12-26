/*---
description: njs unit::Arrays_5
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = []; a[0] = 1; checkEval(a + 2 + 3, "123");
});

testCase(1, function () {
var a = []; a['0'] = 1; checkEval(a + 2 + 3, "123");
});

testCase(2, function () {
var a = []; a[2] = 1; checkEval(a[2], "1");
});

testCase(3, function () {
var a = [1, 2]; checkEval(1 in a, "true");
});

testCase(4, function () {
var a = [1, 2]; checkEval(2 in a, "false");
});

testCase(5, function () {
var a = [1, 2]; delete a[0]; checkEval(0 in a, "false");
});

testCase(6, function () {
var a = [ function(a) {return a + 1} ]; checkEval(a[0](5), "6");
});

testCase(7, function () {
var s = '', a = [5,1,2], i;a[null] = null;a[undefined] = 'defined';a[false] = false;a[true] = true;a[-0] = 0;a[Infinity] = Infinity;a[-Infinity] = -Infinity;a[NaN] = NaN;a[-NaN] = -NaN;for (i in a) { s += i +':'+ a[i] +',' } checkEval(s, "0:0,1:1,2:2,null:null,undefined:defined,false:false,true:true,Infinity:Infinity,-Infinity:-Infinity,NaN:NaN,");
});

testCase(8, function () {
checkEval(--[][3e9], "NaN");
});

testCase(9, function () {
checkEval([].length, "0");
});

testCase(10, function () {
checkEval([1,2].length, "2");
});

testCase(11, function () {
var src = 'return [' + '1,'.repeat(32760) + '1]';var a = Function(src)();checkEval([a.length, a[0], a[32760], Object.keys(a).length], "32761,1,1,32761");
});

testCase(12, function () {
var a = [1,2]; checkEval(a.length, "2");
});

testCase(13, function () {
checkEval([
1], "1");
});

testCase(14, function () {

checkEval([
1
], "1");
});

;__ce.end(undefined);
