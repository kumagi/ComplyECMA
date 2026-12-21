/*---
description: jit basic/bug820124-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Don't assert.
verifyprebarriers();
r = /()()()\3/.test();
gc();
RegExp().test();

;__ce.end(undefined);
