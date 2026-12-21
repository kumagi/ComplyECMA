/*---
description: go-quickjs TestBigIntPropertyKey
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Object.keys({999999999999999999n: 1}).join(), "999999999999999999");
});

testCase(1, function () {
checkEval(Object.keys({1n: "a", 0x10n: "b"}).join(), "1,16");
});

testCase(2, function () {
checkEval(JSON.stringify({1n: "a"}), "{\"1\":\"a\"}");
});

testCase(3, function () {
checkEval(({1n: "a"})[1], "a");
});

testCase(4, function () {
class C { 1n = 2 } checkEval(Object.keys(new C()).join(), "1");
});

;__ce.end(undefined);
