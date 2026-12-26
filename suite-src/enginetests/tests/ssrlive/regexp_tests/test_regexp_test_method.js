/*---
description: ssrlive/javascript regexp_tests::test_regexp_test_method
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new RegExp('hello').test('hello world'), "true");

;__ce.end(undefined);
