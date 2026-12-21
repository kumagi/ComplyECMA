/*---
description: jit basic/bug756851.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
o0 = {};
g = new ArrayBuffer;
g2 = this;
v = g2.o0.t;
o0 = Object;
var y = {
  x: gc(gcPreserveCode())
}
y.toString();
for (z = 0; z < 100; z++) {}

;__ce.end(undefined);
