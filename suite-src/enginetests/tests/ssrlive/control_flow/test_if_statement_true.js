/*---
description: ssrlive/javascript control_flow::test_if_statement_true
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let x = 5; if (x > 3) { x = x + 1; } checkEval(x, "6");

;__ce.end(undefined);
