/*---
description: go-quickjs TestJSONNestingIsBounded
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.parse("[".repeat(100) + "]".repeat(100)).length, "1");
});

testCase(1, function () {
checkEval(JSON.stringify(JSON.parse("[".repeat(500) + "]".repeat(500))).length, "1000");
});

;__ce.end(undefined);
