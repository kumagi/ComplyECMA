/*---
description: jint FastCallLaneTests::NonNumericArgumentsStillCoerceExactlyOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let calls = 0;
const pos = { valueOf: function () { calls++; return 1; } };
const c = "abc".charCodeAt(pos);
checkEval(c + "," + calls, "98,1");

;__ce.end(undefined);
