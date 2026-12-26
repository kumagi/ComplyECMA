/*---
description: jint ProxyTests::ProxyWithConstructorTargetUsesConstructTrap
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new (new Proxy(function(){}, { construct: () => ({ x: 1 }) }))().x, "1");

;__ce.end(undefined);
