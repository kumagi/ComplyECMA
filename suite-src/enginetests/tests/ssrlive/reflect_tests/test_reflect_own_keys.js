/*---
description: ssrlive/javascript reflect_tests::test_reflect_own_keys
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Reflect.ownKeys({a: 1, b: 2}).length, "2");

;__ce.end(undefined);
