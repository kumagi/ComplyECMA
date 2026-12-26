/*---
description: ssrlive/javascript control_flow::test_var_in_block_scope
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() { if (true) { var a = 5; } return a; } checkEval(f(), "5");

;__ce.end(undefined);
