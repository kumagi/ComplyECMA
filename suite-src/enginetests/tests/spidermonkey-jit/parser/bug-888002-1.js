/*---
description: jit parser/bug-888002-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
Function("var e = delete(false ? e : e)")();

;__ce.end(undefined);
