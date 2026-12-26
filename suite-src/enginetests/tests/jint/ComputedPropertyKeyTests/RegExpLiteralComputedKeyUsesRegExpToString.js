/*---
description: jint ComputedPropertyKeyTests::RegExpLiteralComputedKeyUsesRegExpToString
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.stringify(Object.keys({ [/a/]: 0 }))
;
checkEval(({ [/a/]: 0 })[/a/], "0");
checkEval(JSON.stringify(Object.keys({ [/a/gi]: 0 })), "[\"/a/gi\"]");

;__ce.end(undefined);
