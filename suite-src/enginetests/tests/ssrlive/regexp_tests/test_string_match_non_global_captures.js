/*---
description: ssrlive/javascript regexp_tests::test_string_match_non_global_captures
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval('cdbbdbsbz'.match(/d(b+)d/)[1], "bb");

;__ce.end(undefined);
