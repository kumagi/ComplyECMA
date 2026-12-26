/*---
description: ssrlive/javascript destructuring_tests::test_array_destructuring_with_rest
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let [a, ...rest] = [1, 2, 3, 4]; checkEval(rest[0] + rest[1], "5");

;__ce.end(undefined);
