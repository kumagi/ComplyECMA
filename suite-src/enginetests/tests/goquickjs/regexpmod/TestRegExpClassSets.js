/*---
description: go-quickjs TestRegExpClassSets
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(/[[a-z][0-9]]/v.test("5")), "true");
});

testCase(1, function () {
checkEval(String(/[[a-z][0-9]]/v.test("!")), "false");
});

testCase(2, function () {
checkEval([/[[a-z]--[aeiou]]/v.test("b"), /[[a-z]--[aeiou]]/v.test("a")].join(","), "true,false");
});

testCase(3, function () {
checkEval([/[[a-z]&&[b-d]]/v.test("c"), /[[a-z]&&[b-d]]/v.test("z")].join(","), "true,false");
});

testCase(4, function () {
checkEval([/[\p{ASCII}--[a-z]]/v.test("A"), /[\p{ASCII}--[a-z]]/v.test("a")].join(","), "true,false");
});

testCase(5, function () {
checkEval(String(/[[a-z]--[aeiou]--[xyz]]/v.test("x")), "false");
});

testCase(6, function () {
checkEval(String(/[\p{ASCII}&&\p{Letter}&&[a-c]]/v.test("b")), "true");
});

testCase(7, function () {
checkEval([/[\q{abc|d}]/v.test("abc"), /[\q{abc|d}]/v.test("d")].join(","), "true,true");
});

testCase(8, function () {
checkEval("xabcy".replace(/[\q{abc}]/v, "-"), "x-y");
});

testCase(9, function () {
checkEval("abc".replace(/[\q{abc|a}]/v, "-"), "-");
});

testCase(10, function () {
checkEval(String(/[\q{a}]/v.test("a")), "true");
});

testCase(11, function () {
checkEval(String(/[\q{}]/v.test("")), "true");
});

testCase(12, function () {
checkEval(String(/[^a-z]/v.test("5")), "true");
});

testCase(13, function () {
checkEval(String(/[a-z]/v.test("m")), "true");
});

testCase(14, function () {
checkEval(String(/[\(]/v.test("(")), "true");
});

testCase(15, function () {
checkEval(String(/[\-]/v.test("-")), "true");
});

testCase(16, function () {
checkEval(String(/[[a]/u.test("[")), "true");
});

testCase(17, function () {
checkEval(String(/[a-z]/u.test("m")), "true");
});

testCase(18, function () {
checkThrows("SyntaxError", "new RegExp(\"[a--b&&c]\", \"v\")");
});

testCase(19, function () {
checkThrows("SyntaxError", "new RegExp(\"[^\\\\q{ab}]\", \"v\")");
});

testCase(20, function () {
checkThrows("SyntaxError", "new RegExp(\"[(]\", \"v\")");
});

testCase(21, function () {
checkThrows("SyntaxError", "new RegExp(\"[{]\", \"v\")");
});

testCase(22, function () {
checkThrows("SyntaxError", "new RegExp(\"[!!]\", \"v\")");
});

testCase(23, function () {
checkThrows("SyntaxError", "new RegExp(\"[a&&&b]\", \"v\")");
});

testCase(24, function () {
checkThrows("SyntaxError", "new RegExp(\"[\\\\q{ab]\", \"v\")");
});

testCase(25, function () {
checkThrows("SyntaxError", "new RegExp(\"[a-\\\\d]\", \"v\")");
});

;__ce.end(undefined);
