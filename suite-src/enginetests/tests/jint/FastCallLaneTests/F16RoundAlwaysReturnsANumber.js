/*---
description: jint FastCallLaneTests::F16RoundAlwaysReturnsANumber
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const inf = Math.f16round({ valueOf: function () { return Infinity; } });
const negZero = Math.f16round({ valueOf: function () { return -0; } });
const zero = Math.f16round({ valueOf: function () { return 0; } });
const warm = Math.f16round(1.337) === Math.f16round(1.337);
checkEval([typeof inf, inf, typeof negZero, 1 / negZero, typeof zero, 1 / zero, warm].join(","), "number,Infinity,number,-Infinity,number,Infinity,true");

;__ce.end(undefined);
