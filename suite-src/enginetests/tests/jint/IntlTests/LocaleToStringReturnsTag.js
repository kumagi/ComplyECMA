/*---
description: jint IntlTests::LocaleToStringReturnsTag
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Intl.Locale('en-US').toString(), "en-US");

;__ce.end(undefined);
