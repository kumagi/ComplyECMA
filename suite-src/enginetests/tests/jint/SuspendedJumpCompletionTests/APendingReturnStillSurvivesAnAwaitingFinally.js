/*---
description: jint SuspendedJumpCompletionTests::APendingReturnStillSurvivesAnAwaitingFinally
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("(async function () {\n  var log = [];\n  async function f() { try { return 'R'; } finally { await 0; log.push('f'); } }\n  log.push(await f());\n  return log.join(',');\n})()").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "f,R");

;__ce.end(undefined, $DONE);
