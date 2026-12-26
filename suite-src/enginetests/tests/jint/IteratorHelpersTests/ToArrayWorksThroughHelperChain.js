/*---
description: jint IteratorHelpersTests::ToArrayWorksThroughHelperChain
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(JSON.stringify([1, 2, 3, 4, 5].values().drop(1).take(3).map(x => x * 10).toArray()), "[20,30,40]");

;__ce.end(undefined);
