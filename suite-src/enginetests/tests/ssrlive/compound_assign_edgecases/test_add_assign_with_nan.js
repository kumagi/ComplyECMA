/*---
description: ssrlive/javascript compound_assign_edgecases::test_add_assign_with_nan
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let i = NaN; i += 5; checkEval(i, "NaN");

;__ce.end(undefined);
