/*---
description: jint GuardFusionTests::FusedGuardsWorkAcrossAwaitSuspension
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("async function f() {\n    var a = (await Promise.resolve(undefined)) === undefined;\n    var b = (await Promise.resolve(null)) === null;\n    var c = typeof (await Promise.resolve('s')) === 'string';\n    return [a, b, c].join(',');\n}\nf();").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "true,true,true");

;__ce.end(undefined, $DONE);
