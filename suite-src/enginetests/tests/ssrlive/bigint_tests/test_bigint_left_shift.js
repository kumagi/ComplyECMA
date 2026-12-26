/*---
description: ssrlive/javascript bigint_tests::test_bigint_left_shift
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(1n << 3n, "8");

;__ce.end(undefined);
