/*---
description: jit basic/bug1059459.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
evalcx("   s = 3; s;    for(let x = 0; x < 1; ++x) {        null    }", newGlobal())

;__ce.end(undefined);
