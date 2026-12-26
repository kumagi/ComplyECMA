/*---
description: jint FastCallLaneTests::ReplacingTheWholeNamespaceIsObservedByAWarmedCallSite
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(x) { return Math.abs(x); }
f(-1); f(-1);
globalThis.Math = { abs: function () { return 42; } };
checkEval(f(-7), "42");

;__ce.end(undefined);
