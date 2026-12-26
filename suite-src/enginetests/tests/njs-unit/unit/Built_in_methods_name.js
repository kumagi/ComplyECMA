/*---
description: njs unit::Built_in_methods_name
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(4, function () {
var a = 0; checkEval(!!a, "false");
});

testCase(5, function () {
var a = 5; checkEval(!!a, "true");
});

;__ce.end(undefined);
