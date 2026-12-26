/*---
description: jint ProxyTests::RevokingProxyInsideDeleteTrapValidatesAgainstOriginalTarget
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var r = Proxy.revocable({ a: 1 }, { deleteProperty: (t, k) => { r.revoke(); return true; } });
checkEval(delete r.proxy.a, "true");

;__ce.end(undefined);
