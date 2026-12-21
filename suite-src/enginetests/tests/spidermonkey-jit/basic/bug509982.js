/*---
description: jit basic/bug509982.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function g() {
    const e = 0;
    return function () {
        switch (7) {
        case e:
        }
    };
}

for (var i = 0; i < 2; i++) {
    let f = g;
    f();
}

// Just test that we don't crash.

;__ce.end(undefined);
