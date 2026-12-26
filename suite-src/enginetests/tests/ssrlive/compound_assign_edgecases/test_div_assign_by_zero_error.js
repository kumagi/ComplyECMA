/*---
description: ssrlive/javascript compound_assign_edgecases::test_div_assign_by_zero_error
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let i = 5; checkEval(i /= 0, "Infinity");

;__ce.end(undefined);
