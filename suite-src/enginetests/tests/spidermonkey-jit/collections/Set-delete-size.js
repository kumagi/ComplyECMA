/*---
description: jit collections/Set-delete-size.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// set.delete(v) decrements set.size iff the set contained v.

var s = new Set();
for (var i = 0; i < 10; i++)
    s.add(i);

for (var i = 10; i > 0; i--) {
    assertEq(s.size, i);
    assertEq(s.delete(i), false);
    assertEq(s.size, i);
    assertEq(s.delete(i - 1), true);
    assertEq(s.size, i - 1);
    assertEq(s.delete(i - 1), false);
    assertEq(s.size, i - 1);
}

;__ce.end(undefined);
