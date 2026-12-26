/*---
description: otto otto::TestBinaryOperation
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
0 == 1
;
checkEval(1 == "1", "true");
checkEval(0 === 1, "false");
checkEval(1 === "1", "false");
checkEval("1" === "1", "true");

;__ce.end(undefined);
