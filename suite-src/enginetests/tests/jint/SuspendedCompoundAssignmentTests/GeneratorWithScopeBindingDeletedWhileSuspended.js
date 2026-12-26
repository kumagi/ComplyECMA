/*---
description: jint SuspendedCompoundAssignmentTests::GeneratorWithScopeBindingDeletedWhileSuspended
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var n = 'outer';
var o = { n: 7 };
function* g() { with (o) { var r = (n += (yield)); } return r; }
var it = g();
it.next();
delete o.n;
var r = it.next(3).value;
checkEval(r + '|' + o.n + '|' + n, "10|10|outer");

;__ce.end(undefined);
