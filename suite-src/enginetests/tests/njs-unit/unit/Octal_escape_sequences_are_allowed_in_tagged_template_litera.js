/*---
description: njs unit::Octal_escape_sequences_are_allowed_in_tagged_template_litera
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
checkEval(''.hasOwnProperty('length'), "true");
});

testCase(2, function () {
checkEval('abc'.hasOwnProperty('length'), "true");
});

testCase(3, function () {
checkEval((new String('abc')).hasOwnProperty('length'), "true");
});

testCase(4, function () {
checkEval('абв'.length, "3");
});

testCase(6, function () {
checkEval('αβγ'.length, "3");
});

testCase(8, function () {
checkEval('絵文字'.length, "3");
});

testCase(10, function () {
checkEval('えもじ'.length, "3");
});

testCase(12, function () {
checkEval('囲碁織'.length, "3");
});

testCase(14, function () {
var a = 'abc'; checkEval(a.length, "3");
});

;__ce.end(undefined);
