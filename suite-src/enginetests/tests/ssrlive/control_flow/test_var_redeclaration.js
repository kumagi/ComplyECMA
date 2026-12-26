/*---
description: ssrlive/javascript control_flow::test_var_redeclaration
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = 1; var a = 2; checkEval(a, "2");

;__ce.end(undefined);
