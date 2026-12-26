/*---
description: ssrlive/javascript control_flow::test_var_in_for_loop
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
for (var i = 0; i < 3; i++) {} checkEval(i, "3");

;__ce.end(undefined);
