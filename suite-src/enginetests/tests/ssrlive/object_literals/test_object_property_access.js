/*---
description: ssrlive/javascript object_literals::test_object_property_access
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let obj = {name: 'hello', value: 42}; checkEval(obj.name, "hello");

;__ce.end(undefined);
