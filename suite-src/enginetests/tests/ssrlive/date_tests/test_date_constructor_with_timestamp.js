/*---
description: ssrlive/javascript date_tests::test_date_constructor_with_timestamp
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Date(1234567890000).getTime(), "1234567890000");

;__ce.end(undefined);
