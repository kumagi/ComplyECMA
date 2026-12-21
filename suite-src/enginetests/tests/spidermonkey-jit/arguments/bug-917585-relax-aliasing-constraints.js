/*---
description: jit arguments/bug-917585-relax-aliasing-constraints.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

function foo(a, b) {
    blah(function (x) { a = x; }, b);
    return arguments[0];
}

function blah(f, b) {
    f(b);
}

function main() {
    for (var i = 0; i < 1500; i++) {
        var x = foo(i, i*2);
        assertEq(x, i*2);
    }
}

main();

;__ce.end(undefined);
