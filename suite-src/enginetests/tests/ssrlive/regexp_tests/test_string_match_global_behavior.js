/*---
description: ssrlive/javascript regexp_tests::test_string_match_global_behavior
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval('cdbbdbsbz'.match(/d(b+)d/g)[0], "dbbd");

;__ce.end(undefined);
