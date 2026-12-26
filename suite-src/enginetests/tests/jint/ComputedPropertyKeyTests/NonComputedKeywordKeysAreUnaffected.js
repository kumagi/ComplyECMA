/*---
description: jint ComputedPropertyKeyTests::NonComputedKeywordKeysAreUnaffected
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
({ true: 1 }).true
;
checkEval(JSON.stringify(Object.keys({ true: 1, false: 2, null: 3 })), "[\"true\",\"false\",\"null\"]");
checkEval(({ true: 1 })['true'], "1");

;__ce.end(undefined);
