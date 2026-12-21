/*---
description: go-quickjs TestCollectionConstructorSources
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var k = {}; checkEval(String(new WeakMap([[k, 1]]).get(k)), "1");
});

testCase(1, function () {
var s = Symbol(); checkEval(String(new WeakMap([[s, 1]]).get(s)), "1");
});

testCase(2, function () {
var k = {}; checkEval(String(new WeakSet([k]).has(k)), "true");
});

testCase(3, function () {
checkEval(String(new Map([[1, 2]]).get(1)), "2");
});

testCase(4, function () {
checkEval([...new Set([1, 2])].join(","), "1,2");
});

testCase(5, function () {
checkEval(String(new WeakMap().has({})) + "," + String(new Map(undefined).size), "false,0");
});

testCase(6, function () {
checkEval(String(new Set(null).size), "0");
});

testCase(7, function () {
checkEval(String(new Map(new Map([[1, 2]])).get(1)), "2");
});

testCase(8, function () {
checkThrows("TypeError", function () {
new WeakMap([[1, 2]])
});
});

testCase(9, function () {
checkThrows("TypeError", function () {
new WeakSet([1])
});
});

testCase(10, function () {
checkThrows("TypeError", function () {
new WeakMap([[Symbol.for("registered"), 1]])
});
});

testCase(11, function () {
checkThrows("TypeError", function () {
new WeakMap(1)
});
});

testCase(12, function () {
checkThrows("TypeError", function () {
new Map(1)
});
});

testCase(13, function () {
checkThrows("TypeError", function () {
new Set(1)
});
});

testCase(14, function () {
checkThrows("TypeError", function () {
new Map([1])
});
});

;__ce.end(undefined);
