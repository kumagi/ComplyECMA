/*---
description: jit basic/testBug747554.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
assertEq((function(x) {
    (function () { x++ })();
    var z;
    ({ z } = { z:'ponies' })
    return z;
})(), 'ponies');

;__ce.end(undefined);
