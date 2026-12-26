/*---
description: jint GuardFusionTests::FusedLooseGuardsWorkAcrossAwaitSuspension
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("async function f() {\n    var a = (await Promise.resolve(undefined)) == null;\n    var b = (await Promise.resolve(null)) == undefined;\n    var c = (await Promise.resolve('s')) != null;\n    return [a, b, c].join(',');\n}\nf();").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "true,true,true");

;__ce.end(undefined, $DONE);
