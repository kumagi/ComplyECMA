/*---
description: ssrlive/javascript control_flow::test_switch_break_statement_match
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let result = 0; switch (1) { case 1: result = 10; break; case 2: result = 20; } checkEval(result, "10");

;__ce.end(undefined);
