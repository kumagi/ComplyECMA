/*---
description: ssrlive/javascript compound_assign_edgecases::test_mul_assign_non_number_error
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let s = 'a'; checkEval(s *= 2, "NaN");

;__ce.end(undefined);
