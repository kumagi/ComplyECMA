/*---
description: jit gc/bug-1143706.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
gczeal(14, 1);
var g = newGlobal();

;__ce.end(undefined);
