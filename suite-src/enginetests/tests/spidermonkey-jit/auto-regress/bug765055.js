/*---
description: jit auto-regress/bug765055.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-85e31a4bdd41-linux
// Flags:
//

function test( d = 1, a = this, ... f)  {
    function f() {}
}

;__ce.end(undefined);
