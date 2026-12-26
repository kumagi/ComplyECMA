/*---
description: jint ObjectInstanceTests::EntriesPairsAreRealArrays
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var e = Object.entries({ a: 1 })[0];
checkEval(Array.isArray(e) && e.length === 2 && (e.push(3), e.length === 3), "true");

;__ce.end(undefined);
