/*---
description: jit basic/testConstructorArgs-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f(a, b) {
    this.a = a;
    assertEq(b, 'x');
}

for (var x = 0; x < 9; ++x) {
    f.prototype = {};
    var obj = new f(x, 'x');
    assertEq(obj.a, x);
    assertEq(Object.getPrototypeOf(obj), f.prototype);
}

;__ce.end(undefined);
