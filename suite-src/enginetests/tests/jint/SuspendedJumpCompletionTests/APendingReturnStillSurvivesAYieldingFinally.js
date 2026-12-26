/*---
description: jint SuspendedJumpCompletionTests::APendingReturnStillSurvivesAYieldingFinally
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function* g() { try { return 'R'; } finally { yield 'f'; } }
var it = g();
var a = it.next();
var b = it.next();
checkEval(a.value + '|' + b.value + '|' + b.done, "f|R|true");

;__ce.end(undefined);
