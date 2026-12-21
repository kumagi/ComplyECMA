/*---
description: go-quickjs TestJSONStringifyShapes
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify({a: undefined, b: 1}), "{\"b\":1}");
});

testCase(1, function () {
checkEval(JSON.stringify({a: 1, b: undefined}), "{\"a\":1}");
});

testCase(2, function () {
checkEval(JSON.stringify({a: undefined}), "{}");
});

testCase(3, function () {
checkEval(JSON.stringify({a: 1, b: undefined, c: 2}), "{\"a\":1,\"c\":2}");
});

testCase(4, function () {
checkEval(JSON.stringify({a: undefined, b: undefined}), "{}");
});

testCase(5, function () {
checkEval(JSON.stringify({a: function () {}, b: Symbol()}), "{}");
});

testCase(6, function () {
checkEval(JSON.stringify({a: {b: undefined}, c: 1}), "{\"a\":{},\"c\":1}");
});

testCase(7, function () {
checkEval(JSON.stringify({a: undefined, b: 1}, null, 1), "{\n \"b\": 1\n}");
});

testCase(8, function () {
checkEval(JSON.stringify({a: undefined}, null, 1), "{}");
});

testCase(9, function () {
checkEval(JSON.stringify({a: [1, undefined]}, null, 1), "{\n \"a\": [\n  1,\n  null\n ]\n}");
});

testCase(10, function () {
checkEval(JSON.stringify([undefined, 1, function () {}]), "[null,1,null]");
});

testCase(11, function () {
checkEval(JSON.stringify([]), "[]");
});

testCase(12, function () {
checkEval(JSON.stringify([[], {}, [[]]]), "[[],{},[[]]]");
});

testCase(13, function () {
checkEval(JSON.stringify([0, -0, 1, -1, 1e21, 1e-7, 0.5, NaN, Infinity]), "[0,0,1,-1,1e+21,1e-7,0.5,null,null]");
});

testCase(14, function () {
checkEval(JSON.stringify(9007199254740993e3), "9007199254740993000");
});

testCase(15, function () {
checkEval(JSON.stringify(2 ** 53), "9007199254740992");
});

testCase(16, function () {
checkEval(JSON.stringify(2 ** 53 + 2), "9007199254740994");
});

testCase(17, function () {
checkEval(JSON.stringify(1e300), "1e+300");
});

testCase(18, function () {
checkEval(JSON.stringify("plain"), "\"plain\"");
});

testCase(19, function () {
checkEval(JSON.stringify("a\"b"), "\"a\\\"b\"");
});

testCase(20, function () {
checkEval(JSON.stringify("tab\tend"), "\"tab\\tend\"");
});

testCase(21, function () {
checkEval(JSON.stringify("\\"), "\"\\\\\"");
});

testCase(22, function () {
checkEval(JSON.stringify("héllo →"), "\"héllo →\"");
});

testCase(23, function () {
checkEval(JSON.stringify("é\né"), "\"é\\né\"");
});

testCase(24, function () {
checkEval(JSON.stringify("\u0000\u001f"), "\"\\u0000\\u001f\"");
});

testCase(25, function () {
checkEval(JSON.stringify({"a\"b": 1, "c\td": 2}), "{\"a\\\"b\":1,\"c\\td\":2}");
});

;__ce.end(undefined);
