/*---
description: jint SuspendedDestructuringAssignmentTests::AnObjectPatternAssignedFromAnAwaitedValueInAnAsyncGeneratorRunsItsSideEffectsOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("var log = [];\nvar a = null;\nasync function* ag() {\n  log.push('pre');\n  ({ a } = await Promise.resolve({ a: 1 }));\n  log.push('post');\n  yield a;\n}\nag().next().then(function (r) { return String(r.value) + '|' + log.join(','); });").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "1|pre,post");

;__ce.end(undefined, $DONE);
