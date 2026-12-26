/*---
description: jint ErrorMessageSlotTests::NonEnumerableMessageIsSkippedByKeysAndJsonStringify
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var e = new Error('m'); e.foo = 1; Object.keys(e).join(',')
;
checkEval(JSON.stringify(new Error('secret')), "{}");

;__ce.end(undefined);
