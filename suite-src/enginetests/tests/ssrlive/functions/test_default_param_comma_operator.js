/*---
description: ssrlive/javascript functions::test_default_param_comma_operator
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function g(a = (1,2), b = 4) { return a + b; } checkEval(g(), "6");

;__ce.end(undefined);
