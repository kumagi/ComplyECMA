/*---
description: ssrlive/javascript builtin_functions::test_object_assign
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
let target = {a: 1}; let source = {b: 2, c: 3}; Object.assign(target, source); checkEval(target.c, "3");
});

testCase(1, function () {
let target = {a: 1}; let result = Object.assign(target, {b: 2}); checkEval(result.a + result.b, "3");
});

;__ce.end(undefined);
