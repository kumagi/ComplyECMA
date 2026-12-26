/*---
description: ssrlive/javascript const_tests::test_const_vs_let
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let x = 42; x = 24; checkEval(x, "24");

;__ce.end(undefined);
