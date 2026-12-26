/*---
description: jint ArrayTests::ArrayPrototypeToStringWithObject
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Array.prototype.toString.call({}), "[object Object]");

;__ce.end(undefined);
