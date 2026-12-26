/*---
description: jint ArrayTests::ArrayPrototypeJoinWithCircularReference
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Array.prototype.join.call((c = [1, 2, 3, 4], b = [1, 2, 3, 4], b[1] = c, c[1] = b, c)), "1,1,,3,4,3,4");

;__ce.end(undefined);
