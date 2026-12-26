/*---
description: jint IntlTests::LocaleMinimize
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Intl.Locale('en-US').minimize().toString(), "en");

;__ce.end(undefined);
