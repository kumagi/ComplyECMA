/*---
description: jint ArrayTests::FilterSkipsHoles
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(JSON.stringify([1,,3].filter(function(x) { return true; })), "[1,3]");

;__ce.end(undefined);
