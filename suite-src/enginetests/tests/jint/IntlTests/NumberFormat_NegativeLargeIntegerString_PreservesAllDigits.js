/*---
description: jint IntlTests::NumberFormat_NegativeLargeIntegerString_PreservesAllDigits
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Intl.NumberFormat('en-US').format('-987654321987654321'), "-987,654,321,987,654,321");

;__ce.end(undefined);
