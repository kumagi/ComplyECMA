/*---
description: jint SuspendedJumpCompletionTests::APendingThrowStillSurvivesAYieldingFinally
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function* g() { try { throw 'T'; } finally { yield 'f'; } }
var it = g();
var a = it.next();
var caught = 'none';
try { it.next(); } catch (e) { caught = e; }
checkEval(a.value + '|' + caught, "f|T");

;__ce.end(undefined);
