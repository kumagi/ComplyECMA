/*---
description: jit collections/Map-delete.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Map.prototype.delete works whether the key is present or not.

var m = new Map;
var key = {};

// when the map is new
assertEq(m.delete(key), false);
assertEq(m.has(key), false);

// when the key is present
assertEq(m.set(key, 'x'), m);
assertEq(m.delete(key), true);
assertEq(m.has(key), false);
assertEq(m.get(key), undefined);

// when the key has already been deleted
assertEq(m.delete(key), false);
assertEq(m.has(key), false);

;__ce.end(undefined);
