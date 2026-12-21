/*---
description: jit collections/Set-iterator-add-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-lib-iteration.js, sm-shell.js]
flags: [noStrict]
---*/
// A Set iterator does not iterate over new entries added after it throws StopIteration.

load(libdir + "iteration.js");

var set = new Set();
var iter0 = set[Symbol.iterator](), iter1 = set[Symbol.iterator]();
assertIteratorDone(iter0, undefined);  // closes iter0
set.add("x");
assertIteratorDone(iter0, undefined);  // already closed
assertIteratorNext(iter1, "x");  // was not yet closed

;__ce.end(undefined);
