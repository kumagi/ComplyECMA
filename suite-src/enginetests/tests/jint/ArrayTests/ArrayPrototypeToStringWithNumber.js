/*---
description: jint ArrayTests::ArrayPrototypeToStringWithNumber
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Array.prototype.toString.call(1), "[object Number]");

;__ce.end(undefined);
