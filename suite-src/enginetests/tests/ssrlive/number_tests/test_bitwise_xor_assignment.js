/*---
description: ssrlive/javascript number_tests::test_bitwise_xor_assignment
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = 5; a ^= 3; checkEval(a, "6");

;__ce.end(undefined);
