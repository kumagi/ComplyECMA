/*---
description: jit collections/Map-iterator-order.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-lib-eqArrayHelper.js, sm-shell.js]
flags: [noStrict]
---*/
// Map iterators produces entries in the order they were inserted.

load(libdir + "eqArrayHelper.js");

var map = new Map();
for (var i = 7; i !== 1; i = i * 7 % 1117)
    map.set("" + i, i);
assertEq(map.size, 557);

i = 7;
for (var pair of map) {
    assertEqArray(pair, ["" + i, i]);
    i = i * 7 % 1117;
}
assertEq(i, 1);

;__ce.end(undefined);
