/*---
description: njs unit::Object_create_17
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = Object.create(Object.prototype);checkEval(Object.getPrototypeOf(o) === Object.prototype, "true");
});

testCase(1, function () {
checkEval([true, 42, '', Symbol()].every((x) => Object.getPrototypeOf(x) == Object.getPrototypeOf(Object(x))), "true");
});

;__ce.end(undefined);
