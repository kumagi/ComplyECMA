/*---
description: jit basic/bug658539.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
with(newGlobal('same-compartment'))
new Number()

;__ce.end(undefined);
