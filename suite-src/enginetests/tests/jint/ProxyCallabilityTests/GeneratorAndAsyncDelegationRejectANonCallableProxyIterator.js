/*---
description: jint ProxyCallabilityTests::GeneratorAndAsyncDelegationRejectANonCallableProxyIterator
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var p = new Proxy({}, {});
var log = [];
function* g() { yield* { [Symbol.iterator]: p }; }
try { g().next(); log.push('no error'); } catch (e) { log.push(e.name); }
async function* ag() { yield* { [Symbol.asyncIterator]: p }; }
ag().next().then(function () { log.push('no error'); }, function (e) { log.push(e.name); });
;
checkAsync(function () {
return log.join();
}, "TypeError,TypeError");

;__ce.end(undefined, $DONE);
