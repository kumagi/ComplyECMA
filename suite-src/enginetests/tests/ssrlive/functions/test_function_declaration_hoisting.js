/*---
description: ssrlive/javascript functions::test_function_declaration_hoisting
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("hoistedFunction(); function hoistedFunction() { return 42; }"), "42");

;__ce.end(undefined);
