/*---
description: ssrlive/javascript functions::test_function_call
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function square(x) { return x * x; } checkEval(square(5), "25");

;__ce.end(undefined);
