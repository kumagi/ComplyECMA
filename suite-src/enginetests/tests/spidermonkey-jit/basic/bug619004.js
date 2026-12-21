/*---
description: jit basic/bug619004.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// don't crash
gczeal(2);
evalcx('lazy');

;__ce.end(undefined);
