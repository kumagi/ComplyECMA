/*---
description: jint SuspendedCompoundAssignmentTests::DelegatingYield
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var mutate;
function* inner() { yield 'a'; return 3; }
function* g() { var n = 7; mutate = () => { n = 12; }; var r = (n += yield* inner()); return r + '|' + n; }
var it = g();
it.next();
mutate();
checkEval(it.next().value, "10|10");

;__ce.end(undefined);
