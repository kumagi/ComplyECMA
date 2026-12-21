/*---
description: jit basic/testBug763950.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
(function() {
    var x;
    for (let j = 0; j < 1; j = j + 1) 
        x = function() { return j; };
    assertEq(x(), 0);
})();

;__ce.end(undefined);
