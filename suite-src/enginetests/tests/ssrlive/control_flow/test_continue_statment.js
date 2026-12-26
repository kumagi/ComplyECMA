/*---
description: ssrlive/javascript control_flow::test_continue_statment
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let sum = 0; for (let i = 1; i <= 5; i = i + 1) { if (i % 2 == 0) { continue; } sum = sum + i; } checkEval(sum, "9");

;__ce.end(undefined);
