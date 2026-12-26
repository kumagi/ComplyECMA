/*---
description: ssrlive/javascript builtin_functions::test_object_keys
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let obj = {a: 1, b: 2}; checkEval(Object.keys(obj).length, "2");

;__ce.end(undefined);
