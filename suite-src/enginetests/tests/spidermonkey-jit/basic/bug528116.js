/*---
description: jit basic/bug528116.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
(function() {
    var x = [null, [], null];
    for (var i = 0; i != x.length; ++i) {
        eval("for (var b = 0; b < 2; ++b);", x[i]);
    }
})();

// Just test that we don't crash.

;__ce.end(undefined);
