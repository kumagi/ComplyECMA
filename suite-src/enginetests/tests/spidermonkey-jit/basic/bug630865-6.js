/*---
description: jit basic/bug630865-6.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var a = [];
var x, i;
for (i = 0; i < 18; i++) {
    a[i] = function (b) { this.b = b; };
    if (i != 17)
        x = a[i].prototype;
}
for (i = 0; i < 18; i++)
    x = new a[i];
assertEq(toString.call(x), "[object Object]");
assertEq(Object.getPrototypeOf(x), a[17].prototype);

;__ce.end(undefined);
