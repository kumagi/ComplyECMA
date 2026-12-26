/*---
description: jint FunctionTests::ARevokedProxyInsideABoundChainFailsTheRealmLookup
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var r = Proxy.revocable(function () {}, {});
    var newTarget = r.proxy.bind(null).bind(null);
    r.revoke();
    try { Reflect.construct(function () {}, [], newTarget); return 'constructed'; } catch (e) { return e.name; }
})(), "TypeError");

;__ce.end(undefined);
