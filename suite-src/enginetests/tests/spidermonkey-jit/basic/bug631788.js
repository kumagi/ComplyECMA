/*---
description: jit basic/bug631788.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
for (var j = 1; j < 10; ++j) { switch(0/j) { } }    // don't assert

;__ce.end(undefined);
