/*---
description: jit collections/Map-iterators-3.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-lib-iteration.js, sm-shell.js]
flags: [noStrict]
---*/
// A closed Map iterator does not visit new entries added after a clear().

load(libdir + "iteration.js");

var m = new Map();
var it = m[Symbol.iterator]();
assertIteratorDone(it, undefined);  // close the iterator
m.clear();
m.set("a", 1);
assertIteratorDone(it, undefined);  // iterator still closed

;__ce.end(undefined);
