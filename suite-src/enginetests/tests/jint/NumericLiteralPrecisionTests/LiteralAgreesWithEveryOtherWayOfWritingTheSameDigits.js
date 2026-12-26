/*---
description: jint NumericLiteralPrecisionTests::LiteralAgreesWithEveryOtherWayOfWritingTheSameDigits
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((12345678901234567890 === Number('12345678901234567890'))
&& (12345678901234567890 === parseFloat('12345678901234567890'))
&& (12345678901234567890 === JSON.parse('12345678901234567890'))
&& (12345678901234567890 === 1.2345678901234567e19)
&& (12345678901234567890 === 12345678901234567890.0), "true");

;__ce.end(undefined);
