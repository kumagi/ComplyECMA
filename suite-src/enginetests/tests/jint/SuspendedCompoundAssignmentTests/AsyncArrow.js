/*---
description: jint SuspendedCompoundAssignmentTests::AsyncArrow
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("var mutate;\nvar f = async () => { var n = 7; mutate = () => { n = 12; }; var r = (n += (await 3)); return r + '|' + n; };\nvar p = f();\nmutate();\np;").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "10|10");

;__ce.end(undefined, $DONE);
