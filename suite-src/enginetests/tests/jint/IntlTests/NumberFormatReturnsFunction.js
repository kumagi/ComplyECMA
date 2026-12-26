/*---
description: jint IntlTests::NumberFormatReturnsFunction
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(typeof new Intl.NumberFormat('en-US').format, "function");

;__ce.end(undefined);
