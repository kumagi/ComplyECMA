/*---
description: jint IntlTests::LocaleWithNumericOption
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Intl.Locale('en-US', { numeric: true }).numeric, "true");

;__ce.end(undefined);
