/*---
description: jint IntlTests::NumberFormat_ShortDecimalString_IsWrittenAsItsNumber
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Intl.NumberFormat('en-US').format('1.23'), "1.23");

;__ce.end(undefined);
