/*---
description: go-quickjs TestStringRegExpMethods
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval("2024-03-15".match(/(\d+)-(\d+)-(\d+)/).slice(1).join("/"), "2024/03/15");
});

testCase(1, function () {
checkEval("a1b2c3".match(/\d/g).join(""), "123");
});

testCase(2, function () {
checkEval(String("abc".match(/z/)), "null");
});

testCase(3, function () {
checkEval("hello world".replace(/o/g, "0"), "hell0 w0rld");
});

testCase(4, function () {
checkEval("hello".replace(/l/, "L"), "heLlo");
});

testCase(5, function () {
checkEval("John Smith".replace(/(\w+) (\w+)/, "$2 $1"), "Smith John");
});

testCase(6, function () {
checkEval("aaa".replace(/a/g, (m, i) => i), "012");
});

testCase(7, function () {
checkEval("a-b-c".split(/-/).join(","), "a,b,c");
});

testCase(8, function () {
checkEval("abc".search(/b/), "1");
});

testCase(9, function () {
checkEval("abc".search(/z/), "-1");
});

testCase(10, function () {
checkEval([..."a1b2".matchAll(/\d/g)].length, "2");
});

testCase(11, function () {
checkEval([..."a1b2".matchAll(/\d/g)][0][0], "1");
});

testCase(12, function () {
checkEval("a.b".split(".").length, "2");
});

testCase(13, function () {
checkEval("test".replace("t", "T"), "Test");
});

testCase(14, function () {
checkEval("a1b".replace(/\d/, "$&$&"), "a11b");
});

;__ce.end(undefined);
