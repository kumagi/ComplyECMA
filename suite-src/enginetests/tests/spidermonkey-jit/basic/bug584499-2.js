/*---
description: jit basic/bug584499-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f(x) {
    var s = "a";
    var last = "";
    for (var i = 0; i < 10; i++) {
        last = s[x];
    }
    return last;
}

f(0);

assertEq(f(1), undefined);

;__ce.end(undefined);
