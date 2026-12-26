/*---
description: jint SuspendedCompoundAssignmentTests::AsyncWithScopeBindingDeletedWhileSuspended
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("var n = 'outer';\nvar o = { n: 7 };\nasync function f() { with (o) { var r = (n += (await 3)); } return r; }\nvar p = f();\ndelete o.n;\np.then(r => r + '|' + o.n + '|' + n);").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "10|10|outer");

;__ce.end(undefined, $DONE);
