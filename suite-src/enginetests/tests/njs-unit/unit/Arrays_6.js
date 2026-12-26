/*---
description: njs unit::Arrays_6
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {

checkEval([
1
,
2]
[
0], "1");
});

testCase(1, function () {
checkEval(Object.create([1,2]).length, "2");
});

testCase(2, function () {
checkEval(Object.create(['α','β'])[1], "β");
});

testCase(3, function () {
checkEval(Object.create(['α','β'])[false], "undefined");
});

testCase(4, function () {
var a = ['abc']; var o = Object.create(a); o[0] = 32;checkEval([a,o[0]], "abc,32");
});

;__ce.end(undefined);
