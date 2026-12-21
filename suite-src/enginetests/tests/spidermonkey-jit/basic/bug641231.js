/*---
description: jit basic/bug641231.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
try { Function("function a(){this(*)}new a")() } catch (e) {}

;__ce.end(undefined);
