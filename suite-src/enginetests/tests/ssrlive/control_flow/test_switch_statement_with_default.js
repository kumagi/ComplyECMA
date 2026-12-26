/*---
description: ssrlive/javascript control_flow::test_switch_statement_with_default
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let result = 0; switch (5) { case 1: result = 10; case 2: result = 20; default: result = 99; } checkEval(result, "99");

;__ce.end(undefined);
