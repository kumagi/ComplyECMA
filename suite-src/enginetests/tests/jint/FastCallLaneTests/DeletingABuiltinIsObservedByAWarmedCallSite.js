/*---
description: jint FastCallLaneTests::DeletingABuiltinIsObservedByAWarmedCallSite
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(x) { return Math.abs(x); }
f(-1); f(-1); f(-1);
delete Math.abs;
let threw = false;
try { f(-1); } catch (e) { threw = e instanceof TypeError; }
checkEval(threw, "true");

;__ce.end(undefined);
