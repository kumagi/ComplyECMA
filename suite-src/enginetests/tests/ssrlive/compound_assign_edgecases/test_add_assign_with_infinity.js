/*---
description: ssrlive/javascript compound_assign_edgecases::test_add_assign_with_infinity
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let i = 1e309; i += 1; checkEval(i, "Infinity");

;__ce.end(undefined);
