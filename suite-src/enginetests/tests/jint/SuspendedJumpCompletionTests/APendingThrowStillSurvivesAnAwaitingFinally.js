/*---
description: jint SuspendedJumpCompletionTests::APendingThrowStillSurvivesAnAwaitingFinally
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("(async function () {\n  var log = [];\n  async function f() { try { throw 'T'; } finally { await 0; log.push('f'); } }\n  try { await f(); } catch (e) { log.push('caught:' + e); }\n  return log.join(',');\n})()").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "f,caught:T");

;__ce.end(undefined, $DONE);
