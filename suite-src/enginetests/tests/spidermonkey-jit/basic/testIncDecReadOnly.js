/*---
description: jit basic/testIncDecReadOnly.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var r;
Object.defineProperty(this, "x", {value: 0, writable: false});

for (var a = 0; a < 10; ++a)
    r = ++x;
assertEq(x, 0);
assertEq(r, 1);

for (var a = 0; a < 10; ++a)
    r = --x;
assertEq(x, 0);
assertEq(r, -1);

for (var a = 0; a < 10; ++a)
    r = x++;
assertEq(x, 0);
assertEq(r, 0);

for (var a = 0; a < 10; ++a)
    r = x--;
assertEq(x, 0);
assertEq(r, 0);

;__ce.end(undefined);
