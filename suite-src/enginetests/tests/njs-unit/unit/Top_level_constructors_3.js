/*---
description: njs unit::Top_level_constructors_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.parse('[{}, true ,1.1e2, {"a":[3,"b"]}]')[3].a[1], "b");
});

testCase(1, function () {
var o = JSON.parse('{"a":2}');checkEval(Object.getOwnPropertyDescriptor(o, 'a').configurable, "true");
});

testCase(2, function () {
var o = JSON.parse('{"a":2}');checkEval(Object.getOwnPropertyDescriptor(o, 'a').writable, "true");
});

testCase(3, function () {
var o = JSON.parse('{"a":2}');checkEval(Object.getOwnPropertyDescriptor(o, 'a').enumerable, "true");
});

testCase(4, function () {
var o = JSON.parse('{"a":2}');o.a = 3; checkEval(o.a, "3");
});

testCase(5, function () {
var o = JSON.parse('{"a":2}');o.b = 3; checkEval(o.b, "3");
});

testCase(6, function () {
checkEval(JSON.parse('2') || 10, "2");
});

testCase(7, function () {
checkEval(JSON.parse('0') || 10, "10");
});

testCase(8, function () {
checkEval(JSON.parse('-0') || 10, "10");
});

testCase(9, function () {
checkEval(JSON.parse('"a"') || 10, "a");
});

testCase(10, function () {
checkEval(JSON.parse('""') || 10, "10");
});

testCase(11, function () {
checkEval(JSON.parse('true') || 10, "true");
});

testCase(12, function () {
checkEval(JSON.parse('false') || 10, "10");
});

testCase(13, function () {
checkEval(JSON.parse('null') || 10, "10");
});

testCase(14, function () {
var o = JSON.parse('{}', function(k, v) {return v;}); checkEval(o, "[object Object]");
});

;__ce.end(undefined);
