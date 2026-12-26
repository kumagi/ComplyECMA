/*---
description: jint SuspendedCompoundAssignmentTests::AsyncGeneratorYield
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("var mutate;\nasync function* g() { var n = 7; mutate = () => { n = 12; }; var r = (n += (yield 'first')); return r + '|' + n; }\n(async () => { var it = g(); await it.next(); mutate(); return (await it.next(3)).value; })();").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "10|10");

;__ce.end(undefined, $DONE);
