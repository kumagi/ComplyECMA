/*---
description: jint ProxyTests::ProxyToStringUseTarget
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const targetWithToString = {toString: () => 'target'}
;
checkEval(new Proxy(targetWithToString, {}).toString(), "target");
checkEval(`${new Proxy(targetWithToString, {})}`, "target");

;__ce.end(undefined);
