/*---
description: ssrlive/javascript increment_decrement::test_postfix_decrement_variable
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let i = 5; i--; checkEval(i, "4");

;__ce.end(undefined);
