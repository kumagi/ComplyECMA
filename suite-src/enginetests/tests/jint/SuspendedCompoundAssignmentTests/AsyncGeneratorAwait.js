/*---
description: jint SuspendedCompoundAssignmentTests::AsyncGeneratorAwait
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("var mutate;\nasync function* g() { var n = 7; mutate = () => { n = 12; }; var r = (n += (await 3)); yield r + '|' + n; }\nvar it = g();\nvar p = it.next();\nmutate();\np.then(x => x.value);").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "10|10");

;__ce.end(undefined, $DONE);
