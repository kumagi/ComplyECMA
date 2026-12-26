/*---
description: ssrlive/javascript regexp_tests::test_regexp_exec_method
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new RegExp('hello').exec('hello world')[0], "hello");

;__ce.end(undefined);
