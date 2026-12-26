/*---
description: ssrlive/javascript destructuring_tests::test_basic_array_destructuring
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let [a, b] = [1, 2]; checkEval(a + b, "3");

;__ce.end(undefined);
