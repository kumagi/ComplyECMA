/*---
description: jit basic/bug678211.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var g = newGlobal();
g.eval("function f(n) { for (var i = 0; i < n; i++) f(0); }");
g.f(10);

;__ce.end(undefined);
