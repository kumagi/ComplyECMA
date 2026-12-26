/*---
description: jint FastCallLaneTests::TheNumberPredicatesAnswerAnObjectWithoutCoercingIt
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let calls = 0;
const o = { valueOf: function () { calls++; return 1; }, toString: function () { calls++; return "1"; } };
function f(p) { return [Number.isFinite(p), Number.isInteger(p), Number.isNaN(p), Number.isSafeInteger(p)].join(","); }
f(1); f(1);
checkEval(f(o) + "|" + calls, "false,false,false,false|0");

;__ce.end(undefined);
