/*---
description: go-quickjs TestJSON
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify(1), "1");
});

testCase(1, function () {
checkEval(JSON.stringify("a"), "\"a\"");
});

testCase(2, function () {
checkEval(JSON.stringify(null), "null");
});

testCase(3, function () {
checkEval(JSON.stringify([1,2]), "[1,2]");
});

testCase(4, function () {
checkEval(JSON.stringify({a: 1}), "{\"a\":1}");
});

testCase(5, function () {
checkEval(JSON.stringify({a: undefined}), "{}");
});

testCase(6, function () {
checkEval(JSON.stringify([undefined]), "[null]");
});

testCase(7, function () {
checkEval(JSON.parse("1"), "1");
});

testCase(8, function () {
checkEval(JSON.parse('{"a":1}').a, "1");
});

testCase(9, function () {
checkEval(JSON.parse('[1,2,3]').length, "3");
});

testCase(10, function () {
checkEval(JSON.stringify(JSON.parse('{"a":[1,{"b":2}]}')), "{\"a\":[1,{\"b\":2}]}");
});

testCase(11, function () {
checkEval(JSON.stringify({a: 1}, null, 2), "{\n  \"a\": 1\n}");
});

;__ce.end(undefined);
