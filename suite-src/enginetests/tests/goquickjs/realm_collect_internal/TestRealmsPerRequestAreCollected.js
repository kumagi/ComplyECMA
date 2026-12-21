/*---
description: go-quickjs TestRealmsPerRequestAreCollected
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(0, "0");
});

testCase(1, function () {
0
;
checkEval(({n: 0}), "[object Object]");
});

;__ce.end(undefined);
