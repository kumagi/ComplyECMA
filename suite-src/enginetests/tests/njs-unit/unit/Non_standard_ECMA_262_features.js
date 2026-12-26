/*---
description: njs unit::Non_standard_ECMA_262_features
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(2, function () {
checkEval(Error(), "Error");
});

testCase(3, function () {
checkEval(new Error(), "Error");
});

testCase(4, function () {
checkEval(Error('e'), "Error: e");
});

testCase(5, function () {
checkEval(Error(123), "Error: 123");
});

testCase(6, function () {
checkEval(Error({toString(){return 'e'}}), "Error: e");
});

testCase(7, function () {
checkEval(Error([1,'α']), "Error: 1,α");
});

testCase(9, function () {
checkEval(Error('α'.repeat(33)).toString().length, "40");
});

testCase(10, function () {
var e = Error('e'); e.name = {toString(){return 'E'}}; checkEval(e, "E: e");
});

testCase(11, function () {
var e = Error('e'); Object.defineProperty(e, 'name', {get(){return 'E'}}); checkEval(e, "E: e");
});

testCase(12, function () {
var e = Error('e'); e.name = ''; checkEval(e, "e");
});

testCase(13, function () {
var e = Error(); e.name = ''; checkEval(e, "");
});

testCase(14, function () {
var e = Error(); e.name = ''; e.message = 'e'; checkEval(e, "e");
});

;__ce.end(undefined);
