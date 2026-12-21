/*---
description: go-quickjs TestTemplateLiterals
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(`hello`, "hello");
});

testCase(1, function () {
const n = 'world'; checkEval(`hello ${n}`, "hello world");
});

testCase(2, function () {
checkEval(`${1 + 2}`, "3");
});

testCase(3, function () {
const a = 1, b = 2; checkEval(`${a}+${b}=${a + b}`, "1+2=3");
});

;__ce.end(undefined);
