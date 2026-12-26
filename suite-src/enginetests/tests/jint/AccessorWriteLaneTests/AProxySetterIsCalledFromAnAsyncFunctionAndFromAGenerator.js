/*---
description: jint AccessorWriteLaneTests::AProxySetterIsCalledFromAnAsyncFunctionAndFromAGenerator
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var log = [];
var o = Object.defineProperty({}, "p", { set: new Proxy(function (v) { log.push(v); }, {}) });
async function af() { "use strict"; o.p = "a1"; await null; o.p = "a2"; }
function* gf() { "use strict"; o.p = "g1"; yield; o.p = "g2"; }
var it = gf();
it.next();
af();
it.next();
;
checkAsync(function () {
return log.join();
}, "g1,a1,g2,a2");

;__ce.end(undefined, $DONE);
