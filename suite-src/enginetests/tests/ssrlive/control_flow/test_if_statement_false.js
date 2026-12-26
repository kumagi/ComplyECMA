/*---
description: ssrlive/javascript control_flow::test_if_statement_false
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let x = 2; if (x > 3) { x = x + 1; } checkEval(x, "2");

;__ce.end(undefined);
