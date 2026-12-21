/*---
description: jit basic/testBug547791.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

function Bext(k) {
    if (k > 0) {
        let i = k + 1;
        if (k == 10) {
            function x () { i = 2; }
	}
        Bext(i - 2);
        Bext(i - 2);
    }
    return 0;
}

function f() {
    Bext(12);
}

f();

/* Don't assert. */


;__ce.end(undefined);
