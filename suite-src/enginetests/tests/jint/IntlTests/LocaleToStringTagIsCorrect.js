/*---
description: jint IntlTests::LocaleToStringTagIsCorrect
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Object.prototype.toString.call(new Intl.Locale('en-US')), "[object Intl.Locale]");

;__ce.end(undefined);
