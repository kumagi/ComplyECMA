/*---
description: jint NumericLiteralPrecisionTests::LiteralPropertyKeyRendersTheNearestDouble
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Object.keys({ 12345678901234567890: 1 })[0], "12345678901234567000");

;__ce.end(undefined);
