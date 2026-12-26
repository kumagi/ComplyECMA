/*---
description: njs unit::String_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(typeof new String, "object");
});

testCase(1, function () {
checkEval(String.name, "String");
});

testCase(2, function () {
checkEval(String.length, "1");
});

;__ce.end(undefined);
