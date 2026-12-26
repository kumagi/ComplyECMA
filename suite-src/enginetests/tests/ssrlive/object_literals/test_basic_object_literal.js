/*---
description: ssrlive/javascript object_literals::test_basic_object_literal
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let obj = {a: 1, b: 2}; checkEval(obj.a + obj.b, "3");

;__ce.end(undefined);
