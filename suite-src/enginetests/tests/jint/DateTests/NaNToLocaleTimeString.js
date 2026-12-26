/*---
description: jint DateTests::NaNToLocaleTimeString
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Date(NaN).toLocaleTimeString(), "Invalid Date");

;__ce.end(undefined);
