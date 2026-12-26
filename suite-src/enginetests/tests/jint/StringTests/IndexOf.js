/*---
description: jint StringTests::IndexOf
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
''.indexOf('', 0)
;
checkEval(''.indexOf('', 1), "0");

;__ce.end(undefined);
