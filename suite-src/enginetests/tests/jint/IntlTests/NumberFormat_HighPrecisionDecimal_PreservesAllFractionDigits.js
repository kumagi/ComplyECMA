/*---
description: jint IntlTests::NumberFormat_HighPrecisionDecimal_PreservesAllFractionDigits
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Intl.NumberFormat('en-US', {maximumFractionDigits: 20}).format('1.0000000000000001'), "1.0000000000000001");

;__ce.end(undefined);
