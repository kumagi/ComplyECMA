/*---
description: jint NumericLiteralPrecisionTests::LiteralAndItsExactDoubleAreTheSameNumber
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(12345678901234567890 === 12345678901234567168, "true");

;__ce.end(undefined);
