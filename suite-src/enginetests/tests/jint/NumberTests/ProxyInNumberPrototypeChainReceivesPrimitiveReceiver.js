/*---
description: jint NumberTests::ProxyInNumberPrototypeChainReceivesPrimitiveReceiver
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var handler = { get: function (t, p, receiver) { return p === 'trapped' ? 'viaProxy:' + (typeof receiver) : Reflect.get(t, p, receiver); } };
Object.setPrototypeOf(Number.prototype, new Proxy({ base: 1 }, handler));
;
checkEval((5).trapped, "viaProxy:number");

;__ce.end(undefined);
