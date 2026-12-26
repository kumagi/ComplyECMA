/*---
description: ssrlive/javascript date_tests::test_date_constructor_with_components
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Date(2023, 11, 25, 10, 30, 0, 0).getFullYear(), "2023");

;__ce.end(undefined);
