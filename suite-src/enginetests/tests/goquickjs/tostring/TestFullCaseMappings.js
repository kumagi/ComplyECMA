/*---
description: go-quickjs TestFullCaseMappings
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval("ß".toUpperCase(), "SS");
});

testCase(1, function () {
checkEval("ﬁ".toUpperCase(), "FI");
});

testCase(2, function () {
checkEval(String("İ".toLowerCase() === "i̇"), "true");
});

testCase(3, function () {
checkEval(String("ŉ".toUpperCase() === "ʼN"), "true");
});

testCase(4, function () {
checkEval(String("ﬓ".toUpperCase() === "ՄՆ"), "true");
});

testCase(5, function () {
checkEval(String("AΣ".toLowerCase() === "aς"), "true");
});

testCase(6, function () {
checkEval(String("ΣA".toLowerCase() === "σa"), "true");
});

testCase(7, function () {
checkEval(String("AΣB".toLowerCase() === "aσb"), "true");
});

testCase(8, function () {
checkEval(String("Σ".toLowerCase() === "σ"), "true");
});

testCase(9, function () {
checkEval(String("A­Σ".toLowerCase() === "a­ς"), "true");
});

testCase(10, function () {
checkEval(String("AΣ­".toLowerCase() === "aς­"), "true");
});

testCase(11, function () {
checkEval(String("AΣ­B".toLowerCase() === "aσ­b"), "true");
});

testCase(12, function () {
checkEval("abc".toUpperCase() + "ABC".toLowerCase(), "ABCabc");
});

testCase(13, function () {
checkEval("ÄÖÜ".toLowerCase(), "äöü");
});

testCase(14, function () {
checkEval("123 !".toUpperCase(), "123 !");
});

;__ce.end(undefined);
