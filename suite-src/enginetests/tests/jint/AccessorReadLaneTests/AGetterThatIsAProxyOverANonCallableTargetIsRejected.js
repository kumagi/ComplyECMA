/*---
description: jint AccessorReadLaneTests::AGetterThatIsAProxyOverANonCallableTargetIsRejected
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("try { Object.defineProperty({}, 'x', { get: new Proxy({}, {}) }); 'no throw'; } catch (e) { e.constructor.name; }"), "TypeError");

;__ce.end(undefined);
