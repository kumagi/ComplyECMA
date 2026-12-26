/*---
description: jint IntlTests::NumberFormat_SixteenDigitIntegerStringPast2To53_PreservesAllDigits
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Intl.NumberFormat('en-US').format('9007199254740993'), "9,007,199,254,740,993");

;__ce.end(undefined);
