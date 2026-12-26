/*---
description: jint ArrayTests::FlatInfiniteDepth
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(JSON.stringify([1, [2, [3, [4, [5]]]]].flat(Infinity)), "[1,2,3,4,5]");

;__ce.end(undefined);
