/*---
description: ssrlive/javascript reflect_tests::test_reflect_set
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let obj = {}; Reflect.set(obj, 'test', 123); checkEval(obj.test, "123");

;__ce.end(undefined);
