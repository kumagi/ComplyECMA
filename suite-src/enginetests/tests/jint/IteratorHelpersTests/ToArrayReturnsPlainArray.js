/*---
description: jint IteratorHelpersTests::ToArrayReturnsPlainArray
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Array.isArray([].values().toArray()) && [].values().toArray().length === 0, "true");

;__ce.end(undefined);
