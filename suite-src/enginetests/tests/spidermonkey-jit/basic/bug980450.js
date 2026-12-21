/*---
description: jit basic/bug980450.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

var f32 = new Float32Array(1);
for(var n = 100; n; --n)
  f32.hasOwnProperty(4)

;__ce.end(undefined);
