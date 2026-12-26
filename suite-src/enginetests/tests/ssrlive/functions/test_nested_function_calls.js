/*---
description: ssrlive/javascript functions::test_nested_function_calls
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function double(x) { return x * 2; } function add(a, b) { return double(a) + double(b); } checkEval(add(3, 4), "14");

;__ce.end(undefined);
