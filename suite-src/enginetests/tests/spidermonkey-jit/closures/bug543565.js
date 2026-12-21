/*---
description: jit closures/bug543565.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function C() {
    var k = 3;
    this.x = function () { return k; };
    for (var i = 0; i < 9; i++)
        ;
}
new C;

;__ce.end(undefined);
