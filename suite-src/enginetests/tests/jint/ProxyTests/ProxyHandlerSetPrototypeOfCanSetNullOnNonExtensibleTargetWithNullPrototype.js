/*---
description: jint ProxyTests::ProxyHandlerSetPrototypeOfCanSetNullOnNonExtensibleTargetWithNullPrototype
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
    let t = Object.create(null);
    Object.preventExtensions(t);
;
let p1 = new Proxy(t, {}); checkEval(Object.setPrototypeOf(p1, null) === p1, "true");
let p2 = new Proxy(t, { setPrototypeOf: () => true }); checkEval(Object.setPrototypeOf(p2, null) === p2, "true");
checkEval(Reflect.setPrototypeOf(new Proxy(t, {}), null), "true");
checkEval(Reflect.setPrototypeOf(new Proxy(t, { setPrototypeOf: () => true }), null), "true");

;__ce.end(undefined);
