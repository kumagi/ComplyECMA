/*---
description: jit collections/Map-iterator-pairs-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-lib-iteration.js, sm-shell.js]
flags: [noStrict]
---*/
// mapiter.next() returns an actual array.

load(libdir + "iteration.js");

var key = {};
var map = new Map([[key, 'value']]);
var entry = map[Symbol.iterator]().next().value;
assertEq(Array.isArray(entry), true);
assertEq(Object.getPrototypeOf(entry), Array.prototype);
assertEq(Object.isExtensible(entry), true);

assertEq(entry.length, 2);
var names = Object.getOwnPropertyNames(entry).sort();
assertEq(names.length, 3);
assertEq(names.join(","), "0,1,length");
assertEq(entry[0], key);
assertEq(entry[1], 'value');

;__ce.end(undefined);
