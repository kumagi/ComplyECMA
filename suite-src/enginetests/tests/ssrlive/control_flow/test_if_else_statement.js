/*---
description: ssrlive/javascript control_flow::test_if_else_statement
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let x = 2; if (x > 3) { x = 10; } else { x = 20; } checkEval(x, "20");

;__ce.end(undefined);
