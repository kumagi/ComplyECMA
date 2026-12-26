/*---
description: jint DateTests::NaNToString
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Date(NaN).toString(), "Invalid Date");

;__ce.end(undefined);
