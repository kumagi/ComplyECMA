/*---
description: go-quickjs TestStringObjectIndices
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Object.keys("ab").join(","), "0,1");
});

testCase(1, function () {
checkEval(Object.getOwnPropertyNames("ab").join(","), "0,1,length");
});

testCase(2, function () {
checkEval(Object.keys(new String("ab")).join(","), "0,1");
});

testCase(3, function () {
checkEval(JSON.stringify(Object.entries("ab")), "[[\"0\",\"a\"],[\"1\",\"b\"]]");
});

testCase(4, function () {
checkEval(JSON.stringify(Object.getOwnPropertyDescriptor(new String("ab"), "0")), "{\"value\":\"a\",\"writable\":false,\"enumerable\":true,\"configurable\":false}");
});

testCase(5, function () {
checkEval(JSON.stringify(Object.getOwnPropertyDescriptor(new String("ab"), "length")), "{\"value\":2,\"writable\":false,\"enumerable\":false,\"configurable\":false}");
});

testCase(6, function () {
checkEval(String(Object.getOwnPropertyDescriptor(new String("ab"), "5")), "undefined");
});

testCase(7, function () {
var s = new String("ab"); s.x = 1; checkEval(Object.keys(s).join(","), "0,1,x");
});

testCase(8, function () {
var out = []; for (var k in "ab") out.push(k); checkEval(out.join(","), "0,1");
});

testCase(9, function () {
checkEval(String(Object.setPrototypeOf(1, null)), "1");
});

testCase(10, function () {
checkThrows("TypeError", function () {
Object.setPrototypeOf(null, {})
});
});

testCase(11, function () {
checkThrows("TypeError", function () {
Object.setPrototypeOf(undefined, {})
});
});

testCase(12, function () {
checkThrows("TypeError", function () {
Object.setPrototypeOf(null, 1)
});
});

;__ce.end(undefined);
