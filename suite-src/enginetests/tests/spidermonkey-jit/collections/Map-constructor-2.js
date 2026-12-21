/*---
description: jit collections/Map-constructor-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// The Map constructor can take an argument that is an array of pairs.

var arr = [["zero", 0], ["one", 1], ["two", 2]];
var m = new Map(arr);
for (var [k, v] of arr)
    assertEq(m.get(k), v);

;__ce.end(undefined);
