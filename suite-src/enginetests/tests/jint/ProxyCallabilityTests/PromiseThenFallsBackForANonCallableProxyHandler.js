/*---
description: jint ProxyCallabilityTests::PromiseThenFallsBackForANonCallableProxyHandler
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var p = new Proxy({}, {});
var log = [];
Promise.resolve(1).then(p, p).then(function (v) { log.push('ok ' + v); });
Promise.reject(2).then(p, p).then(null, function (v) { log.push('rejected ' + v); });
;
checkAsync(function () {
return log.join();
}, "ok 1,rejected 2");

;__ce.end(undefined, $DONE);
