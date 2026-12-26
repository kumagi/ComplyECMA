/*---
description: njs unit::Object_is_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(new Date(8.65e15), "Invalid Date");
});

testCase(1, function () {
var d = new Date(1308895200000); checkEval(new Date(d.getTime(), d.getTime()), "Invalid Date");
});

testCase(2, function () {
checkEval(new Date(275760, 1, 2**61), "Invalid Date");
});

testCase(3, function () {
checkEval(new Date(275760, 1, 1, 2**61), "Invalid Date");
});

testCase(4, function () {
checkEval(new Date(275760, 1, 1, 1, 2**61), "Invalid Date");
});

testCase(5, function () {
checkEval(new Date(275760, 1, 1, 1, 1, 2**61), "Invalid Date");
});

testCase(6, function () {
checkEval(new Date(275760, 1, 1, 1, 1, 1, 2**61), "Invalid Date");
});

testCase(7, function () {
checkEval(new Date(0e0.o0), "Invalid Date");
});

testCase(8, function () {
checkEval((new Date(8.639e15)).getTime(), "8639000000000000");
});

testCase(9, function () {
checkEval(new Date(8.641e15), "Invalid Date");
});

testCase(10, function () {
checkEval((new Date(null)).getTime(), "0");
});

testCase(11, function () {
checkEval((new Date(86400)).getTime(), "86400");
});

testCase(12, function () {
checkEval(Date().split(' ')[0] in {'Mon':1, 'Tue':1, 'Wed':1, 'Thu':1, 'Fri':1, 'Sat':1, 'Sun':1}, "true");
});

testCase(13, function () {
var d = new Date(''); checkEval(d +' '+ d.getTime(), "Invalid Date NaN");
});

;__ce.end(undefined);
