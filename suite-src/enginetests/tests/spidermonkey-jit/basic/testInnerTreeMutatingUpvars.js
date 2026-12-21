/*---
description: jit basic/testInnerTreeMutatingUpvars.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f() {
    for (var a = 0; a < 8; ++a) {
        (function () {
            var x;
            for (var b = 0; b < 8; ++b) {
                x = 0;
                (function () {
                    for (var i = 0; i < 1; ++i) {
                        x = 1;
                    }
                })();
                x++;
            }
        })();
    }
}
f();

;__ce.end(undefined);
