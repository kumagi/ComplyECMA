/*---
description: jint RelationalComparisonTests::NumberComparisonsAcrossSuspensionInBooleanContexts
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("async function f() {\n    var o = { i: 1 };\n    var n = 0;\n    while (o.i < (await Promise.resolve(4))) { o.i++; n++; }\n    var r = (await Promise.resolve(2.5)) >= o.i ? 'ge' : 'lt';\n    return n + ',' + r;\n}\nf();").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "3,lt");

;__ce.end(undefined, $DONE);
