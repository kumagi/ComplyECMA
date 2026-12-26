/*---
description: jint ProxyTests::ProxyToStringUseHandler
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const handler = { get: (target, prop, receiver) => prop === 'toString' ? () => 'handler' : Reflect.get(target, prop, receiver) }
            const targetWithToString = {toString: () => 'target'}
;
checkEval(new Proxy({}, handler).toString(), "handler");
checkEval(new Proxy(targetWithToString, handler).toString(), "handler");
checkEval(`${new Proxy({}, handler)}`, "handler");
checkEval(`${new Proxy(targetWithToString, handler)}`, "handler");

;__ce.end(undefined);
