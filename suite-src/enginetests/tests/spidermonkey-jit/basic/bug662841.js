/*---
description: jit basic/bug662841.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var e = newGlobal();
for (let w in [0, 0, 0, 0, 0, 0, 0, 0]) {
    -e;
}

;__ce.end(undefined);
