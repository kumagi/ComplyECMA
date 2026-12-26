/*---
description: jint GuardFusionTests::LiteralGuardsInBooleanContextsWorkAcrossSuspension
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("async function f() {\n    var log = [];\n    if ((await Promise.resolve(true)) === true) { log.push('a'); }\n    if ('x' !== (await Promise.resolve('x'))) { log.push('wrong'); } else { log.push('b'); }\n    var n = 0;\n    while ((await Promise.resolve(n)) !== 2 && 'go' === 'go' + '') { n++; }\n    return log.join('') + n;\n}\nf();").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "ab2");

;__ce.end(undefined, $DONE);
