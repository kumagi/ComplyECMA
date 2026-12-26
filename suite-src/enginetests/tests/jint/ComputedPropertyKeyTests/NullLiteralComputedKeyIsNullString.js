/*---
description: jint ComputedPropertyKeyTests::NullLiteralComputedKeyIsNullString
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.stringify(Object.keys({ [null]: 1 }))
;
checkEval(({ [null]: 1 })['null'], "1");

;__ce.end(undefined);
