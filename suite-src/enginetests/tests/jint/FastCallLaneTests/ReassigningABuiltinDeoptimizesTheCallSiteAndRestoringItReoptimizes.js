/*---
description: jint FastCallLaneTests::ReassigningABuiltinDeoptimizesTheCallSiteAndRestoringItReoptimizes
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(x) { return Math.abs(x); }
const original = Math.abs;
const before = f(-5);
Math.abs = function () { return 999; };
const patched = f(-5);
Math.abs = original;
const restored = f(-5);
checkEval(before + "," + patched + "," + restored, "5,999,5");

;__ce.end(undefined);
