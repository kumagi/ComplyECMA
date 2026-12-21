/*---
description: jit basic/testContinueWithLabel4.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// bug 511575

Function.prototype.X = 42;

function ownProperties() {
    var props = {};
    var r = function () {};

    outer:
    for (var a in r) {
        for (var b in r) {
            if (a == b) {
                continue outer;
            }
        }
        print("SHOULD NOT BE REACHED");
        props[a] = true;
    }
    return props;
}

for (var i = 0; i < 12; ++i) {
    print(i);
    ownProperties();
}

;__ce.end(undefined);
