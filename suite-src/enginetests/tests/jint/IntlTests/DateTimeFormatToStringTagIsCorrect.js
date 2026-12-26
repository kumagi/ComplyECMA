/*---
description: jint IntlTests::DateTimeFormatToStringTagIsCorrect
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Object.prototype.toString.call(new Intl.DateTimeFormat('en-US')), "[object Intl.DateTimeFormat]");

;__ce.end(undefined);
