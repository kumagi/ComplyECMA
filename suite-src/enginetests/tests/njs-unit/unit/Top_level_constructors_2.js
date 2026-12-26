/*---
description: njs unit::Top_level_constructors_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.parse('"ab\\"c"'), "ab\"c");
});

testCase(1, function () {
checkEval(JSON.parse('"abcdefghijklmopqr\\"s"'), "abcdefghijklmopqr\"s");
});

testCase(2, function () {
checkEval(JSON.parse('"ab\\"c"').length, "4");
});

testCase(3, function () {
checkEval(JSON.parse('"аб\\"в"'), "аб\"в");
});

testCase(4, function () {
checkEval(JSON.parse('"аб\\"в"').length, "4");
});

testCase(5, function () {
checkEval(JSON.parse('"абвгдеёжзийкл"').length, "13");
});

testCase(6, function () {
checkEval(JSON.parse('["' + 'α'.repeat(33) + '"]')[0][32], "α");
});

testCase(7, function () {
checkEval(JSON.parse('"\\u03B1"'), "α");
});

testCase(8, function () {
checkEval(JSON.parse('"\\uD801\\uDC00"'), "\ud801\udc00");
});

testCase(9, function () {
checkEval(JSON.parse('"\\u03B1"') == JSON.parse('"\\u03b1"'), "true");
});

testCase(10, function () {
checkEval(JSON.parse('"\\u03B1"').length, "1");
});

testCase(11, function () {
checkEval(JSON.parse('{"a":1}').a, "1");
});

testCase(12, function () {
checkEval(JSON.parse('{"a":1,"a":2}').a, "2");
});

testCase(13, function () {
checkEval(JSON.parse('{   "a" :  "b"   }').a, "b");
});

testCase(14, function () {
checkEval(JSON.parse('{"a":{"b":1}}').a.b, "1");
});

;__ce.end(undefined);
