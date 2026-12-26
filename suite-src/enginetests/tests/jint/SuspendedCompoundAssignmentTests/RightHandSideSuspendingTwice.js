/*---
description: jint SuspendedCompoundAssignmentTests::RightHandSideSuspendingTwice
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var mutate;
function* g() { var n = 7; mutate = (v) => { n = v; }; var r = (n += (yield 'a') + (yield 'b')); return r + '|' + n; }
var it = g();
it.next();
mutate(12);
it.next(1);
mutate(20);
checkEval(it.next(2).value, "10|10");

;__ce.end(undefined);
