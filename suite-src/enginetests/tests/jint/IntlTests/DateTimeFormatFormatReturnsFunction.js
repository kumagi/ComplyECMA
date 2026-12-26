/*---
description: jint IntlTests::DateTimeFormatFormatReturnsFunction
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(typeof new Intl.DateTimeFormat('en-US').format, "function");

;__ce.end(undefined);
