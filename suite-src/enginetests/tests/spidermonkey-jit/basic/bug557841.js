/*---
description: jit basic/bug557841.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
eval("for(a = 0; a < 4; a++) x = 1;", []);

;__ce.end(undefined);
