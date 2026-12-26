/*---
description: ssrlive/javascript control_flow::test_while_loop_zero_iterations
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let count = 0; let i = 5; while (i < 5) { count = count + 1; i = i + 1; } checkEval(count, "0");

;__ce.end(undefined);
