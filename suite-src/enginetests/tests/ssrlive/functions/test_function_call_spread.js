/*---
description: ssrlive/javascript functions::test_function_call_spread
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function sum(a, b, c) { return a + b + c; } let nums = [1, 2, 3]; checkEval(sum(...nums), "6");

;__ce.end(undefined);
