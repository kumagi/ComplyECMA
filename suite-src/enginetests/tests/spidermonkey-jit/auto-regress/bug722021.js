/*---
description: jit auto-regress/bug722021.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-8a59519e137e-linux
// Flags: -m -n -a
//

var a = [];
for (let j = 0; j < 5; ++j) {
    a.push(-2 in (a));
}

;__ce.end(undefined);
