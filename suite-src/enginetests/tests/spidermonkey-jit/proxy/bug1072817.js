/*---
description: jit proxy/bug1072817.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: TypeError
---*/
// |jit-test| error: TypeError
var r = Proxy.revocable({}, {});
var p = r.proxy;
r.revoke();
p instanceof Object;
