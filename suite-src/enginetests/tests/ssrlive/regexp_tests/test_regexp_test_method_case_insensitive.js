/*---
description: ssrlive/javascript regexp_tests::test_regexp_test_method_case_insensitive
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new RegExp('hello', 'i').test('HELLO world'), "true");

;__ce.end(undefined);
