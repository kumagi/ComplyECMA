/*---
description: jit basic/bug646393.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
try {
  x.y;
} catch(ex) {}
x = Number(1);

;__ce.end(undefined);
