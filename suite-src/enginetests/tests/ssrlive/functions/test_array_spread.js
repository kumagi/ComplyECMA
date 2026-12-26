/*---
description: ssrlive/javascript functions::test_array_spread
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let arr1 = [1, 2, 3]; let arr2 = [4, 5, 6]; let combined = [...arr1, ...arr2]; checkEval(combined[0] + combined[1] + combined[2] + combined[3] + combined[4] + combined[5], "21");

;__ce.end(undefined);
