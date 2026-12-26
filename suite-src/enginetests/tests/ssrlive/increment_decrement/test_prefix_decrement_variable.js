/*---
description: ssrlive/javascript increment_decrement::test_prefix_decrement_variable
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let i = 3; --i; checkEval(i, "2");

;__ce.end(undefined);
