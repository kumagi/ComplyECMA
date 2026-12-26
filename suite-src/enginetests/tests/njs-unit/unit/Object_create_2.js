/*---
description: njs unit::Object_create_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var s = new String('αβZ'); s.a = 1; checkEval(Object.keys(s), "0,1,2,a");
});

testCase(1, function () {
var r = new RegExp('αbc'); r.a = 1; checkEval(Object.keys(r), "a");
});

testCase(2, function () {
checkEval(Object.keys(Object.create(new String('abc'))), "");
});

testCase(3, function () {
checkEval(Object.keys(1), "");
});

testCase(4, function () {
checkEval(Object.keys(true), "");
});

testCase(5, function () {
var o = {a:3, b:2, c:1}; checkEval(Object.values(o), "3,2,1");
});

testCase(6, function () {
checkEval(Object.values('s'), "s");
});

testCase(7, function () {
checkEval(Object.values('абв abc'), "а,б,в, ,a,b,c");
});

testCase(8, function () {
var s = new String('abc'); s.three = 3; checkEval(Object.values(s), "a,b,c,3");
});

testCase(9, function () {
var a = [,,5,,4,,,3,2]; a.one = 1; checkEval(Object.values(a), "5,4,3,2,1");
});

testCase(11, function () {
checkEval(Object.values(1), "");
});

testCase(12, function () {
checkThrows("TypeError", function () {
Object.values()
});
});

testCase(13, function () {
checkEval(Object.entries('abc'), "0,a,1,b,2,c");
});

testCase(14, function () {
checkEval(JSON.stringify(Object.entries('эюя')), "[[\"0\",\"э\"],[\"1\",\"ю\"],[\"2\",\"я\"]]");
});

;__ce.end(undefined);
