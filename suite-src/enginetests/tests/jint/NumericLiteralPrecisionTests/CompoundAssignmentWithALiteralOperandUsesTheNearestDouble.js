/*---
description: jint NumericLiteralPrecisionTests::CompoundAssignmentWithALiteralOperandUsesTheNearestDouble
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () { var a = 0; a += 12345678901234567890; return a.toString(); })(), "12345678901234567000");

;__ce.end(undefined);
