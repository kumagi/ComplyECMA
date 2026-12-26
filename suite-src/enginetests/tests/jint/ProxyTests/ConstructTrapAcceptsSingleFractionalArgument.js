/*---
description: jint ProxyTests::ConstructTrapAcceptsSingleFractionalArgument
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new (new Proxy(function () {}, { construct: (t, args) => ({ v: args[0] }) }))(1.5).v, "1.5");

;__ce.end(undefined);
