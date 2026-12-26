/*---
description: ssrlive/javascript builtin_functions::test_array_flat_map
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let arr = Array(); arr.push(1); arr.push(2); let res = arr.flatMap(function(x) { let result = Array(); result.push(x); result.push(x*2); return result; }); checkEval(res.length === 4 && res[0] === 1 && res[1] === 2 && res[2] === 2 && res[3] === 4, "true");

;__ce.end(undefined);
