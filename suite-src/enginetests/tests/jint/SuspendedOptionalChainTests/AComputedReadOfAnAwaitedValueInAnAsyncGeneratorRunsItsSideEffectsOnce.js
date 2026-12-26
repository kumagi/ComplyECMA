/*---
description: jint SuspendedOptionalChainTests::AComputedReadOfAnAwaitedValueInAnAsyncGeneratorRunsItsSideEffectsOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("var log = [];\nasync function* ag() {\n  log.push('pre');\n  var v = (await Promise.resolve(['z']))[0];\n  log.push('post');\n  yield v;\n}\nag().next().then(function (r) { return String(r.value) + '|' + log.join(','); });").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "z|pre,post");

;__ce.end(undefined, $DONE);
