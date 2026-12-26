/*---
description: ssrlive/javascript date_tests::test_date_constructor_with_iso_string
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Date('2023-12-25T10:30:00Z').getTime(), "1703500200000");

;__ce.end(undefined);
