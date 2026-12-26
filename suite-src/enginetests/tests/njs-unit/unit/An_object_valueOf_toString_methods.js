/*---
description: njs unit::An_object_valueOf_toString_methods
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = { valueOf: function() { return 1 } };    checkEval(+a, "1");
});

testCase(1, function () {
var a = { valueOf: function() { return '1' } };  checkEval(+a, "1");
});

testCase(2, function () {
var a = { valueOf: 2,          toString: function() { return '1' } }; checkEval(+a, "1");
});

testCase(3, function () {
var a = { valueOf: function() { return 1 } }; checkEval(''+a, "1");
});

testCase(4, function () {
var a = { valueOf: function() { return [] },          toString: function() { return '1' } }; checkEval(+a, "1");
});

testCase(5, function () {
var a = { toString: function() { return 'a' } };var b = { toString: function() { return a+'b' } }; checkEval('0'+b, "0ab");
});

testCase(6, function () {
checkEval(({valueOf:()=>'4'}) / ({valueOf:()=>2}), "2");
});

testCase(8, function () {
checkEval(({valueOf:()=>{ try {throw 'x'} catch (ex) {return 6} } }) / 2, "3");
});

testCase(10, function () {
checkEval(({valueOf:()=>'4'}) % ({valueOf:()=>3}), "1");
});

testCase(11, function () {
checkEval(({valueOf:()=>9}) >>> ({valueOf:()=>2}), "2");
});

testCase(12, function () {
checkEval(({valueOf:()=>0x1f}) & ({valueOf:()=>0xf}), "15");
});

testCase(13, function () {
checkEval(({valueOf:()=>0x1f}) ^ ({valueOf:()=>0xf}), "16");
});

testCase(14, function () {
checkEval(({valueOf:()=>0xf}) == ({valueOf:()=>0xf}), "false");
});

;__ce.end(undefined);
