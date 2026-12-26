/*---
description: jint ProxyTests::GetTrapIsCalledForPropertyNamedRevoke
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Proxy({}, { get: () => 'trapped' }).revoke, "trapped");

;__ce.end(undefined);
