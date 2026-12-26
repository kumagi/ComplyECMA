/*---
description: njs unit::very_long_test_under_MSAN_9
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('abc'.replace(/(?<named>b)/, (m, p, o, s, gr) => `|${gr.named}|`), "a|b|c");
});

testCase(1, function () {
checkEval('abcb'.replaceAll(/(?<named>b)/g, (m, p, o, s, gr) => `|${gr.named}|`), "a|b|c|b|");
});

testCase(2, function () {
checkEval('ABC'.replace(/[A-Z]/g, m => '-' + m.toLowerCase()), "-a-b-c");
});

testCase(3, function () {
checkEval('ABC'.replaceAll(/[A-Z]/g, m => '-' + m.toLowerCase()), "-a-b-c");
});

testCase(4, function () {
checkEval('abc'.replace(/(b)c/g, '|$01|'), "a|b|");
});

testCase(5, function () {
checkEval('abc'.replaceAll(/(b)c/g, '|$01|'), "a|b|");
});

testCase(6, function () {
checkEval('abc'.replace(/(b)c/g, '@$0|$01|$00@'), "a@$0|b|$00@");
});

testCase(7, function () {
checkEval('abc'.replaceAll(/(b)c/g, '@$0|$01|$00@'), "a@$0|b|$00@");
});

testCase(8, function () {
checkEval('abcdeFGHIJ'.replace(/(a)(b)(c)(d)(e)(F)(G)(H)(I)(J)/, '$9|$10|$11|$01'), "I|J|a1|a");
});

testCase(9, function () {
checkEval('abcdeFGHIJ abcdeFGHIJ'.replaceAll(/(a)(b)(c)(d)(e)(F)(G)(H)(I)(J)/g, '$9|$10|$11|$01'), "I|J|a1|a I|J|a1|a");
});

testCase(10, function () {
checkEval('abcdbe'.replace(/(b)/g, '$2$23'), "a$2$23cd$2$23e");
});

testCase(11, function () {
checkEval('abcdbe'.replaceAll(/(b)/g, '$2$23'), "a$2$23cd$2$23e");
});

testCase(12, function () {
checkEval('abcdbe'.replace(/(b)/g, '$2$23X$$Y'), "a$2$23X$Ycd$2$23X$Ye");
});

testCase(13, function () {
checkEval('abcdbe'.replaceAll(/(b)/g, '$2$23X$$Y'), "a$2$23X$Ycd$2$23X$Ye");
});

testCase(14, function () {
checkEval('abcdbe'.replace(/b/, '|$`X$\'|'), "a|aXcdbe|cdbe");
});

;__ce.end(undefined);
