/*---
description: jit closures/t023.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '0,1,2,0,1,2,';

for (var a = 0; a < 2; ++a) {
    for (var b = 0; b < 3; ++b) {
        (function (x) {
            (function () {
                for (var c = 0; c < 1; ++c) {
                    appendToActual(x);
                }
            })();
        })(b);
    }
}


assertEq(actual, expected)

;__ce.end(undefined);
