/*---
description: jint AccessorReadLaneTests::AGetterThatIsARevokedProxyThrowsATypeError
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("var r = Proxy.revocable(function () { return 1; }, {});\nvar o = {};\nObject.defineProperty(o, 'x', { get: r.proxy });\nr.revoke();\ntry { o.x; 'no throw'; } catch (e) { e.constructor.name; }"), "TypeError");

;__ce.end(undefined);
