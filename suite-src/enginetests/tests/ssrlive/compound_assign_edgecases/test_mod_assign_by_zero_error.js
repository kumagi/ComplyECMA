/*---
description: ssrlive/javascript compound_assign_edgecases::test_mod_assign_by_zero_error
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let i = 5; checkEval(i %= 0, "NaN");

;__ce.end(undefined);
