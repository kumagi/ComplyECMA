/*---
description: jint AccessorWriteLaneTests::ASetterThatIsARevokedProxyThrowsATypeErrorOnEveryKindOfWrite
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var r = Proxy.revocable(function () {}, {});
var o = Object.defineProperty({}, "p", { set: r.proxy });
r.revoke();
var res = [];
try { o.p = 1; res.push("no throw"); } catch (e) { res.push(e.name); }
try { Reflect.set(o, "p", 1); res.push("no throw"); } catch (e) { res.push(e.name); }
try { (function () { "use strict"; o.p = 1; })(); res.push("no throw"); } catch (e) { res.push(e.name); }
checkEval(res.join(), "TypeError,TypeError,TypeError");

;__ce.end(undefined);
