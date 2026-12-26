/*---
description: jint ErrorMessageSlotTests::MessageArgumentIsCoercedToString
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Error(42).message, "42");

;__ce.end(undefined);
