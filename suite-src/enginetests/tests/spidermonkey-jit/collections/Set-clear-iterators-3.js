/*---
description: jit collections/Set-clear-iterators-3.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-lib-iteration.js, sm-shell.js]
flags: [noStrict]
---*/
// A closed Set iterator does not visit new entries added after a clear().

load(libdir + "iteration.js");

var s = new Set();
var it = s[Symbol.iterator]();
assertIteratorDone(it, undefined);  // close the iterator
s.clear();
s.add("a");
assertIteratorDone(it, undefined);

;__ce.end(undefined);
