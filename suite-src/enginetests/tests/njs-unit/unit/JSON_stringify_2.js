/*---
description: njs unit::JSON_stringify_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify(undefined), "undefined");
});

testCase(1, function () {
checkEval(JSON.stringify(Symbol()), "undefined");
});

testCase(2, function () {
checkEval(JSON.stringify({}), "{}");
});

testCase(3, function () {
checkEval(JSON.stringify([]), "[]");
});

testCase(4, function () {
var a = [1]; a[2] = 'x'; checkEval(JSON.stringify(a), "[1,null,\"x\"]");
});

;__ce.end(undefined);
