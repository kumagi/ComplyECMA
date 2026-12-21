/*---
description: jit proxy/delete-not-invoked-on-proto.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Create Proxy that throws for everything.
var {proxy, revoke} = Proxy.revocable({}, {});

var obj = {__proto__: proxy, a: 1};
// This revokes the proxy, so every operation on it THROWS.
revoke();

assertEq(delete obj.a, true);
assertEq(delete obj.b, true);
// Should not have invoked anything on [[Prototype]]

;__ce.end(undefined);
