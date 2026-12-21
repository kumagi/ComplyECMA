/*---
description: jit basic/bug641741.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
try { eval("var[]=(++false[x])()=[],x") } catch (e) {}

;__ce.end(undefined);
