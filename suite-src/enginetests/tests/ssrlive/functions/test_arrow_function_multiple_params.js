/*---
description: ssrlive/javascript functions::test_arrow_function_multiple_params
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let add = (a, b) => a + b; checkEval(add(3, 4), "7");

;__ce.end(undefined);
