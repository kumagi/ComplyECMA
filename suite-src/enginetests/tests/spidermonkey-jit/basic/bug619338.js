/*---
description: jit basic/bug619338.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
try { new Function.prototype } catch (e) {}

;__ce.end(undefined);
