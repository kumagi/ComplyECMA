/*---
description: ssrlive/javascript object_literals::test_object_with_string_keys
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let obj = {'key': 123}; checkEval(obj.key, "123");

;__ce.end(undefined);
