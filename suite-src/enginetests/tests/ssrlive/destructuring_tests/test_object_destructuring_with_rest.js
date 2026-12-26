/*---
description: ssrlive/javascript destructuring_tests::test_object_destructuring_with_rest
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let {a, ...rest} = {a: 1, b: 2, c: 3}; checkEval(rest.b + rest.c, "5");

;__ce.end(undefined);
