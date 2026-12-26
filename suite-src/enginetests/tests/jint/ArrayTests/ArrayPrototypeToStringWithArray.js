/*---
description: jint ArrayTests::ArrayPrototypeToStringWithArray
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Array.prototype.toString.call([1,2,3]), "1,2,3");

;__ce.end(undefined);
