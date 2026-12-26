/*---
description: jint IntlTests::CollatorToStringTagIsCorrect
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Object.prototype.toString.call(new Intl.Collator('en-US')), "[object Intl.Collator]");

;__ce.end(undefined);
