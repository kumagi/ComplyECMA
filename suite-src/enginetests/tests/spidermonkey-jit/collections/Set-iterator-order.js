/*---
description: jit collections/Set-iterator-order.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Set iterators produces entries in the order they were inserted.

var set = new Set();
var i;
for (i = 7; i !== 1; i = i * 7 % 1117)
    set.add(i);
assertEq(set.size, 557);

i = 7;
for (var v of set) {
    assertEq(v, i);
    i = i * 7 % 1117;
}
assertEq(i, 1);

;__ce.end(undefined);
