/*---
description: ssrlive/javascript control_flow::test_do_while_loop
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let sum = 0; let i = 1; do { sum = sum + i; i = i + 1; } while (i <= 5); checkEval(sum, "15");

;__ce.end(undefined);
