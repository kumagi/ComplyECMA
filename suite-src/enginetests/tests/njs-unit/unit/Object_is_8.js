/*---
description: njs unit::Object_is_8
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Date.parse('2011-06-24T06:01:02.625555555Z'), "1308895262625");
});

testCase(1, function () {
checkEval(Date.parse('2011-06-24T06:01:02.62555555599999Z'), "1308895262625");
});

testCase(2, function () {
checkEval(Date.parse('2011-06-24T06:01:02.625555Z5'), "NaN");
});

testCase(3, function () {
var tzoffzet = new Date(0).getTimezoneOffset() * 60000;checkEval(Date.parse('1970-01-01T00:00:00') == tzoffzet, "true");
});

testCase(4, function () {
checkEval(Date.parse('1970-01-01'), "0");
});

testCase(5, function () {
var d = new Date(); var str = d.toISOString();var diff = Date.parse(str) - Date.parse(str.substring(0, str.length - 1));checkEval(d.getTimezoneOffset() == -diff/1000/60, "true");
});

testCase(9, function () {
checkEval(Date.parse('Fri, 24 Jun 2011 18:48:02 GMT'), "1308941282000");
});

testCase(10, function () {
checkEval(Date.parse('Fri, 24 Jun 2011 18:48:02 +1245'), "1308895382000");
});

testCase(14, function () {
checkEval(Date.parse('Fri Jun 24 2011 18:48:02 GMT+1245'), "1308895382000");
});

;__ce.end(undefined);
