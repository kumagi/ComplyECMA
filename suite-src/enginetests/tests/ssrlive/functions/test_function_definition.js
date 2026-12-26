/*---
description: ssrlive/javascript functions::test_function_definition
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function add(a, b) { return a + b; } checkEval(add(3, 4), "7");

;__ce.end(undefined);
