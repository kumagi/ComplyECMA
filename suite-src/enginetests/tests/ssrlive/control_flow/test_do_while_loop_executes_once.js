/*---
description: ssrlive/javascript control_flow::test_do_while_loop_executes_once
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let count = 0; let i = 5; do { count = count + 1; i = i + 1; } while (i < 5); checkEval(count, "1");

;__ce.end(undefined);
