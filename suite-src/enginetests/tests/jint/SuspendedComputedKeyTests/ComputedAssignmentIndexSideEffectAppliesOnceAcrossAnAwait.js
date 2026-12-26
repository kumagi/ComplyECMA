/*---
description: jint SuspendedComputedKeyTests::ComputedAssignmentIndexSideEffectAppliesOnceAcrossAnAwait
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("var i = 0;\nvar a = [0, 0, 0];\n(async function () {\n  a[i++] = await Promise.resolve(9);\n  return i + '|' + a.join(',');\n})();").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "1|9,0,0");

;__ce.end(undefined, $DONE);
