/*---
description: ssrlive/javascript control_flow::test_var_hoisting
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() { a = 10; return a; var a; } checkEval(f(), "10");

;__ce.end(undefined);
