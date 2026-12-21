/*---
description: jit closures/t024.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '787878,';

var q = [];
for (var a = 0; a < 3; ++a) {
    (function () {
        for (var b = 7; b < 9; ++b) {
            (function () {
                for (var c = 0; c < 1; ++c) {
		  q.push(b);
                }
            })();
        }
    })();
}
appendToActual(q.join(""));


assertEq(actual, expected)

;__ce.end(undefined);
