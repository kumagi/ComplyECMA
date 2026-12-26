/*---
description: jint IntlTests::CollatorCompareReturnsFunction
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(typeof new Intl.Collator('en-US').compare, "function");

;__ce.end(undefined);
