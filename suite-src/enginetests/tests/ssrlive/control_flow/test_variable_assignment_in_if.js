/*---
description: ssrlive/javascript control_flow::test_variable_assignment_in_if
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let result = 0; if (1) { result = 42; } checkEval(result, "42");

;__ce.end(undefined);
