/*---
description: jit gc/bug-1070638.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function m() {
    for (var j = 0; j < 99; ++j) {
        for (var k = 0; k < 99; ++k) {
            try {
                undefined()()
            } catch (e) {}
        }
    }
}
m()
m()
m()
m()
for (var j = 0; j < 99; ++j) {
    for (var k = 0; k < 99; ++k) {
        try {
            gcslice(1)()
        } catch (e) {}
    }
}

;__ce.end(undefined);
