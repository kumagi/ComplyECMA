/*---
description: ssrlive/javascript increment_decrement::test_postfix_increment_array_index
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = [1,2,3]; a[0]++; checkEval(a[0], "2");

;__ce.end(undefined);
