/*---
description: ssrlive/javascript regexp_tests::test_regexp_to_string
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new RegExp('ab+c').toString(), "/ab+c/");

;__ce.end(undefined);
