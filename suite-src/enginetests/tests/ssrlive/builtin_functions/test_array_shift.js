/*---
description: ssrlive/javascript builtin_functions::test_array_shift
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let arr = Array(); arr.push(1); arr.push(2); arr.push(3); let first = arr.shift(); checkEval(arr.join(','), "2,3");

;__ce.end(undefined);
