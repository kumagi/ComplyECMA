/*---
description: jint ProxyTests::RevokingProxyInsideSetTrapValidatesAgainstOriginalTarget
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var r = Proxy.revocable({}, { set: (t, k, v) => { r.revoke(); return true; } });
r.proxy.x = 1;
checkEval('ok', "ok");

;__ce.end(undefined);
