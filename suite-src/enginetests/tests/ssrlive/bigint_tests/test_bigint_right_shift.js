/*---
description: ssrlive/javascript bigint_tests::test_bigint_right_shift
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(8n >> 2n, "2");

;__ce.end(undefined);
