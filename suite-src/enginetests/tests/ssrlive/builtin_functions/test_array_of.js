/*---
description: ssrlive/javascript builtin_functions::test_array_of
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let res = Array.of(1, 2, 3); checkEval(res.length === 3 && res[0] === 1 && res[1] === 2 && res[2] === 3, "true");

;__ce.end(undefined);
