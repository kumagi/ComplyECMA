/*---
description: jit closures/bug496922.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '0,0,1,1,2,2,3,3,';

v = 0
{
let f = function() {
    for (let x = 0; x < 4; ++x) {
        v >> x;
        (function() {
            for (let y = 0; y < 2; ++y) {
                appendToActual(x)
            }
        })()
    }
};
(function() {})()
    f(v)
}


assertEq(actual, expected)

;__ce.end(undefined);
