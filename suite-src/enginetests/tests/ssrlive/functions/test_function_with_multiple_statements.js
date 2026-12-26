/*---
description: ssrlive/javascript functions::test_function_with_multiple_statements
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function test() { let x = 10; let y = 20; return x + y; } checkEval(test(), "30");

;__ce.end(undefined);
