/*---
description: jit basic/bug657197.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
try { (function() {
  new function() {
    throw [];
  }
})() } catch (e) {}

;__ce.end(undefined);
