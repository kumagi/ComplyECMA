/*---
description: jint SuspendedComputedKeyTests::ComputedAssignmentBaseRunsOnceAcrossAnAwait
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("var baseCalls = 0, keyCalls = 0;\nvar o = {};\nfunction b() { baseCalls++; return o; }\nfunction k() { keyCalls++; return 'p'; }\n(async function () {\n  b()[k()] = await Promise.resolve(3);\n  return baseCalls + '|' + keyCalls + '|' + o.p;\n})();").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "1|1|3");

;__ce.end(undefined, $DONE);
