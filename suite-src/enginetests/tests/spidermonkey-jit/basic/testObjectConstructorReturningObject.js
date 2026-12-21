/*---
description: jit basic/testObjectConstructorReturningObject.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
for (var i = 0; i < 12; ++i) {
    var o;

    o = new Object(Object);
    assertEq(o, Object);

    (function () {
        x = constructor
    })();
    o = new(x)(x);
    assertEq(o, Object);
}

;__ce.end(undefined);
