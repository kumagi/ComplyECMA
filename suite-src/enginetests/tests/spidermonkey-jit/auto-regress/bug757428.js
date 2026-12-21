/*---
description: jit auto-regress/bug757428.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-d80602d38aa8-linux
// Flags: --ion-eager
//

function f(o) {
    var prop = "arguments";
    f[prop] = f[prop];
}
for(var i=0; i > -10; i-- ) {
    f(f / 16);
}

;__ce.end(undefined);
