/*---
description: jint IdentifierCalleeLaneTests::WithObjectIsTheThisValueOnceAWithStatementHasRun
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function outer() { return 'outer'; }
const before = outer();
const o = { outer() { return this === o ? 'with' : 'other'; } };
let inside;
with (o) { inside = outer(); }
checkEval(before + ',' + inside + ',' + outer(), "outer,with,outer");

;__ce.end(undefined);
