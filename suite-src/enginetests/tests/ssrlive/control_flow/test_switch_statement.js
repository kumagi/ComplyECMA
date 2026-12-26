/*---
description: ssrlive/javascript control_flow::test_switch_statement
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let result = 0; switch (2) { case 1: result = 10; case 2: result = 20; case 3: result = 30; } checkEval(result, "30");

;__ce.end(undefined);
