/*---
description: ssrlive/javascript builtin_functions::test_array_flat
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let arr = Array(); let subarr = Array(); subarr.push(2); subarr.push(3); arr.push(1); arr.push(subarr); arr.push(4); let flat = arr.flat(); checkEval(flat.length === 4 && flat[0] === 1 && flat[1] === 2 && flat[2] === 3 && flat[3] === 4, "true");

;__ce.end(undefined);
