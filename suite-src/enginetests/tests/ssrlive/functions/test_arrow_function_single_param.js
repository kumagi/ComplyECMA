/*---
description: ssrlive/javascript functions::test_arrow_function_single_param
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let square = x => x * x; checkEval(square(5), "25");

;__ce.end(undefined);
