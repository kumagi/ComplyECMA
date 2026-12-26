/*---
description: jint ComputedPropertyKeyTests::BooleanLiteralComputedKeyUsesJavaScriptSpelling
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.stringify(Object.keys({ [true]: 1, [false]: 2 }))
;
checkEval(({ [true]: 1 })['true'], "1");
checkEval(({ [true]: 1 })[true], "1");

;__ce.end(undefined);
