/*---
description: jit collections/Map-iterator-add-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-lib-iteration.js, sm-shell.js]
flags: [noStrict]
---*/
// A Map iterator does not iterate over new entries added after it throws StopIteration.

load(libdir + "iteration.js");

var map = new Map();
var iter0 = map[Symbol.iterator](), iter1 = map[Symbol.iterator]();
assertIteratorDone(iter0, undefined);  // closes iter0
map.set(1, 2);
assertIteratorDone(iter0, undefined);  // already closed
assertIteratorNext(iter1, [1, 2]);     // was not yet closed

;__ce.end(undefined);
