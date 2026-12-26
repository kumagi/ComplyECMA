/*---
description: jint GlobalPrototypeBindingTests::InheritedAccessorGetsTheGlobalAsReceiver
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.setPrototypeOf(globalThis, { get self() { return this; } });
;
checkEval(self === globalThis, "true");
checkEval((function () { return self; })() === globalThis, "true");
Object.setPrototypeOf(globalThis, Object.create({ get deepSelf() { return this; } }));
;
checkEval(deepSelf === globalThis, "true");

;__ce.end(undefined);
