/*---
description: jint ProxyTests::RevokingProxyInsideHasTrapValidatesAgainstOriginalTarget
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var r = Proxy.revocable({ a: 1 }, { has: (t, k) => { r.revoke(); return false; } });
checkEval('a' in r.proxy, "false");

;__ce.end(undefined);
