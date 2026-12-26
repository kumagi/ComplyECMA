/*---
description: njs unit::very_long_test_under_MSAN_10
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('abcdbe'.replaceAll(/b/g, '|$`X$\'|'), "a|aXcdbe|cd|abcdXe|e");
});

testCase(1, function () {
checkEval('abcdbefbgh'.replace(/b/g, '|$`X$\'|'), "a|aXcdbefbgh|cd|abcdXefbgh|ef|abcdbefXgh|gh");
});

testCase(2, function () {
checkEval('abcdbefbgh'.replaceAll(/b/g, '|$`X$\'|'), "a|aXcdbefbgh|cd|abcdXefbgh|ef|abcdbefXgh|gh");
});

testCase(3, function () {
checkEval('abc12345#$*%'.replace(/([^\d]*)(\d*)([^\w]*)/, '$1-$2-$3'), "abc-12345-#$*%");
});

testCase(4, function () {
checkEval('abc12345#$*%'.replaceAll(/([^\d]*)(\d*)([^\w]*)/g, '$1-$2-$3'), "abc-12345-#$*%--");
});

testCase(5, function () {
checkEval('$1,$2'.replace(/(\$(\d))/g, '$$1-$1$2'), "$1-$11,$1-$22");
});

testCase(6, function () {
checkEval('$1,$2'.replaceAll(/(\$(\d))/g, '$$1-$1$2'), "$1-$11,$1-$22");
});

testCase(7, function () {
checkEval('ABC'.replace(/(h*)(z*)(g*)/g, '$1@$2α$3'), "@αA@αB@αC@α");
});

testCase(8, function () {
checkEval('ABC'.replaceAll(/(h*)(z*)(g*)/g, '$1@$2α$3'), "@αA@αB@αC@α");
});

testCase(9, function () {
checkEval('abc'.replace(/(h*)(z*)/g, '$1@$2#$3:'), "@#$3:a@#$3:b@#$3:c@#$3:");
});

testCase(10, function () {
checkEval('abc'.replaceAll(/(h*)(z*)/g, '$1@$2#$3:'), "@#$3:a@#$3:b@#$3:c@#$3:");
});

testCase(11, function () {
checkEval(/b(c)(z)?(.)/[Symbol.replace]('abcde', '[$1$2$3]'), "a[cd]e");
});

testCase(12, function () {
checkEval(/b(c)(z)?(.)/[Symbol.replace]('abcde', '[$01$02$03$04$00]'), "a[cd$04$00]e");
});

testCase(13, function () {
var r = /./; r.exec = () => {return {}};checkEval(r[Symbol.replace]('ABCD', 'b'), "b");
});

testCase(14, function () {
var r = /./; r.exec = () => {return {}};checkEval(r[Symbol.replace]('ABCD', (m,p,o) => `${m}|${p}|${o}`), "undefined|0|ABCD");
});

;__ce.end(undefined);
