/*---
description: jit basic/testBug637014.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var o = newGlobal();
o.makeFinalizeObserver();

;__ce.end(undefined);
