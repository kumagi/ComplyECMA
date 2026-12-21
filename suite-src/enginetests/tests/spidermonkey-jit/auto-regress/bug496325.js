/*---
description: jit auto-regress/bug496325.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-9d6f5ab54933-linux
// Flags: -j
//
(function() {
    var Y = function() {};
    function g() {
        function f(x) {
            for (var j = 0; j < 1; ++j) {
                x.apply(this);
            }
        }
        return function() {
            f(Y);
        }
    };
    for (var i = 0; i < 2; ++i) {
        g()();
    }
})();

;__ce.end(undefined);
