/*---
description: ssrlive/javascript number_tests::test_number_constructor_with_invalid_string
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Number('not a number'), "NaN");

;__ce.end(undefined);
