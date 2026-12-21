/*---
description: jit basic/bug602088.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: TypeError
---*/
// |jit-test| error: TypeError
/* vim: set ts=8 sts=4 et sw=4 tw=99: */

var p = Proxy.createFunction({}, function(x, y) { undefined.x(); });
print(new p(1, 2));

