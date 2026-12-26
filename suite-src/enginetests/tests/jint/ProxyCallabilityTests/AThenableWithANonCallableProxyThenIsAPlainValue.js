/*---
description: jint ProxyCallabilityTests::AThenableWithANonCallableProxyThenIsAPlainValue
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var log = [];
var thenable = { then: new Proxy({}, {}) };
Promise.resolve(thenable).then(function (v) { log.push(v === thenable); });
(async function () { log.push((await thenable) === thenable); })();
;
checkAsync(function () {
return log.join();
}, "true,true");

;__ce.end(undefined, $DONE);
