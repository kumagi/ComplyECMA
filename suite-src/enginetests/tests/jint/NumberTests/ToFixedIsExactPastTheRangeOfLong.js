/*---
description: jint NumberTests::ToFixedIsExactPastTheRangeOfLong
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((1e21).toFixed(2), "1e+21");

;__ce.end(undefined);
