/*---
description: jit closures/setname-inner-heavy.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = 'undefined,';

function f() { 
    (eval("\
        (function () {\
            for (var z = 0; z < 2; ++z) {\
                x = ''\
            }\
        })\
    "))();
}
this.__defineSetter__("x", eval)
f()
appendToActual(x);


assertEq(actual, expected)

;__ce.end(undefined);
