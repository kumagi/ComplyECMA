/*---
description: ssrlive/javascript bigint_tests::test_bigint_division_truncates
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(5n / 2n, "2");

;__ce.end(undefined);
