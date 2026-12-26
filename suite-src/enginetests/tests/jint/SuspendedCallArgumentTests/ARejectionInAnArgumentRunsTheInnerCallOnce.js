/*---
description: jint SuspendedCallArgumentTests::ARejectionInAnArgumentRunsTheInnerCallOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("var log = [];\nvar o = { m(x) { log.push('m(' + x + ')'); return o; } };\n(async function () {\n  try { o.m(1).m(await Promise.reject('x')).m(3); } catch (e) { log.push('caught ' + e); }\n  return log.join(',');\n})();").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "m(1),caught x");

;__ce.end(undefined, $DONE);
