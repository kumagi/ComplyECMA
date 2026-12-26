/*---
description: ssrlive/javascript object_literals::test_nested_object
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let nested = {a: {b: 1}}; checkEval(nested.a.b, "1");

;__ce.end(undefined);
