/*---
description: ssrlive/javascript destructuring_tests::test_nested_destructuring
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let [a, {b}] = [1, {b: 2, c: 3}]; checkEval(a + b, "3");

;__ce.end(undefined);
