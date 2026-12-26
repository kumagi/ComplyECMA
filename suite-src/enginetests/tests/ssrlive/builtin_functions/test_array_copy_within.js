/*---
description: ssrlive/javascript builtin_functions::test_array_copy_within
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let arr = Array(); arr.push(1); arr.push(2); arr.push(3); arr.push(4); let res = arr.copyWithin(0, 2, 4); checkEval(res.length === 4 && res[0] === 3 && res[1] === 4 && res[2] === 3 && res[3] === 4, "true");

;__ce.end(undefined);
