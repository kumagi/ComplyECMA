/*---
description: jint IntlTests::NumberFormatToStringTagIsCorrect
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Object.prototype.toString.call(new Intl.NumberFormat('en-US')), "[object Intl.NumberFormat]");

;__ce.end(undefined);
